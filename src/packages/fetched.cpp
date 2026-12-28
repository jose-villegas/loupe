#include "packages/fetched.hpp"

#include <algorithm>
#include <array>
#include <atomic>
#include <charconv>
#include <chrono>
#include <cmath>
#include <cstddef>
#include <format>
#include <random>
#include <system_error>
#include <utility>
#include <vector>

#include <nlohmann/json.hpp>

#include "log/log.hpp"
#include "packages/changes.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr const char FOLDER[] = "fetched";
// Where a fetched folder's .git keeps its Source.
constexpr const char RECORD[] = "loupe.json";
constexpr const char ADDRESS[] = "address", REF[] = "ref", KIND[] = "kind", DEFAULT[] = "default", COMMIT[] = "commit";
constexpr std::array<std::string_view, 3> KINDS = {"branch", "tag", "commit"}; // RefKind's
// A folder being fetched or deleted: partial-<process>-<random>, so a later Loupe knows whose it was.
constexpr std::string_view PARTIAL = "partial-";
constexpr const char FETCH_HEAD[] = "FETCH_HEAD";

std::string
partial_name() {
    std::random_device random;
    return std::format("{}{}-{}", PARTIAL, own_process(), random());
}

// The process that made the partial folder `name`; none for any other name.
std::optional<int64_t>
maker_of(std::string_view name) {
    if (!name.starts_with(PARTIAL)) {
        return std::nullopt;
    }
    name.remove_prefix(PARTIAL.size());
    int64_t pid = 0;
    const auto [end, error] = std::from_chars(name.data(), name.data() + name.size(), pid);
    return error == std::errc{} && end != name.data() + name.size() && *end == '-' ? std::optional(pid) : std::nullopt;
}

// A partial folder, deleted with all in it when this goes unless it was renamed.
class Partial {
  public:
    explicit Partial(const fs::path& library) : path_(library / partial_name()) {}

    ~Partial() { remove_tree(path_); }

    Partial(const Partial&) = delete;
    Partial& operator=(const Partial&) = delete;
    Partial(Partial&&) = delete;
    Partial& operator=(Partial&&) = delete;

    const fs::path&
    path() const {
        return path_;
    }

  private:
    fs::path path_;
};

std::string
short_name(const Ref& ref) {
    return ref.kind == RefKind::Commit ? short_hash(ref.name) : ref.name;
}

// `text` as part of a folder's name on any system.
std::string
folder_part(std::string_view text) {
    constexpr size_t LONGEST = 40;
    std::string out;
    for (const char c : text.substr(0, LONGEST)) {
        const bool plain = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9');
        out += plain || c == '.' || c == '_' ? c : '-';
    }
    out.erase(out.find_last_not_of('.') + 1); // Windows drops a dot at the end
    return out;
}

// "autana@main" for .../autana.git and its branch main.
std::string
folder_name(const GitAddress& address, const Ref& ref) {
    constexpr std::string_view SUFFIX = ".git";
    std::string_view url = address.url;
    url = url.substr(0, url.find_last_not_of("/\\") + 1);
    if (url.ends_with(SUFFIX)) {
        url.remove_suffix(SUFFIX.size());
    }
    const std::string repository = folder_part(url.substr(url.find_last_of("/\\:") + 1));
    return std::format("{}@{}", repository.empty() ? "autana" : repository, folder_part(short_name(ref)));
}

// A value in Git's configuration file, whatever is in it.
std::string
config_quoted(std::string_view value) {
    std::string out = "\"";
    for (const char c : value) {
        out += c == '"' || c == '\\' ? std::string{'\\', c} : std::string{c};
    }
    return out + "\"";
}

// `folder` as an empty repository of `remote`'s. What the person's own Git
// settings would run in it, hooks, filters, a watcher, a cleaner in the
// background, is off, and so is their list of files to ignore. Files come byte
// for byte as the commit has them, and links as the text they are.
bool
start_repository(const Remote& remote, const fs::path& folder, std::string* why) {
    if (!remote.run({"init", "-q", "--template=", utf8(folder)}, why)) {
        return false;
    }
    const fs::path git = folder / ".git";
    const std::string config = std::format("{}"
                                           "[core]\n\thooksPath = .git/hooks\n\tfsmonitor = false\n\tsymlinks = false\n"
                                           "\tlongpaths = true\n\tautocrlf = false\n\teol = lf\n\texcludesFile =\n"
                                           "[submodule]\n\trecurse = false\n[fetch]\n\trecurseSubmodules = false\n"
                                           "[gc]\n\tauto = 0\n[maintenance]\n\tauto = false\n"
                                           "[advice]\n\tdetachedHead = false\n"
                                           "[remote \"origin\"]\n\turl = {}\n",
                                           read_text(git / "config"), config_quoted(remote.address.url));
    if (!write_text(git / "config", config)
        || !write_lines(git / "info" / "attributes", {"* -filter -text -ident !working-tree-encoding"})) {
        *why = std::format("Loupe cannot write in {}.", shown(folder));
        return false;
    }
    return true;
}

enum class Bring : uint8_t {
    Whole,
    Outline, // without the files' contents, where the repository can
    Newer,   // what the commit `folder` stands at does not have
};

// `git fetch` of one commit.
bool
fetch_commit(const Remote& remote, const fs::path& folder, const std::string& what, Bring bring, std::string* why) {
    std::vector<std::string> args = {"-C", utf8(folder), "fetch",  "--progress", "--depth",
                                     "1",  "--no-tags",  "origin", what};
    if (bring != Bring::Whole) {
        // On no branch, Git would not say by itself what it has.
        args.insert(args.end() - 2, bring == Bring::Outline ? "--filter=blob:none" : "--negotiation-tip=HEAD");
    }
    return remote.run(args, why).has_value();
}

// Whether the commit `revision` of `folder` is an autana this Loupe can use; `why` says what it lacks.
bool
fits(const Remote& remote, const fs::path& folder, const std::string& revision, std::string* why) {
    const std::string in = utf8(folder);
    const std::string header(RENDER_HEADER);
    const auto names =
        remote.run({"-C", in, "ls-tree", "--name-only", revision, "--", std::string(PACK_TOOL), header}, why);
    if (!names) {
        return false;
    }
    if (names->find(PACK_TOOL) == std::string::npos) {
        *why = std::format("{} is not an autana: it has no {}.", shown(remote.address), PACK_TOOL);
        return false;
    }
    const bool there = names->find(header) != std::string::npos;
    if (there && !remote.run({"-C", in, "cat-file", "blob", revision + ":" + header}, why)) {
        return false;
    }
    const std::string unfit = header_error(there ? remote.log() : fs::path());
    if (!unfit.empty()) {
        *why = std::format("{}: {}.", shown(remote.address), unfit);
    }
    return unfit.empty();
}

// The commit a folder is being put at, and the process that does; 0 for one
// that gave up. The record has it while the files are between two commits.
struct Move {
    static constexpr std::string_view TO = "to", BY = "by";
    std::string to;
    int64_t by = 0;
};

bool
write_source(const fs::path& folder, const Source& source, const std::optional<Move>& move = std::nullopt) {
    nlohmann::json record = {{ADDRESS, source.address.url},
                             {REF, source.address.ref},
                             {KIND, KINDS.at(static_cast<size_t>(source.kind))},
                             {DEFAULT, source.by_default},
                             {COMMIT, source.commit}};
    if (move) {
        record[Move::TO] = move->to;
        record[Move::BY] = move->by;
    }
    try {
        return write_lines(folder / ".git" / RECORD, {record.dump(2)});
    } catch (const nlohmann::json::type_error&) {
        return false; // an address that is not UTF-8
    }
}

std::optional<Source>
read_source(const fs::path& folder) {
    const nlohmann::json record = nlohmann::json::parse(read_text(folder / ".git" / RECORD), nullptr, false);
    const auto text = [&record](const char* key) {
        const auto found = record.find(key);
        return found != record.end() && found->is_string() ? found->get<std::string>() : std::string();
    };
    if (!record.is_object()) {
        return std::nullopt;
    }
    const auto kind = std::ranges::find(KINDS, text(KIND));
    if (kind == KINDS.end() || text(ADDRESS).empty() || text(REF).empty()) {
        return std::nullopt;
    }
    return Source{.address = {.url = text(ADDRESS), .ref = text(REF), .login = {}},
                  .kind = static_cast<RefKind>(kind - KINDS.begin()),
                  .by_default = record.value(DEFAULT, nlohmann::json()) == true,
                  .commit = text(COMMIT)};
}

std::optional<Move>
read_move(const fs::path& folder) {
    const nlohmann::json record = nlohmann::json::parse(read_text(folder / ".git" / RECORD), nullptr, false);
    if (!record.is_object() || !record.contains(Move::TO) || !record[Move::TO].is_string()) {
        return std::nullopt;
    }
    const nlohmann::json by = record.value(Move::BY, nlohmann::json(0));
    return Move{.to = record[Move::TO], .by = by.is_number_integer() ? by.get<int64_t>() : 0};
}

// How many moves this process makes now: a full disk can keep one that gave up from saying so in its record.
std::atomic<int> moves = 0;

// Whether the process that writes `folder`'s files still does. A process's
// number is given again, so one that has taken too long for that is another.
bool
under_way(const Move& move, const fs::path& folder) {
    constexpr auto LONGEST = std::chrono::minutes(10);
    if (move.by == own_process() && moves == 0) {
        return false;
    }
    std::error_code error;
    const auto since = fs::last_write_time(folder / ".git" / RECORD, error);
    return move.by != 0 && process_runs(move.by) && !error && fs::file_time_type::clock::now() - since < LONGEST;
}

// `folder`'s files as `commit` has them, whatever is there with `force`; false
// with `why` naming one that could not be written, over which Git ends well.
bool
check_out(const Remote& remote, const fs::path& folder, const std::string& commit, bool force, std::string* why) {
    std::vector<std::string> args = {"-C", utf8(folder), "checkout", "-q", "--progress", "--detach", commit};
    if (force) {
        args.insert(args.end() - 1, "--force");
    }
    // Forced, Git fails over a file held open even when it has the right bytes
    // already, once it has written the rest: with its index there, it looks.
    std::string ignored;
    if (!remote.run(args, why)
        && !(force && remote.run({"-C", utf8(folder), "reset", "-q", "--mixed", commit}, &ignored))) {
        return false;
    }
    const auto files = changed_files(folder, {"--untracked-files=no"}, {}, remote.log(), why, remote.stop);
    if (!files) {
        *why = "Git cannot tell whether every file was written: the disk may be full.";
    } else if (!files->empty()) {
        *why = std::format("{}{} could not be written: a program may be using it, the disk may be full, or it may not "
                           "take such a name.",
                           shown(std::string_view(files->front().path)),
                           files->size() > 1 ? std::format(" and {} more", files->size() - 1) : "");
    }
    return files && files->empty();
}

// check_out() of a commit this Loupe can use, which its headers say once they are there.
bool
check_out_fit(const Remote& remote, const fs::path& folder, const std::string& commit, bool force, std::string* why) {
    if (!check_out(remote, folder, commit, force, why)) {
        return false;
    }
    const std::string unfit = renderer_error(folder);
    if (!unfit.empty()) {
        *why = std::format("{}: {}.", shown(remote.address), unfit);
    }
    return unfit.empty();
}

// Whether `source` is what `address` names.
bool
answers(const Source& source, const GitAddress& address) {
    if (!same_repository(source.address, address)) {
        return false;
    }
    const std::string& ref = address.ref;
    if (ref.empty()) {
        return source.by_default;
    }
    return ref == source.address.ref
           || ref == full_name({.kind = source.kind, .name = source.address.ref, .commit = {}})
           || (source.kind == RefKind::Commit && ref.size() >= LEAST_HASH && source.commit.starts_with(ref));
}

// `folder` moved to the first name from `name` on that is free, and that `trust` does not hold; empty when none can be.
fs::path
publish(const fs::path& folder, // NOLINT(bugprone-easily-swappable-parameters): from, then to
        const fs::path& name, const RendererTrust& trust, std::string* why) {
    constexpr int TRIES = 1000;
    std::error_code error;
    for (int n = 1; n < TRIES; ++n) {
        const fs::path to = n == 1 ? name : fs::path(name) += std::format("-{}", n);
        if (fs::exists(to, error) || trust.remembers(to)) {
            continue;
        }
        if (rename_retried(folder, to, error)) {
            return to;
        }
        // Another window's fetch can take the name in between.
        if (std::error_code none; !fs::exists(to, none)) {
            break;
        }
    }
    *why = std::format("Loupe cannot keep it as {}: {}.", shown(name), error.message());
    return {};
}

} // namespace

std::string
said(const Source& source) {
    const std::string commit = "commit " + short_hash(source.commit);
    const std::string at = shown(std::string_view(source.address.url));
    return source.kind == RefKind::Commit ? std::format("{}, {}", at, commit)
                                          : std::format("{}, {} {}, {}", at, KINDS.at(static_cast<size_t>(source.kind)),
                                                        shown(std::string_view(source.address.ref)), commit);
}

void
FetchProgress::read(std::string_view line) {
    constexpr std::string_view RECEIVING = "Receiving objects:", WRITING = "Updating files:";
    constexpr float WHOLE = 100;
    const bool receiving = line.starts_with(RECEIVING);
    if (!receiving && !line.starts_with(WRITING)) {
        return;
    }
    const char* end = line.data() + line.size();
    const size_t digits = line.find_first_of("0123456789");
    int percent = 0;
    if (digits == std::string_view::npos || std::from_chars(line.data() + digits, end, percent).ec != std::errc{}
        || percent > static_cast<int>(WHOLE)) {
        return;
    }
    writing_ = !receiving;
    fraction_ = static_cast<float>(percent) / WHOLE;
    // "(431/1001), 43.10 MiB | 12.00 MiB/s", once it is worth saying.
    const size_t amount = line.find("), ");
    if (!receiving || amount == std::string_view::npos) {
        return;
    }
    double value = 0;
    const char* const first = line.data() + amount + std::string_view("), ").size();
    const auto [unit, error] = std::from_chars(first, end, value);
    if (error != std::errc{}) {
        return;
    }
    constexpr double STEP = 1024;
    const std::string_view named(unit, static_cast<size_t>(end - unit));
    mib_ = named.starts_with(" GiB")   ? value * STEP
           : named.starts_with(" MiB") ? value
           : named.starts_with(" KiB") ? value / STEP
                                       : 0;
}

void
FetchProgress::reset() {
    fraction_ = -1;
    mib_ = 0;
    writing_ = false;
}

std::optional<float>
FetchProgress::fraction() const {
    const float value = fraction_;
    return value < 0 ? std::nullopt : std::optional(value);
}

std::string
FetchProgress::label() const {
    constexpr double LEAST = 0.1; // of a MiB
    if (writing_) {
        return "Writing the files";
    }
    const double mib = mib_;
    return mib < LEAST ? "Fetching" : std::format("Fetching, {:.1f} MiB received", mib);
}

Fetched::Fetched() : folder_(cache_root() / FOLDER) {}

Fetched::Fetched(fs::path folder) : folder_(std::move(folder)) {}

std::optional<Source>
Fetched::source(const fs::path& folder) const {
    // Any folder can hold a file that says Loupe fetched it.
    if (folder.empty() || !same_folder(folder.parent_path(), folder_)) {
        return std::nullopt;
    }
    return read_source(folder);
}

fs::path
Fetched::find(const GitAddress& address) const {
    std::vector<fs::path> found;
    std::error_code error;
    for (fs::directory_iterator it(folder_, error); !error && it != fs::directory_iterator{}; it.increment(error)) {
        if (utf8(it->path().filename()).starts_with(PARTIAL)) {
            continue;
        }
        if (const auto source = read_source(it->path()); source && answers(*source, address)) {
            found.push_back(it->path());
        }
    }
    return found.empty() ? fs::path() : real_path(*std::ranges::min_element(found));
}

fs::path
Fetched::fetch(const Remote& remote, const Ref& ref, bool by_default, const RendererTrust& trust,
               std::string* why) const {
    sweep();
    std::error_code error;
    if (fs::create_directories(folder_, error); error) {
        *why = std::format("Loupe cannot make {}: {}.", shown(folder_), error.message());
        return {};
    }
    const Partial partial(folder_);
    const fs::path& at = partial.path();
    const std::string what = full_name(ref);
    // A small part first, enough to tell whether it fits.
    if (!start_repository(remote, at, why)) {
        return {};
    }
    const std::string config = read_text(at / ".git" / "config");
    if (!fetch_commit(remote, at, what, Bring::Outline, why)) {
        return {};
    }
    // An older server gives the whole all the same.
    const bool whole = read_text(remote.log()).find("filtering not recognized") != std::string::npos;
    if (!fits(remote, at, FETCH_HEAD, why)) {
        return {};
    }
    // The part is thrown away: a repository that knows it is one asks the
    // address again for each file it lacks, whenever Git runs in it. One
    // given whole is told that it is.
    if (!whole
        && (!remove_tree(at) || !start_repository(remote, at, why)
            || !fetch_commit(remote, at, what, Bring::Whole, why))) {
        return {};
    }
    if (whole && !write_text(at / ".git" / "config", config)) {
        *why = std::format("Loupe cannot write in {}.", shown(at));
        return {};
    }
    const std::string in = utf8(at);
    if (!check_out_fit(remote, at, FETCH_HEAD, false, why)) {
        return {};
    }
    const auto commit = remote.run({"-C", in, "rev-parse", "HEAD"}, why);
    if (!commit || !fits(remote, at, "HEAD", why)) {
        return {};
    }
    const Source source{.address = {.url = remote.address.url, .ref = ref.name, .login = {}},
                        .kind = ref.kind,
                        .by_default = by_default,
                        .commit = *commit};
    if (!write_source(at, source)) {
        *why = std::format("Loupe cannot write in {}.", shown(at));
        return {};
    }
    if (remote.stop.stop_requested()) {
        *why = "Stopped.";
        return {};
    }
    const fs::path kept = publish(at, folder_ / from_utf8(folder_name(remote.address, ref)), trust, why);
    return kept.empty() ? kept : real_path(kept);
}

std::string
Fetched::own_work(const fs::path& folder, // NOLINT(bugprone-easily-swappable-parameters): what is read, then written
                  const fs::path& scratch) const {
    const auto source = this->source(folder);
    if (!source) {
        return "files Loupe did not fetch";
    }
    const fs::path log = scratch / "own.log";
    std::string why;
    if (!finish_move(folder, &why)) {
        return "files an Update left half written";
    }
    const auto files = changed_files(folder, {"--untracked-files=all"}, {}, log, &why, {});
    const auto commit = git_in(folder, {"rev-parse", "HEAD"}, log, &why);
    // Loupe fetches into none: a branch, a tag or a stash is the person's.
    const auto refs = git_in(folder, {"for-each-ref", "--count=1"}, log, &why);
    if (!files || !commit || !refs) {
        return "what Git cannot tell";
    }
    if (!files->empty()) {
        return std::format("changes in {}{}", shown(std::string_view(files->front().path)),
                           files->size() > 1 ? std::format(" and {} more", files->size() - 1) : "");
    }
    return *commit != source->commit || !refs->empty() ? "commits or tags of your own" : "";
}

std::optional<Newer>
Fetched::newest(const fs::path& folder, const Remote& remote, std::string* why) const {
    const auto source = this->source(folder);
    if (!source || source->kind != RefKind::Branch) {
        *why = std::format("{} stays at its commit.", shown(folder.filename()));
        return std::nullopt;
    }
    if (!finish_move(folder, why)) {
        return std::nullopt;
    }
    if (const std::string own = own_work(folder, remote.scratch); !own.empty()) {
        *why = std::format("{} has {}, which Update would not keep.", shown(folder.filename()), own);
        return std::nullopt;
    }
    if (!fetch_commit(remote, folder, full_name({.kind = source->kind, .name = source->address.ref, .commit = {}}),
                      Bring::Newer, why)) {
        return std::nullopt;
    }
    const auto commit = remote.run({"-C", utf8(folder), "rev-parse", FETCH_HEAD}, why);
    if (!commit) {
        return std::nullopt;
    }
    Newer newer{.moved = *commit != source->commit, .head = {}, .commit = *commit};
    if (newer.moved && !fits(remote, folder, *commit, why)) {
        return std::nullopt;
    }
    newer.head = head_of(folder, remote.log(), *commit).value_or(Head{});
    return newer;
}

bool
Fetched::move(const Remote& remote, const fs::path& folder, const std::string& commit, bool force,
              std::string* why) const {
    struct Counted {
        Counted() { ++moves; }

        ~Counted() { --moves; }

        Counted(const Counted&) = delete;
        Counted& operator=(const Counted&) = delete;
        Counted(Counted&&) = delete;
        Counted& operator=(Counted&&) = delete;
    };

    const Counted counted;
    auto source = this->source(folder);
    if (!source || !write_source(folder, *source, Move{.to = commit, .by = own_process()})) {
        *why = std::format("Loupe cannot write in {}.", shown(folder));
        return false;
    }
    if (check_out_fit(remote, folder, commit, force, why)) {
        source->commit = commit;
        if (!write_source(folder, *source)) {
            *why = std::format("Loupe cannot write in {}.", shown(folder));
            return false;
        }
        return true;
    }
    std::string back;
    if (check_out(remote, folder, source->commit, true, &back) && write_source(folder, *source)) {
        *why +=
            std::format(" {} is back at {}: Update tries again.", shown(folder.filename()), short_hash(source->commit));
        return false;
    }
    (void)write_source(folder, *source, Move{.to = commit, .by = 0});
    *why += std::format(" {} now has files of two commits, {} and {}: Update tries again to finish.",
                        shown(folder.filename()), short_hash(source->commit), short_hash(commit));
    return false;
}

bool
Fetched::finish_move(const fs::path& folder, std::string* why) const {
    const auto source = this->source(folder);
    const auto cut_short = source ? read_move(folder) : std::nullopt;
    if (!cut_short) {
        return true;
    }
    if (under_way(*cut_short, folder)) {
        *why = std::format("A Loupe is updating {} right now.", shown(folder.filename()));
        return false;
    }
    log::info(std::format("finishing the update of {}, which ended part way", utf8(folder)));
    std::error_code error;
    fs::remove(folder / ".git" / "index.lock", error); // the ended Git's
    const Scratch scratch("git-");
    const Remote remote{.address = source->address, .scratch = scratch.path(), .stop = {}, .observe = {}};
    return move(remote, folder, cut_short->to, true, why) || !read_move(folder);
}

bool
Fetched::move_to(const fs::path& folder, const std::string& commit, const Remote& remote, std::string* why) const {
    if (!finish_move(folder, why)) {
        return false;
    }
    if (const std::string own = own_work(folder, remote.scratch); !own.empty()) {
        *why = std::format("{} has {}, which Update would not keep.", shown(folder.filename()), own);
        return false;
    }
    return move(remote, folder, commit, false, why);
}

fs::path
Fetched::take_out(const fs::path& folder, std::string* why) const {
    if (folder.empty() || !same_folder(folder.parent_path(), folder_)) {
        *why = std::format("{} is not one Loupe fetched.", shown(folder));
        return {};
    }
    fs::path taken = folder_ / partial_name();
    std::error_code error;
    if (!rename_retried(folder, taken, error)) {
        *why = std::format("{} cannot be deleted while a program uses it: {}.", shown(folder), error.message());
        return {};
    }
    return taken;
}

bool
Fetched::put_back(const fs::path& taken, const fs::path& folder) const {
    std::error_code error;
    return rename_retried(taken, folder, error);
}

bool
Fetched::erase(const fs::path& taken) const {
    return maker_of(utf8(taken.filename())) && same_folder(taken.parent_path(), folder_) && remove_tree(taken);
}

void
Fetched::sweep() const {
    std::vector<fs::path> left;
    std::error_code error;
    for (fs::directory_iterator it(folder_, error); !error && it != fs::directory_iterator{}; it.increment(error)) {
        if (const auto maker = maker_of(utf8(it->path().filename())); maker && !process_runs(*maker)) {
            left.push_back(it->path());
        }
    }
    for (const fs::path& each : left) {
        log::info(std::format("deleting {}, which another Loupe left half done", utf8(each)));
        remove_tree(each);
    }
}

} // namespace loupe::packages
