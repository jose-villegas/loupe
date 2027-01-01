#include "update/update.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <cstddef>
#include <cstdint>
#include <format>
#include <fstream>
#include <system_error>
#include <utility>
#include <vector>

#include <nlohmann/json.hpp>

#include "engine/renderer.hpp"
#include "failure.hpp"
#include "log/log.hpp"
#include "options.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::update {

namespace {

constexpr const char SETTINGS_FILE[] = "settings.txt";
constexpr const char FOLLOW_KEY[] = "updates=";
// Where its lines come from in Loupe's log.
constexpr const char LOG_SOURCE[] = "update";
constexpr const char UPDATE_DIR[] = "update";
constexpr const char API[] = "https://api.github.com/repos/" LOUPE_REPO;
constexpr const char JSON_TYPE[] = "application/vnd.github+json";
constexpr const char SHA_TYPE[] = "application/vnd.github.sha";
constexpr const char DOWNLOAD_TYPE[] = "application/octet-stream";
constexpr const char DIGEST_PREFIX[] = "sha256:";
constexpr size_t SHA256_HEX = 64;
// How many of a commit's hex digits name it to a person, as git's short hashes do.
constexpr size_t SHORT_COMMIT = 9;
// What an installed copy's setup is started with: silent, and to start Loupe
// again when done (cmake/nsis/install.nsh).
constexpr const char* SETUP_ARGS[] = {"/S", "/relaunch"};
// What a portable swap renames each file it replaces to: put back when the
// swap fails, removed when it succeeds; the running executable's at the next start.
constexpr const char ASIDE_SUFFIX[] = ".old";
// What a running executable is renamed to when a swap is undone at start,
// since it cannot be removed while it runs; removed at the next start.
constexpr const char DISCARD_SUFFIX[] = ".discard";
// The temporary folders a setup is run from, each new and named at random.
constexpr const char SETUP_FOLDER_PREFIX[] = "loupe-setup-";

// The words settings.txt spells each Follow with.
constexpr const char* FOLLOW_WORDS[] = {"off", "releases", "main"};

// A copy's update folder's files: the answers and the download on their way,
// the staged build with its record (write_stage_record()), and a swap's journal.
struct Files {
    fs::path dir, release, commit, part, staged, record, applied, failed, unpacked, journal, tool_log;
};

// The files in `dir`.
Files
files_in(const fs::path& dir) {
    return {.dir = dir,
            .release = dir / "release.json",
            .commit = dir / "commit.txt",
            .part = dir / "download.part",
            .staged = dir / "staged",
            .record = dir / "staged.json",
            .applied = dir / "applied.txt",
            .failed = dir / "failed.txt",
            .unpacked = dir / "unpacked",
            .journal = dir / "swap.json",
            .tool_log = dir / "tool.log"};
}

// <config>/update/<tag>/, the tag the folder `copy` is installed in (its
// executable's): two copies sharing a settings folder never clear or apply
// each other's staged build. <config>/update/ itself without an executable.
Files
files_of(const Copy& copy) {
    const fs::path shared = copy.config / UPDATE_DIR;
    if (copy.exe.empty()) {
        return files_in(shared);
    }
    std::error_code error;
    return files_in(shared / folder_tag(fs::absolute(copy.exe, error).parent_path()));
}

// `file` parsed; discarded when it is missing or not JSON.
nlohmann::json
read_json(const fs::path& file) {
    try {
        return nlohmann::json::parse(read_text(file), nullptr, false);
    } catch (const nlohmann::json::exception&) {
        return nlohmann::json(nlohmann::json::value_t::discarded);
    }
}

// `object`'s string named `key`; empty when it has none.
std::string
text(const nlohmann::json& object, const char* key) {
    const auto it = object.is_object() ? object.find(key) : object.end();
    return it != object.end() && it->is_string() ? it->get<std::string>() : std::string();
}

Follow
own_channel(Channel channel) {
    switch (channel) {
        case Channel::Releases: return Follow::Releases;
        case Channel::Main: return Follow::Main;
        case Channel::None: break;
    }
    return Follow::Off;
}

// The commit, short, or the version an offer names.
std::string
describe(const Offer& offer) {
    return offer.version.empty() ? std::format("{} at {}", offer.tag, offer.commit.substr(0, SHORT_COMMIT))
                                 : offer.version;
}

// How About names `offer`: its version, or its tag for the main build, and its commit, short.
Status
status_of(State state, const Offer& offer) {
    return {.state = state,
            .version = offer.version.empty() ? offer.tag : offer.version,
            .commit = offer.commit.substr(0, SHORT_COMMIT),
            .why = "",
            .bytes = offer.bytes};
}

// A Status of `state` alone, or with why it failed.
Status
only(State state, std::string why = "") {
    return {.state = state, .version = "", .commit = "", .why = std::move(why)};
}

void
tell(const Report& report, const Status& status) {
    if (report) {
        report(status);
    }
}

// A staged build as its record, staged.json, tells it: the offer, the channel
// it was staged on, and the commit of the copy that staged it.
struct Staged {
    Offer offer;
    std::string followed;
    std::string staged_by;
};

bool
write_stage_record(const Files& files, const Offer& offer, Follow follow, const std::string& staged_by,
                   std::error_code* error = nullptr) {
    const nlohmann::json record = {
        {"name", offer.name},    {"sha256", offer.sha256},   {"followed", FOLLOW_WORDS[static_cast<size_t>(follow)]},
        {"tag", offer.tag},      {"version", offer.version}, {"commit", offer.commit},
        {"staged_by", staged_by}};
    return write_lines(files.record, {record.dump(2)}, error);
}

// The staged build; none when nothing is staged.
std::optional<Staged>
staged_build(const Files& files) {
    const nlohmann::json record = read_json(files.record);
    if (!record.is_object() || text(record, "name").empty() || text(record, "sha256").empty()) {
        return std::nullopt;
    }
    return Staged{.offer = {.tag = text(record, "tag"),
                            .version = text(record, "version"),
                            .commit = text(record, "commit"),
                            .name = text(record, "name"),
                            .url = "",
                            .sha256 = text(record, "sha256")},
                  .followed = text(record, "followed"),
                  .staged_by = text(record, "staged_by")};
}

void
clear_stage(const Files& files) {
    std::error_code error;
    fs::remove(files.record, error);
    fs::remove_all(files.staged, error);
}

// `offer`'s download into the staging folder for `copy`, verified; what happened.
std::string
stage(const Copy& copy, const Files& files, const Offer& offer, Follow follow, const Fetch& fetch,
      const Report& report) {
    const std::optional<Staged> staged = staged_build(files);
    if (staged && staged->offer.sha256 == offer.sha256
        && staged->followed == FOLLOW_WORDS[static_cast<size_t>(follow)]) {
        // Staged again by this copy, which may not be the one that staged it.
        write_stage_record(files, offer, follow, copy.id.commit);
        tell(report, status_of(State::Ready, offer));
        return std::format("{} is already staged", describe(offer));
    }
    std::string why;
    std::error_code error;
    fs::remove(files.part, error);
    tell(report, status_of(State::Downloading, offer));
    if (!download(offer, fetch, files.part, &why)) {
        return why;
    }
    clear_stage(files);
    fs::create_directories(files.staged, error);
    fs::rename(files.part, files.staged / offer.name, error);
    if (error || !write_stage_record(files, offer, follow, copy.id.commit, &error)) {
        return failure("Not kept", error, files.staged / offer.name);
    }
    tell(report, status_of(State::Ready, offer));
    return std::format("staged {}: {}", describe(offer), offer.name);
}

// One file a swap puts in place, and whether there was one to set aside.
struct Swapped {
    fs::path target;
    bool had_one;
};

fs::path
aside(const fs::path& file) {
    return fs::path(file) += ASIDE_SUFFIX;
}

// A swap's journal, swap.json, written before its first file and again,
// marked done, after its last: what settle() finishes or undoes after a crash.
// False, with `why` set, when it cannot be written.
bool
write_journal(const Files& files, const std::vector<Swapped>& swap, bool done, std::string* why) {
    nlohmann::json targets = nlohmann::json::array();
    for (const Swapped& swapped : swap) {
        targets.push_back({{"target", utf8(swapped.target)}, {"had_one", swapped.had_one}});
    }
    std::error_code error;
    if (!write_lines(files.journal, {nlohmann::json{{"files", targets}, {"done", done}}.dump(2)}, &error)) {
        *why = failure(CANNOT_WRITE, error, files.journal);
        return false;
    }
    return true;
}

// The swap a journal holds, and whether it was done; none when there is no journal.
std::optional<std::pair<std::vector<Swapped>, bool>>
read_journal(const Files& files) {
    std::error_code error;
    if (!fs::exists(files.journal, error)) {
        return std::nullopt;
    }
    const nlohmann::json journal = read_json(files.journal);
    const auto targets = journal.is_object() ? journal.find("files") : journal.end();
    std::vector<Swapped> swap;
    for (const nlohmann::json& file : targets != journal.end() && targets->is_array() ? *targets : nlohmann::json()) {
        const auto had_one = file.is_object() ? file.find("had_one") : file.end();
        if (!text(file, "target").empty() && had_one != file.end() && had_one->is_boolean()) {
            swap.push_back({.target = from_utf8(text(file, "target")), .had_one = had_one->get<bool>()});
        }
    }
    const auto done = journal.is_object() ? journal.find("done") : journal.end();
    return std::pair{swap, done != journal.end() && done->is_boolean() && done->get<bool>()};
}

// `source` in place of `swapped`'s target, which is renamed aside first; false with `why`.
bool
put(const fs::path& source, const Swapped& swapped, std::string* why) {
    std::error_code error;
    fs::create_directories(swapped.target.parent_path(), error);
    if (swapped.had_one) {
        fs::rename(swapped.target, aside(swapped.target), error);
        if (error) {
            *why = failure("Not replaced", error, swapped.target);
            return false;
        }
    }
    if (!fs::copy_file(source, swapped.target, error)) {
        *why = failure("Not replaced", error, swapped.target);
        return false;
    }
    fs::permissions(swapped.target, fs::status(source, error).permissions(), error);
    return true;
}

// Every target as it was before the swap, last first: a new file removed (a
// running one renamed out of the way) and the one set aside put back. A
// target whose old file was never set aside was not reached.
bool
undo(const std::vector<Swapped>& swap) {
    std::error_code error;
    bool restored = true;
    for (auto it = swap.rbegin(); it != swap.rend(); ++it) {
        if (it->had_one && !fs::exists(aside(it->target), error)) {
            continue;
        }
        if (!fs::remove(it->target, error) && fs::exists(it->target, error)) {
            fs::rename(it->target, fs::path(it->target) += DISCARD_SUFFIX, error);
        }
        if (it->had_one) {
            fs::rename(aside(it->target), it->target, error);
        }
        restored &= !error;
    }
    return restored;
}

// A loaded DLL can still be locked. Keep the completed journal so settle()
// retries those removals at the next start.
bool
finish(const std::vector<Swapped>& swap, const fs::path& running) {
    std::error_code error;
    bool removed = true;
    for (const Swapped& swapped : swap) {
        if (swapped.target != running) {
            fs::remove(aside(swapped.target), error);
            removed &= !error;
        }
    }
    return removed;
}

// The file in `dir`'s tree named as `copy`'s executable; empty when there is none.
fs::path
find_exe(const fs::path& dir, const Copy& copy) {
    const fs::path name = copy.exe.filename();
    std::error_code error;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(dir, error)) {
        if (entry.is_regular_file(error) && entry.path().filename() == name) {
            return entry.path();
        }
    }
    return {};
}

bool
begin_swap(const Files& files, const std::vector<Swapped>& swap, std::string* why) {
    // At startup the previous process may still have held a DLL open.
    std::error_code error;
    const auto previous = read_journal(files);
    if (previous && previous->second && finish(previous->first, {})) {
        fs::remove(files.journal, error);
    }
    // Undo treats an aside as proof this swap reached its target. No aside
    // from a previous swap can remain, even for files we might never reach.
    if (fs::exists(files.journal, error) || error || !finish(swap, {})) {
        *why = "The last update did not finish\nClose other Loupe windows and restart.";
        return false;
    }
    return write_journal(files, swap, false, why);
}

// The archive unpacked in the update folder, then each of the copy's files,
// the running executable among them, renamed aside and replaced; when one
// cannot be, every one is put back, so the copy is whole either way. A crash
// part way leaves the journal, and settle() puts them back at the next start.
bool
swap_portable(const Copy& copy, const Files& files, const fs::path& archive, std::string* why) {
    std::error_code error;
    fs::remove_all(files.unpacked, error);
    fs::create_directories(files.unpacked, error);
    if (!untar(archive, files.unpacked, files.tool_log)) {
        *why = failure(NOT_UNPACKED, logged_reason(files.tool_log, "tar could not read it"), archive);
        return false;
    }
    const fs::path exe = find_exe(files.unpacked, copy);
    if (exe.empty()) {
        *why = std::format("{} holds no {}", utf8(archive.filename()), utf8(copy.exe.filename()));
        return false;
    }
    // The archive's root folder (CPack's archives hold one), and the copy's
    // folder that stands for it: as many levels above the executable as the
    // archive's is below its root.
    const fs::path top = files.unpacked / *fs::relative(exe, files.unpacked).begin();
    fs::path root = copy.exe.parent_path();
    for (const fs::path& level : fs::relative(exe, top).parent_path()) {
        (void)level;
        root = root.parent_path();
    }
    std::vector<fs::path> sources;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(top, error)) {
        if (entry.is_regular_file(error)) {
            sources.push_back(entry.path());
        }
    }
    std::ranges::sort(sources);
    std::vector<Swapped> swap;
    swap.reserve(sources.size());
    for (const fs::path& source : sources) {
        const fs::path target = root / fs::relative(source, top);
        swap.push_back({.target = target, .had_one = fs::exists(target, error)});
    }
    if (!begin_swap(files, swap, why)) {
        fs::remove_all(files.unpacked, error);
        return false;
    }
    bool swapped = true;
    for (size_t i = 0; swapped && i < swap.size(); i++) {
        swapped = put(sources[i], swap[i], why);
    }
    swapped = swapped && write_journal(files, swap, true, why);
    if (swapped ? finish(swap, copy.exe) : undo(swap)) {
        fs::remove(files.journal, error);
    }
    fs::remove_all(files.unpacked, error);
    return swapped;
}

// The staged setup copied into a fresh folder, so nothing beside it there
// (a DLL it would load) was put by anyone else, then run as hashed: no one
// can change it between the two. False with `why` set when it was as hashed
// but did not start (permission refused), empty when it changed.
bool
run_setup(const fs::path& file, const std::string& sha256, const Launch& launch, std::string* why) {
    // Kept: the setup runs on after Loupe has closed; settle() removes it.
    Scratch folder(SETUP_FOLDER_PREFIX);
    folder.keep();
    const fs::path setup = folder.path() / file.filename();
    std::error_code error;
    return !folder.path().empty() && fs::copy_file(file, setup, error) && run_verified(setup, sha256, [&] {
        if (launch(setup, std::vector<std::string>(std::begin(SETUP_ARGS), std::end(SETUP_ARGS)))) {
            return true;
        }
        *why = std::format("{} did not start", utf8(setup.filename()));
        return false;
    });
}

} // namespace

bool
can_update(const Copy& copy) {
    return copy.id.built_for != Channel::None && !copy.config.empty();
}

bool
asks(const Copy& copy, Follow follow) {
    return can_update(copy) && follow != Follow::Off;
}

Follow
follow(const Copy& copy) {
    if (!can_update(copy)) {
        return Follow::Off;
    }
    const Follow own = own_channel(copy.id.built_for);
    for (const std::string& line : read_lines(copy.config / SETTINGS_FILE)) {
        if (!line.starts_with(FOLLOW_KEY)) {
            continue;
        }
        for (size_t i = 0; i < std::size(FOLLOW_WORDS); i++) {
            if (line.substr(std::string_view(FOLLOW_KEY).size()) == FOLLOW_WORDS[i]) {
                return static_cast<Follow>(i);
            }
        }
    }
    return own;
}

bool
set_follow(const Copy& copy, Follow follow) {
    if (copy.config.empty()) {
        return false;
    }
    const fs::path file = copy.config / SETTINGS_FILE;
    std::vector<std::string> lines;
    for (std::string& line : read_lines(file)) {
        if (!line.starts_with(FOLLOW_KEY)) {
            lines.push_back(std::move(line));
        }
    }
    lines.push_back(std::string(FOLLOW_KEY) + FOLLOW_WORDS[static_cast<size_t>(follow)]);
    return write_lines(file, lines);
}

std::string_view
asset_suffix(const Copy& copy) {
#ifdef LOUPE_SETUP_SUFFIX
    if (copy.id.installed) {
        return LOUPE_SETUP_SUFFIX;
    }
#else
    (void)copy;
#endif
    return LOUPE_PORTABLE_SUFFIX;
}

std::optional<Offer>
parse_offer(const nlohmann::json& release, std::string_view suffix, std::string* why) {
    Offer offer;
    offer.tag = text(release, "tag_name");
    const auto assets = release.is_object() ? release.find("assets") : release.end();
    if (offer.tag.empty() || assets == release.end() || !assets->is_array()) {
        *why = "the release has no tag or no assets";
        return std::nullopt;
    }
    if (offer.tag.starts_with('v')) {
        offer.version = offer.tag.substr(1, offer.tag.find('-') - 1);
    }
    for (const nlohmann::json& asset : *assets) {
        const std::string name = text(asset, "name");
        if (!name.ends_with(suffix)) {
            continue;
        }
        const std::string digest = text(asset, "digest");
        const std::string url = text(asset, "browser_download_url");
        if (!digest.starts_with(DIGEST_PREFIX) || digest.size() != std::string_view(DIGEST_PREFIX).size() + SHA256_HEX
            || url.empty()) {
            *why = std::format("{} has no SHA-256 digest or no download URL", name);
            return std::nullopt;
        }
        offer.name = name;
        offer.url = url;
        offer.sha256 = digest.substr(std::string_view(DIGEST_PREFIX).size());
        if (const auto size = asset.find("size"); size != asset.end() && size->is_number_unsigned()) {
            offer.bytes = size->get<uintmax_t>();
        }
        return offer;
    }
    *why = std::format("{} has no download named *{}", offer.tag, suffix);
    return std::nullopt;
}

bool
is_newer(const Offer& offer, const BuildId& id, Follow follow) {
    if (follow == Follow::Main) {
        return !offer.commit.empty() && id.commit != "unknown" && !offer.commit.starts_with(id.commit);
    }
    if (follow != Follow::Releases) {
        return false;
    }
    const std::optional<std::vector<long long>> offered = version_parts(offer.version);
    const std::optional<std::vector<long long>> own = version_parts(id.version);
    return offered && own && *offered > *own;
}

namespace {

// Why curl failed to fetch `url`, by its exit code and what it `said`.
std::string
curl_failure(const std::string& url, int code, const std::vector<std::string>& said) {
    // It found no proxy, no host, no way to it, or no answer in time.
    constexpr std::array<int, 4> NO_ANSWER = {5, 6, 7, 28};
    constexpr int NOT_WRITTEN = 23;
    const std::string last = said.empty() ? "curl gave no reason" : said.back();
    if (std::ranges::find(NO_ANSWER, code) != NO_ANSWER.end()) {
        const std::string host = url.substr(std::min(url.find("//"), url.size() - 2) + 2);
        return std::format("Nothing answers at {}: is this computer online?\n{}",
                           host.substr(0, host.find_first_of(":/")), last);
    }
    return code == NOT_WRITTEN ? "The download could not be written\nThe disk may be full.\n" + last : last;
}

} // namespace

Fetch
curl(const fs::path& log, const std::stop_token& stop, int stalled_s) {
    return [log, stop, stalled_s](const std::string& url, const std::string& accept, const fs::path& out,
                                  std::string* why) {
        const fs::path program = system_program("curl");
        if (program.empty()) {
            *why = "Not found: curl";
            return false;
        }
        std::error_code error;
        fs::create_directories(out.parent_path(), error);
        int code = 0;
        if (run_logged({utf8(program), "-fsSL", "--retry", "2", "--connect-timeout", "30", "--speed-limit", "1000",
                        "--speed-time", std::to_string(stalled_s), "-H", "Accept: " + accept, "-o", utf8(out), url},
                       log, stop, &code)) {
            return true;
        }
        if (stop.stop_requested()) {
            *why = "stopped";
            return false;
        }
        *why = curl_failure(url, code, read_lines(log));
        return false;
    };
}

namespace {

// Where GitHub answers for the release tagged `tag`, the latest one for an empty tag.
std::string
release_address(const std::string& tag) {
    return std::format("{}/releases/{}", API, tag.empty() ? "latest" : "tags/" + tag);
}

} // namespace

std::optional<Offer>
ask_release(const std::string& tag, std::string_view suffix, const Fetch& fetch, const fs::path& answer,
            std::string* why) {
    const std::string address = release_address(tag);
    if (!fetch(address, JSON_TYPE, answer, why)) {
        *why = std::format("{}\nAsking {}", *why, address);
        return std::nullopt;
    }
    const nlohmann::json release = read_json(answer);
    if (release.is_discarded()) {
        *why = std::format("{} answered no JSON", address);
        return std::nullopt;
    }
    return parse_offer(release, suffix, why);
}

bool
download(const Offer& offer, const Fetch& fetch, const fs::path& out, std::string* why) {
    std::error_code error;
    if (!fetch(offer.url, DOWNLOAD_TYPE, out, why)) {
        fs::remove(out, error);
        *why = std::format("{}\nDownloading {}", *why, offer.url);
        return false;
    }
    const std::string digest = sha256_file(out);
    if (digest != offer.sha256) {
        fs::remove(out, error);
        *why = std::format("The download is not the file GitHub offers: deleted\n{} has SHA-256 {}, not GitHub's {}",
                           offer.name, digest, offer.sha256);
        return false;
    }
    return true;
}

namespace {

// check()'s steps; what it did, as one line, and Ready or UpToDate told to `report`.
std::string
check_steps(const Copy& copy, Follow follow, const Fetch& fetch, const Report& report) {
    if (!asks(copy, follow)) {
        return copy.id.built_for == Channel::None ? "a local build never updates" : "updates are off";
    }
    const Files files = files_of(copy);
    const std::string tag = follow == Follow::Releases ? std::string() : LOUPE_MAIN_TAG;
    std::string why;
    std::optional<Offer> offer = ask_release(tag, asset_suffix(copy), fetch, files.release, &why);
    if (!offer) {
        return why;
    }
    if (follow == Follow::Main) {
        const std::string commit_url = std::format("{}/commits/{}", API, offer->tag);
        if (!fetch(commit_url, SHA_TYPE, files.commit, &why)) {
            return std::format("{}\nAsking {}", why, commit_url);
        }
        const std::vector<std::string> commit = read_lines(files.commit);
        offer->commit = commit.empty() ? "" : commit[0];
    }
    if (!is_newer(*offer, copy.id, follow)) {
        clear_stage(files);
        tell(report, status_of(State::UpToDate, *offer));
        return std::format("up to date: {} offers {}", release_address(tag), describe(*offer));
    }
    return stage(copy, files, *offer, follow, fetch, report);
}

} // namespace

std::string
check(const Copy& copy, Follow follow, const Fetch& fetch, const Report& report) {
    if (!asks(copy, follow)) {
        tell(report, only(State::Off));
        return check_steps(copy, follow, fetch, {});
    }
    tell(report, only(State::Checking));
    State ended = State::Failed;
    std::string line = check_steps(copy, follow, fetch, [&](const Status& status) {
        ended = status.state;
        tell(report, status);
    });
    if (ended != State::Ready && ended != State::UpToDate) {
        tell(report, only(State::Failed, line));
    }
    return line;
}

std::optional<Status>
staged(const Copy& copy, Follow follow) {
    if (!asks(copy, follow)) {
        return std::nullopt;
    }
    const Files files = files_of(copy);
    const std::optional<Staged> build = staged_build(files);
    std::error_code error;
    if (!build || build->staged_by != copy.id.commit || build->followed != FOLLOW_WORDS[static_cast<size_t>(follow)]
        || !is_newer(build->offer, copy.id, follow) || !fs::exists(files.staged / build->offer.name, error)) {
        return std::nullopt;
    }
    return status_of(State::Ready, build->offer);
}

bool
apply_staged(const Copy& copy, Follow follow, std::string* why, const Launch& launch) {
    why->clear();
    if (copy.config.empty()) {
        return false;
    }
    const Files files = files_of(copy);
    const std::optional<Staged> staged = staged_build(files);
    if (!staged) {
        return false;
    }
    const Offer& offer = staged->offer;
    // Staged by another build: this one may be newer than it, put in by hand.
    if (staged->staged_by != copy.id.commit) {
        *why = std::format("the staged {} was staged by {}, not this copy's {}: cleared", describe(offer),
                           staged->staged_by, copy.id.commit);
        clear_stage(files);
        return false;
    }
    if (staged->followed != FOLLOW_WORDS[static_cast<size_t>(follow)] || !is_newer(offer, copy.id, follow)) {
        *why = std::format("the staged {} is not newer on what this copy follows now: cleared", describe(offer));
        clear_stage(files);
        return false;
    }
    const fs::path file = files.staged / offer.name;
    // Read at the next start: a copy of another commit then is the new build.
    if (std::error_code failed; !write_lines(files.applied, {copy.id.commit}, &failed)) {
        *why = failure(CANNOT_WRITE, failed, files.applied);
        return false;
    }
    const bool applied = copy.id.installed ? run_setup(file, offer.sha256, launch, why)
                                           : sha256_file(file) == offer.sha256 && swap_portable(copy, files, file, why);
    std::error_code error;
    if (!applied) {
        fs::remove(files.applied, error);
        if (why->empty()) {
            *why = std::format("{} changed since it was staged: cleared", utf8(file));
            clear_stage(files);
        }
        return false;
    }
    fs::remove(files.record, error);
    if (!copy.id.installed) {
        fs::remove_all(files.staged, error);
    }
    return true;
}

// What a start finds of the swap that `files` record: a journal finished or
// undone, and "Updated to" or the failure it ended in.
std::optional<std::string>
settle_in(const Copy& copy, const Files& files) {
    std::error_code error;
    // A swap cut short: done, its files set aside are removed; else every file is put back.
    const std::optional<std::pair<std::vector<Swapped>, bool>> journal = read_journal(files);
    if (journal && (journal->second ? finish(journal->first, {}) : undo(journal->first))) {
        fs::remove(files.journal, error);
    }
    if (journal && !journal->second) {
        fs::remove(files.applied, error);
        log("a swap that did not finish was undone");
    }
    const std::vector<std::string> failed = read_lines(files.failed);
    fs::remove(files.failed, error);
    const std::vector<std::string> applied = read_lines(files.applied);
    if (applied.empty()) {
        return failed.empty() ? std::nullopt
                              : std::optional(std::format("The last update did not go in: {}", failed[0]));
    }
    fs::remove(files.applied, error);
    fs::remove_all(files.staged, error);
    if (applied[0] == copy.id.commit) {
        std::string kept = "The last update did not go in: another Loupe window was open, or the update stopped";
        log(kept);
        return kept;
    }
    std::string updated = std::format("Updated to {} ({})", copy.id.version, copy.id.commit);
    log(updated);
    return updated;
}

// Whether the update recorded in <config>/update/ itself, by a build from
// before the folders were one per copy, was this copy's. That build's
// applied.txt names only the commit it left, so what it left beside it says:
// for the installed copy, its setup still staged (a portable swap clears
// staged/); for a portable one, its own executable set aside beside it or
// named in the journal of a swap cut short.
bool
swapped_through_shared(const Copy& copy, const Files& shared) {
    std::error_code error;
    if (copy.exe.empty()) {
        return false;
    }
    if (copy.id.installed) {
        for (const fs::directory_entry& entry : fs::directory_iterator(shared.staged, error)) {
            if (utf8(entry.path().filename()).ends_with(asset_suffix(copy))) {
                return true;
            }
        }
        return false;
    }
    if (fs::exists(aside(copy.exe), error)) {
        return true;
    }
    const std::optional<std::pair<std::vector<Swapped>, bool>> journal = read_journal(shared);
    return journal && std::ranges::any_of(journal->first, [&copy](const Swapped& swapped) {
               std::error_code same_error;
               return fs::equivalent(swapped.target, copy.exe, same_error) || swapped.target == copy.exe;
           });
}

std::optional<std::string>
settle(const Copy& copy) {
    std::error_code error;
    for (const fs::directory_entry& entry : fs::directory_iterator(fs::temp_directory_path(error), error)) {
        if (entry.path().filename().string().starts_with(SETUP_FOLDER_PREFIX)) {
            fs::remove_all(entry.path(), error);
        }
    }
    remove_left_copies();
    if (copy.config.empty()) {
        return std::nullopt;
    }
    const Files shared = files_in(copy.config / UPDATE_DIR);
    const bool through_shared = swapped_through_shared(copy, shared);
    std::optional<std::string> said = settle_in(copy, files_of(copy));
    if (through_shared) {
        const std::optional<std::string> before = settle_in(copy, shared);
        said = said ? said : before;
        // What else the build before kept there (an offer, a download, a build
        // no copy applied), the copies' own folders kept.
        for (const fs::directory_entry& entry : fs::directory_iterator(shared.dir, error)) {
            if (entry.path() != shared.journal && !is_path_tag(utf8(entry.path().filename()))) {
                fs::remove_all(entry.path(), error);
            }
        }
    }
    if (!copy.exe.empty() && !fs::exists(files_of(copy).journal, error) && !fs::exists(shared.journal, error)) {
        fs::remove(aside(copy.exe), error);
        fs::remove(fs::path(copy.exe) += DISCARD_SUFFIX, error);
        packages::retire_renderers(copy.exe, copy.id.autana_commit);
    }
    return said;
}

MakeFetch
curl_checks(const Copy& copy) {
    return [log = files_of(copy).tool_log](const std::stop_token& stop) { return curl(log, stop); };
}

Updater::Updater(Copy copy, MakeFetch make_fetch, Launch launch)
    : copy_(std::move(copy)), part_(files_of(copy_).part), make_fetch_(std::move(make_fetch)),
      launch_(std::move(launch)), follow_(update::follow(copy_)) {
    if (asks(copy_, follow_)) {
        status_ = staged(copy_, follow_).value_or(only(State::Idle));
    }
}

Updater::~Updater() { stop(); }

Status
Updater::status() const {
    Status result;
    {
        const std::scoped_lock hold(lock_);
        if (status_.state != State::Checking && status_.state != State::Downloading) {
            return status_;
        }
        result = status_;
        result.elapsed_s = std::chrono::duration<double>(std::chrono::steady_clock::now() - started_).count();
    }
    if (result.state == State::Downloading && result.bytes > 0) {
        std::error_code error;
        const auto bytes = fs::file_size(part_, error);
        if (!error && bytes <= result.bytes) {
            result.fraction = static_cast<float>(bytes) / static_cast<float>(result.bytes);
        }
    }
    return result;
}

Follow
Updater::follow() const {
    const std::scoped_lock hold(lock_);
    return follow_;
}

void
Updater::set(const Status& status) {
    const std::scoped_lock hold(lock_);
    if (status.state != status_.state) {
        started_ = std::chrono::steady_clock::now();
    }
    status_ = status;
}

void
Updater::stop() {
    thread_.request_stop();
    if (thread_.joinable()) {
        thread_.join();
    }
}

bool
Updater::set_follow(Follow follow) {
    const bool saved = update::set_follow(copy_, follow);
    stop();
    {
        const std::scoped_lock hold(lock_);
        follow_ = follow;
        // A check of it, about to start, says the rest.
        status_ = only(asks(copy_, follow) ? State::Idle : State::Off);
    }
    check();
    return saved;
}

void
Updater::check() {
    Follow follow = Follow::Off;
    {
        const std::scoped_lock hold(lock_);
        // Every check ends on its last word (check()): until then it is under way.
        if (status_.state == State::Checking || status_.state == State::Downloading || !asks(copy_, follow_)) {
            return;
        }
        follow = follow_;
    }
    // The check before it, if any, has said its last word: joined at once.
    stop();
    cancelled_ = false;
    set(only(State::Checking));
    thread_ = std::jthread([this, follow](const std::stop_token& stop) {
        const std::string line = update::check(copy_, follow, make_fetch_(stop), [&](const Status& status) {
            const bool ended = status.state == State::Failed && cancelled_;
            set(ended ? staged(copy_, follow).value_or(only(State::Cancelled)) : status);
        });
        log(line);
    });
}

void
Updater::cancel() {
    cancelled_ = true;
    thread_.request_stop();
}

bool
Updater::restart(std::string* why) {
    stop();
    bool restarted = apply_staged(copy_, follow(), why, launch_);
    if (!restarted && why->empty()) {
        *why = "nothing is staged";
    }
    if (restarted && !copy_.id.installed && !launch_(copy_.exe, {})) {
        restarted = false;
        *why = std::format("the new build is in place, but {} did not start: start it again", utf8(copy_.exe));
    }
    log(restarted ? "swapped the staged build in, starting it" : *why);
    if (!restarted) {
        set(only(State::Failed, *why));
        // Said by About at the next start (settle()): the window is gone by now.
        (void)write_lines(files_of(copy_).failed, {headline(*why)});
    }
    return restarted;
}

void
log(const std::string& line) {
    loupe::log::sink().write(loupe::log::Level::Info, LOG_SOURCE, line);
}

} // namespace loupe::update
