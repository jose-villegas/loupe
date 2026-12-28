// The package cache: the autana archive Loupe carries, unpacked once per
// version into a per-user folder, marked done before it is renamed into place
// (packages/packages.hpp).
#include <cstdlib>
#include <filesystem>
#include <random>
#include <string>
#include <system_error>
#include <vector>

#include "commits.inc"
#include "engine/renderer.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr const char AUTANA[] = "autana";
constexpr const char DEMOS[] = "autana-demos";
// The last file written into an unpacking, before it is renamed into place:
// the SHA-256 of the archive it came from.
constexpr const char DONE[] = "done";
// An unpacking under way, beside the folder it becomes: FOLDER.partial-<random>.
constexpr const char PARTIAL[] = ".partial-";
// autana's build_pack.py --export writes one, which the system's tar unpacks everywhere.
constexpr const char ARCHIVE_SUFFIX[] = ".tar.gz";
constexpr std::string_view RENDER_PREFIX = "autana-render-";
// The packages folder installed beside loupe (cmake/package.cmake), and the build's own.
constexpr const char INSTALLED[] = LOUPE_PACKAGES_DIR;
constexpr const char BUILT[] = LOUPE_PACKAGES_BUILT;
// A source build's own cache, in its build tree; empty in the downloads.
constexpr const char BUILD_CACHE[] = LOUPE_PACKAGE_CACHE;

// A folder name no other unpacking picks.
std::string
partial_name(const fs::path& folder) {
    std::random_device random;
    return utf8(folder.filename()) + PARTIAL + std::to_string(random());
}

// True when `folder` holds the archive whose SHA-256 is `sha`, unpacked whole.
bool
holds(const fs::path& folder, const std::string& sha) {
    const std::vector<std::string> done = read_lines(folder / DONE);
    return !done.empty() && done.front() == sha;
}

// `archive` unpacked into the new folder `into` by the system's tar, its log
// beside it, then marked done with `sha`.
bool
unpack(const fs::path& archive, const fs::path& into, const std::string& sha, std::string* why,
       const std::stop_token& stop) {
    std::error_code error;
    if (fs::create_directories(into, error), error) {
        *why = "cannot make " + utf8(into) + ": " + error.message();
        return false;
    }
    const fs::path log = into.parent_path() / (utf8(into.filename()) + ".log");
    const bool ok = untar(archive, into, log, stop);
    if (!ok) {
        *why = "cannot unpack " + utf8(archive) + ":\n" + read_text(log);
    } else if (!write_lines(into / DONE, {sha})) {
        *why = "cannot write " + utf8(into / DONE);
    }
    fs::remove(log, error);
    return ok && why->empty();
}

} // namespace

Version
bundled() {
    return {.package = AUTANA, .commit = LOUPE_AUTANA_COMMIT};
}

Head
bundled_head() {
    return {.commit = LOUPE_AUTANA_COMMIT, .date = LOUPE_AUTANA_DATE, .subject = LOUPE_AUTANA_SUBJECT};
}

Version
bundled_demos() {
    return {.package = DEMOS, .commit = LOUPE_AUTANA_COMMIT};
}

std::string
renderer_name(const std::string& commit) {
    return std::string(RENDER_PREFIX) + commit + utf8(fs::path(RENDER_FILE).extension());
}

void
retire_renderers(const fs::path& exe, const std::string& commit) {
    const auto folder = (exe.parent_path() / INSTALLED).lexically_normal();
    const auto current = renderer_name(commit);
    std::error_code error;
    if (exe.empty() || !fs::is_regular_file(folder / current, error)) {
        return;
    }
    // Removal can fail while an older window has the library open. Retry on
    // the next start. Leave files whose names are not ours alone.
    for (fs::directory_iterator it(folder, error); !error && it != fs::directory_iterator{}; it.increment(error)) {
        const auto& file = it->path();
        const auto name = utf8(file.filename());
        if (name == current || !it->is_regular_file(error)) {
            continue;
        }
        const auto stem = utf8(file.stem());
        if (name == RENDER_FILE || name == std::string(RENDER_FILE) + ".old"
            || (file.extension() == fs::path(RENDER_FILE).extension() && stem.starts_with(RENDER_PREFIX)
                && stem.size() > RENDER_PREFIX.size()
                && stem.find_first_not_of("0123456789abcdef", RENDER_PREFIX.size()) == std::string::npos)) {
            fs::remove(file, error);
        }
    }
}

fs::path
cache_root() {
    if (BUILD_CACHE[0] != '\0') {
        return BUILD_CACHE;
    }
    fs::path base;
#if defined(_WIN32)
    if (const wchar_t* local = _wgetenv(L"LOCALAPPDATA"); local != nullptr && *local != L'\0') {
        base = fs::path(local) / "Loupe";
    }
#else
    if (const char* data = std::getenv("XDG_DATA_HOME"); data != nullptr && *data == '/') {
        base = fs::path(data) / "loupe";
    } else if (const char* home = std::getenv("HOME"); home != nullptr && *home == '/') {
        base = fs::path(home) / ".local" / "share" / "loupe";
    }
#endif
    std::error_code error;
    if (base.empty()) {
        base = fs::temp_directory_path(error) / "loupe";
    }
    return base / "packages";
}

fs::path
cached(const Version& version) {
    return cache_root() / (version.package + "@" + version.commit);
}

fs::path
bundled_folder() {
    return cached(bundled());
}

bool
is_bundled(const fs::path& folder) {
    // Asked on every tick of paths that may be on a dead network: `folder` itself is not looked up.
    static const std::string REAL = folder_tag(real_path(bundled_folder()));
    const std::string tag = folder_tag(folder);
    return tag == folder_tag(bundled_folder()) || tag == REAL;
}

fs::path
archive(const Version& version) {
    const std::string name = version.package + "-" + version.commit + ARCHIVE_SUFFIX;
    std::error_code error;
    const fs::path exe = exe_path();
    for (const fs::path& folder : {exe.empty() ? fs::path() : exe.parent_path() / INSTALLED, fs::path(BUILT)}) {
        if (!folder.empty() && fs::is_regular_file(folder / name, error)) {
            return folder / name;
        }
    }
    return {};
}

bool
ensure_cached(const Version& version, std::string* why, const std::stop_token& stop) {
    const fs::path from = archive(version);
    if (from.empty()) {
        *why = "this Loupe carries no " + version.package + " " + version.commit + " (" + version.package + "-"
               + version.commit + ARCHIVE_SUFFIX + " beside it): reinstall it";
        return false;
    }
    return ensure_unpacked(from, cached(version), why, stop);
}

bool
ensure_unpacked(const fs::path& archive, const fs::path& folder, std::string* why, const std::stop_token& stop) {
    const std::string sha = update::sha256_file(archive);
    if (sha.empty()) {
        *why = "cannot read " + utf8(archive);
        return false;
    }
    if (holds(folder, sha)) {
        return true;
    }
    // Unpacked and marked done beside the folder, then renamed into place, so
    // a folder in place is whole: another unpacking of the same archive, by
    // another Loupe or another job, finds it done and keeps it.
    const fs::path partial = folder.parent_path() / partial_name(folder);
    std::error_code error;
    std::string unpacked_why;
    if (!unpack(archive, partial, sha, &unpacked_why, stop)) {
        *why = unpacked_why;
        fs::remove_all(partial, error);
        return false;
    }
    for (int attempt = 0; attempt < 2; ++attempt) {
        if (fs::rename(partial, folder, error); !error) {
            return true;
        }
        if (holds(folder, sha)) {
            fs::remove_all(partial, error);
            return true;
        }
        // Another archive's, or one from before done marks: replaced.
        fs::remove_all(folder, error);
    }
    *why = "cannot move " + utf8(partial) + " to " + utf8(folder) + ": " + error.message();
    fs::remove_all(partial, error);
    return false;
}

} // namespace loupe::packages
