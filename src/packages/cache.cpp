// The package cache: the autana archive Loupe carries, unpacked once per
// version into a per-user folder, marked done before it is renamed into place,
// by one Loupe at a time (packages/packages.hpp).
#include <chrono>
#include <cstdint>
#include <cstdlib>
#include <filesystem>
#include <functional>
#include <random>
#include <string>
#include <system_error>
#include <thread>
#include <vector>

#if defined(_WIN32)
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#else
#include <cerrno>
#include <fcntl.h>
#include <sys/file.h>
#include <sys/stat.h>
#include <unistd.h>
#endif

#include "commits.inc"
#include "engine/renderer.hpp"
#include "failure.hpp"
#include "log/log.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr const char AUTANA[] = "autana";
constexpr const char DEMOS[] = "autana-demos";
constexpr const char PYTHON[] = "python";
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

// The file beside a folder that the one unpacking into it holds.
constexpr const char LOCK[] = ".lock";
// Between two tries at it, and how many of them may fail for another reason
// than its being held: on Windows its name lingers for a moment once let go.
constexpr std::chrono::milliseconds RETRY{50};
constexpr int TRIES = 40;

// Held by one unpacking into `folder` at a time, of any Loupe's: waits for
// another to end, or a request on `stop`. The system lets go of it when its
// holder ends, however it ends.
class UnpackLock {
  public:
    UnpackLock(const fs::path& folder, const std::stop_token& stop) : file_(folder) {
        file_ += LOCK;
        for (int refused = 0; refused < TRIES; std::this_thread::sleep_for(RETRY)) {
            if (stop.stop_requested()) {
                error_.clear();
                return;
            }
            const Try result = take();
            if (result == Try::Held) {
                held_ = true;
                return;
            }
            refused += result == Try::Refused ? 1 : 0;
        }
    }

    ~UnpackLock() {
        if (held_) {
            release();
        }
    }

    UnpackLock(const UnpackLock&) = delete;
    UnpackLock& operator=(const UnpackLock&) = delete;
    UnpackLock(UnpackLock&&) = delete;
    UnpackLock& operator=(UnpackLock&&) = delete;

    [[nodiscard]] bool
    held() const {
        return held_;
    }

    // Why it is not held; none when a request on `stop` ended the wait.
    [[nodiscard]] const std::error_code&
    error() const {
        return error_;
    }

  private:
    enum class Try : std::uint8_t { Held, Taken, Refused };
#if defined(_WIN32)
    // Open to no other handle, and gone when this one closes.
    Try
    take() {
        handle_ =
            CreateFileW(file_.c_str(), GENERIC_WRITE, 0, nullptr, OPEN_ALWAYS, FILE_FLAG_DELETE_ON_CLOSE, nullptr);
        if (handle_ != INVALID_HANDLE_VALUE) {
            return Try::Held;
        }
        const DWORD error = GetLastError();
        if (error == ERROR_SHARING_VIOLATION) {
            return Try::Taken;
        }
        error_.assign(static_cast<int>(error), std::system_category());
        return Try::Refused;
    }

    void
    release() const {
        CloseHandle(handle_);
    }

    HANDLE handle_ = INVALID_HANDLE_VALUE;
#else
    Try
    take() {
        descriptor_ = open(file_.c_str(), O_RDWR | O_CREAT | O_CLOEXEC, 0644);
        if (descriptor_ < 0) {
            error_.assign(errno, std::generic_category());
            return Try::Refused;
        }
        if (flock(descriptor_, LOCK_EX | LOCK_NB) != 0) {
            const int error = errno;
            close(descriptor_);
            if (error == EWOULDBLOCK || error == EINTR) {
                return Try::Taken;
            }
            error_.assign(error, std::generic_category()); // a file system with no locks
            return Try::Refused;
        }
        // Its last holder removed the name: one locked after that is another file than the name's.
        struct stat locked = {};
        struct stat named = {};
        if (fstat(descriptor_, &locked) == 0 && stat(file_.c_str(), &named) == 0 && locked.st_ino == named.st_ino) {
            return Try::Held;
        }
        close(descriptor_);
        return Try::Taken;
    }

    void
    release() const {
        unlink(file_.c_str());
        close(descriptor_);
    }

    int descriptor_ = -1;
#endif
    fs::path file_;
    std::error_code error_;
    bool held_ = false;
};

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

// An archive to unpack: its file, its SHA-256, and what looks its files over, when something does.
struct Unpacking {
    fs::path archive;
    std::string sha;
    std::function<bool(const fs::path& unpacked, std::string* why)> check = {};
};

// `from`'s archive unpacked into the new folder `into` by the system's tar, its
// log beside it, checked, then marked done.
bool
unpack(const Unpacking& from, const fs::path& into, std::string* why, const std::stop_token& stop) {
    std::error_code error;
    if (fs::create_directories(into, error), error) {
        *why = failure(NOT_UNPACKED, error, into);
        return false;
    }
    const fs::path log = into.parent_path() / (utf8(into.filename()) + ".log");
    bool ok = untar(from.archive, into, log, stop);
    if (!ok) {
        *why = failure(NOT_UNPACKED, logged_reason(log, "tar could not read it"), from.archive) + '\n' + read_text(log);
    } else if (from.check && !from.check(into, why)) {
        ok = false;
    } else if (!write_lines(into / DONE, {from.sha}, &error)) {
        *why = failure(NOT_UNPACKED, error, into);
        ok = false;
    }
    fs::remove(log, error);
    return ok;
}

// `partial` renamed `folder`. What was there goes aside whole first, and
// comes back when the rename fails: one in use is never half removed, nor lost.
bool
put_in_place(const fs::path& partial, const fs::path& folder, std::string* why) {
    std::error_code error;
    const fs::path old = folder.parent_path() / partial_name(folder);
    const bool replaces = fs::exists(folder, error);
    if (replaces && !rename_retried(folder, old, error)) {
        *why = failure(NOT_UNPACKED, "a program has the last one open", folder) + ": " + error.message();
        return false;
    }
    if (!rename_retried(partial, folder, error)) {
        *why = failure(NOT_UNPACKED, error, folder);
        if (replaces) {
            rename_retried(old, folder, error);
        }
        return false;
    }
    if (replaces && (fs::remove_all(old, error), error)) {
        log::warn("cannot remove " + utf8(old) + ", which no Loupe uses: " + error.message());
    }
    return true;
}

// `from` unpacked beside `folder`, marked done last and renamed into place, so
// a folder in place is whole; nothing left beside it when that fails.
bool
place(const Unpacking& from, const fs::path& folder, std::string* why, const std::stop_token& stop) {
    const fs::path partial = folder.parent_path() / partial_name(folder);
    if (unpack(from, partial, why, stop) && put_in_place(partial, folder, why)) {
        return true;
    }
    std::error_code error;
    fs::remove_all(partial, error);
    return false;
}

// Runs `work` as the one, of any Loupe's, that fills `folder`; false, with
// `why` set, when it may not write there or `stop` ended the wait.
bool
alone(const fs::path& folder, const std::function<bool()>& work, std::string* why, const std::stop_token& stop) {
    std::error_code error;
    if (fs::create_directories(folder.parent_path(), error), error) {
        *why = failure(NOT_UNPACKED, error, folder);
        return false;
    }
    const UnpackLock lock(folder, stop);
    if (!lock.held()) {
        *why = lock.error() ? failure(NOT_UNPACKED, lock.error(), folder) : "stopped";
        return false;
    }
    return work();
}

// Removes what a Loupe that ended part way left beside `folder`, whose lock is held.
void
sweep(const fs::path& folder) {
    const std::string partial = utf8(folder.filename()) + PARTIAL;
    std::vector<fs::path> left;
    std::error_code error;
    for (fs::directory_iterator it(folder.parent_path(), error), end; !error && it != end; it.increment(error)) {
        if (utf8(it->path().filename()).starts_with(partial)) {
            left.push_back(it->path());
        }
    }
    for (const fs::path& each : left) {
        fs::remove_all(each, error);
    }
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

Version
carried_python() {
    return {.package = PYTHON, .commit = LOUPE_CARRIED_PYTHON_ID};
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
        *why = "This Loupe carries no " + version.package + ": reinstall it\nIts packages folder has no "
               + version.package + "-" + version.commit + ARCHIVE_SUFFIX;
        return false;
    }
    return ensure_unpacked(from, cached(version), why, stop);
}

bool
ensure_unpacked(const fs::path& archive, const fs::path& folder, std::string* why, const std::stop_token& stop) {
    const std::string sha = update::sha256_file(archive);
    if (sha.empty()) {
        *why = failure(NOT_UNPACKED, "it does not read", archive);
        return false;
    }
    // Asked again once alone: another Loupe, or another job of this one, may have unpacked it meanwhile.
    return holds(folder, sha)
           || alone(
               folder, [&] { return holds(folder, sha) || place({.archive = archive, .sha = sha}, folder, why, stop); },
               why, stop);
}

bool
is_done(const fs::path& folder) {
    return !read_lines(folder / DONE).empty();
}

bool
ensure_got(const Away& away, const fs::path& folder, std::string* why, const std::stop_token& stop) {
    const auto fill = [&] {
        if (is_done(folder)) {
            return true;
        }
        sweep(folder);
        const fs::path archive = folder.parent_path() / (partial_name(folder) + ARCHIVE_SUFFIX);
        const bool placed =
            away.get(archive, why)
            && place({.archive = archive, .sha = update::sha256_file(archive), .check = away.check}, folder, why, stop);
        std::error_code error;
        fs::remove(archive, error);
        return placed;
    };
    return is_done(folder) || alone(folder, fill, why, stop);
}

} // namespace loupe::packages
