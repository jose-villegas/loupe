#include "project/demo_source.hpp"

#include <algorithm>
#include <cctype>
#include <format>
#include <fstream>
#include <string_view>
#include <system_error>
#include <utility>

#include "failure.hpp"
#include "log/log.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/demos.hpp"
#include "tools.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr std::string_view DEMOS = "launcher/demo/";
constexpr std::string_view SOURCE = "/source/";
constexpr std::string_view POINTER = "version https://git-lfs.github.com/spec/";
constexpr const char ARCHIVE_SUFFIX[] = ".tar.gz";
// How many hex digits of its list's SHA-256 name an archive (tools/ci/demo_sources.py).
constexpr size_t KEY_DIGITS = 16;

// The SHA-256 of the pointer Git LFS leaves for a file of this SHA-256 and size.
std::string
pointer_sha(const std::string& sha, uintmax_t bytes) {
    return update::sha256_text(std::format("{}v1\noid sha256:{}\nsize {}\n", POINTER, sha, bytes));
}

// Whether `folder` holds every file of `source`, each the one listed; false, with `why` set, at the first that is not.
bool
whole(const DemoSource& source, const fs::path& folder, std::string* why, const std::stop_token& stop) {
    for (const auto& [file, listed] : source.files) {
        const fs::path at = folder / from_utf8(file);
        const std::string sha = update::sha256_file(at, stop);
        std::error_code error;
        if (sha.empty() || (sha != listed && pointer_sha(sha, fs::file_size(at, error)) != listed)) {
            *why = stop.stop_requested() ? "cancelled" : "it is not the one this demo was made from\n" + file;
            return false;
        }
    }
    return true;
}

// "Bistro's source" for the demo bistro.
std::string
named(std::string demo) {
    demo.front() = static_cast<char>(std::toupper(static_cast<unsigned char>(demo.front())));
    return demo + "'s source";
}

// `why` as it goes on after a colon: its first letter lowered.
std::string
continued(std::string why) {
    if (!why.empty()) {
        why.front() = static_cast<char>(std::tolower(static_cast<unsigned char>(why.front())));
    }
    return why;
}

} // namespace

bool
lfs_pointer(const fs::path& file) {
    std::string head(POINTER.size(), '\0');
    std::ifstream(file, std::ios::binary).read(head.data(), static_cast<std::streamsize>(head.size()));
    return head == POINTER;
}

std::optional<DemoSource>
demo_source_of(const fs::path& file) {
    const fs::path copy = demos_around(file);
    const std::optional<DemoCopy> list = copy.empty() ? std::nullopt : read_demos(copy);
    if (!list) {
        return std::nullopt;
    }
    std::error_code error;
    const fs::path under = fs::absolute(file, error).lexically_normal().lexically_relative(copy);
    const std::string path = slashed(under);
    const size_t end = path.find(SOURCE);
    if (!path.starts_with(DEMOS) || end == std::string::npos || end <= DEMOS.size()) {
        return std::nullopt;
    }
    const std::string top = path.substr(0, end + SOURCE.size());
    const std::string demo = path.substr(DEMOS.size(), end - DEMOS.size());
    DemoSource source{.demo = demo, .name = {}, .folder = {}, .file = {}, .files = {}};
    std::string lines;
    for (auto it = list->files.lower_bound(top); it != list->files.end() && it->first.starts_with(top); ++it) {
        const std::string name = it->first.substr(top.size());
        lines += std::format("{}  {}\n", it->second, name);
        source.files.emplace(name, it->second);
    }
    if (source.files.empty()) {
        return std::nullopt;
    }
    const std::string key = update::sha256_text(lines).substr(0, KEY_DIGITS);
    source.name = std::format("{}-source-{}", demo, key);
    source.folder = packages::cached({.package = demo + "-source", .commit = key});
    source.file = source.folder / from_utf8(path.substr(top.size()));
    return source;
}

std::optional<DemoSource>
missing_source(const fs::path& file) {
    std::optional<DemoSource> source = lfs_pointer(file) ? demo_source_of(file) : std::nullopt;
    return source && !packages::is_done(source->folder) ? source : std::nullopt;
}

// A thread's wait for a source, as progress() tells it, from its start to its end.
class DemoSources::Waiting {
  public:
    Waiting(DemoSources& sources, const DemoSource& source) : sources_(sources), name_(source.name) {
        const std::scoped_lock hold(sources_.lock_);
        UnderWay& entry = sources_.under_way_[name_];
        entry.demo = source.demo;
        entry.waiting++;
    }

    Waiting(const Waiting&) = delete;
    Waiting& operator=(const Waiting&) = delete;
    Waiting(Waiting&&) = delete;
    Waiting& operator=(Waiting&&) = delete;

    ~Waiting() {
        const std::scoped_lock hold(sources_.lock_);
        const auto entry = sources_.under_way_.find(name_);
        if (--entry->second.waiting == 0) {
            sources_.under_way_.erase(entry);
        }
    }

  private:
    DemoSources& sources_;
    std::string name_;
};

void
DemoSources::use(MakeFetch fetch) {
    const std::scoped_lock hold(lock_);
    fetch_ = std::move(fetch);
}

bool
DemoSources::fetches() const {
    const std::scoped_lock hold(lock_);
    return static_cast<bool>(fetch_);
}

bool
DemoSources::get(const DemoSource& source, const fs::path& archive, std::string* why, const std::stop_token& stop) {
    const auto now = [&](const fs::path& part, uintmax_t bytes, bool unpacking) {
        const std::scoped_lock hold(lock_);
        UnderWay& entry = under_way_[source.name];
        entry.part = part;
        entry.bytes = bytes;
        entry.unpacking = unpacking;
        return fetch_;
    };
    const MakeFetch make_fetch = now({}, 0, false);
    if (!make_fetch) {
        *why = "this window downloads nothing";
        return false;
    }
    const fs::path log = fs::path(archive) += ".log";
    const fs::path answer = fs::path(archive) += ".json";
    const update::Fetch fetch = make_fetch(log, stop);
    const std::optional<update::Offer> offer =
        update::ask_release(SOURCES_TAG, source.name + ARCHIVE_SUFFIX, fetch, answer, why);
    bool got = false;
    if (offer) {
        (void)now(archive, offer->bytes, false);
        got = update::download(*offer, fetch, archive, why);
        (void)now({}, 0, got);
    }
    std::error_code error;
    fs::remove(log, error);
    fs::remove(answer, error);
    return got;
}

bool
DemoSources::ensure(const DemoSource& source, std::string* why, const std::stop_token& stop) {
    if (packages::is_done(source.folder)) {
        return true;
    }
    const Waiting waiting(*this, source);
    std::string failed;
    const fs::path checkout = autana_dir();
    if (!checkout.empty()
        && whole(source, checkout / from_utf8(DEMOS) / from_utf8(source.demo) / "source", &failed, stop)) {
        return true;
    }
    failed.clear();
    const packages::Away away{
        .get = [&](const fs::path& archive, std::string* said) { return get(source, archive, said, stop); },
        .check = [&](const fs::path& unpacked, std::string* said) { return whole(source, unpacked, said, stop); }};
    if (packages::ensure_got(away, source.folder, &failed, stop)) {
        log::info(std::format("{} is in {}", named(source.demo), utf8(source.folder)));
        return true;
    }
    *why = stop.stop_requested()
               ? "cancelled"
               : std::format("{} did not download: {}", named(source.demo), continued(std::move(failed)));
    return false;
}

std::optional<DemoSources::Progress>
DemoSources::progress(const std::string& name) const {
    const std::scoped_lock hold(lock_);
    const auto found = under_way_.find(name);
    if (found == under_way_.end()) {
        return std::nullopt;
    }
    const UnderWay& entry = found->second;
    Progress progress{.doing = std::format("{} {}", entry.unpacking ? "Unpacking" : "Fetching", named(entry.demo)),
                      .fraction = {},
                      .elapsed_s =
                          std::chrono::duration<double>(std::chrono::steady_clock::now() - entry.since).count()};
    if (entry.bytes > 0) {
        std::error_code error;
        const uintmax_t came = fs::file_size(entry.part, error);
        progress.fraction = error ? 0.0F : std::min(1.0F, static_cast<float>(came) / static_cast<float>(entry.bytes));
    }
    return progress;
}

} // namespace loupe::project
