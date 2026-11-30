#include "project/watcher.hpp"

#include <algorithm>
#include <cstddef>
#include <format>
#include <mutex>
#include <set>
#include <stop_token>
#include <string>
#include <thread>
#include <utility>

#include "log/log.hpp"
#include "paths.hpp"
#include "project/project.hpp"

#if defined(_WIN32)
#include <windows.h>
#elif defined(__linux__)
#include <poll.h>
#include <sys/eventfd.h>
#include <sys/inotify.h>
#include <unistd.h>

#include <array>
#include <cerrno>
#include <cstdint>
#include <cstring>
#include <map>
#include <system_error>
#else
#error "Loupe watches a project's roots on Windows and Linux only"
#endif

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// The paths heard since the last take, and when the latest came.
struct Changes {
    std::mutex lock;
    std::set<fs::path> paths;
    std::chrono::steady_clock::time_point latest;

    void
    note(const fs::path& path) {
        const std::scoped_lock hold(lock);
        paths.insert(path.lexically_normal());
        latest = std::chrono::steady_clock::now();
    }
};

} // namespace

#if defined(_WIN32)

namespace {

// Whether any part of `relative` is hidden (project.hpp): what is under it is never scanned.
bool
under_hidden(const fs::path& relative) {
    return std::ranges::any_of(relative, [](const fs::path& part) { return hidden(part); });
}

// ReadDirectoryChangesW's buffer: its records are DWORD-aligned.
constexpr DWORD BUFFER_BYTES = 64 * 1024;
constexpr DWORD NOTIFY = FILE_NOTIFY_CHANGE_FILE_NAME | FILE_NOTIFY_CHANGE_DIR_NAME | FILE_NOTIFY_CHANGE_LAST_WRITE
                         | FILE_NOTIFY_CHANGE_SIZE;

// One root's handle and its read in flight.
struct Root {
    fs::path path;
    HANDLE folder = INVALID_HANDLE_VALUE;
    HANDLE done = nullptr;
    OVERLAPPED overlapped{};
    // Whether a read is in flight: only one is cancelled and waited for.
    bool reading = false;
    std::vector<DWORD> buffer = std::vector<DWORD>(BUFFER_BYTES / sizeof(DWORD));

    Root() = default;
    Root(const Root&) = delete;
    Root& operator=(const Root&) = delete;
    Root(Root&&) = delete;
    Root& operator=(Root&&) = delete;

    ~Root() {
        if (reading) {
            CancelIoEx(folder, &overlapped);
            DWORD bytes = 0;
            GetOverlappedResult(folder, &overlapped, &bytes, TRUE);
        }
        if (folder != INVALID_HANDLE_VALUE) {
            CloseHandle(folder);
        }
        if (done != nullptr) {
            CloseHandle(done);
        }
    }

    // Asks for the next changes under the root, its subfolders too.
    bool
    read() {
        ResetEvent(done);
        overlapped = {};
        overlapped.hEvent = done;
        reading =
            ReadDirectoryChangesW(folder, buffer.data(), BUFFER_BYTES, TRUE, NOTIFY, nullptr, &overlapped, nullptr)
            != 0;
        return reading;
    }

    // The paths the finished read named, or the root itself when the system
    // dropped some; false when the root can no longer be read, as when deleted.
    bool
    heard(Changes& changes) {
        reading = false;
        DWORD bytes = 0;
        if (GetOverlappedResult(folder, &overlapped, &bytes, FALSE) == 0) {
            const DWORD error = GetLastError();
            changes.note(path);
            return error == ERROR_NOTIFY_ENUM_DIR;
        }
        if (bytes == 0) {
            changes.note(path);
            return true;
        }
        const auto* at = reinterpret_cast<const std::byte*>(buffer.data());
        for (;;) {
            const auto* info = reinterpret_cast<const FILE_NOTIFY_INFORMATION*>(at);
            const fs::path name(std::wstring(info->FileName, info->FileNameLength / sizeof(WCHAR)));
            if (!under_hidden(name)) {
                changes.note(path / name);
            }
            if (info->NextEntryOffset == 0) {
                break;
            }
            at += info->NextEntryOffset;
        }
        return true;
    }
};

} // namespace

struct Watcher::State {
    Changes changes;
    std::vector<std::unique_ptr<Root>> roots;
    HANDLE stop = CreateEventW(nullptr, TRUE, FALSE, nullptr);
    std::jthread thread;

    explicit State(const std::vector<fs::path>& paths) {
        for (const fs::path& path : paths) {
            if (roots.size() + 1 >= MAXIMUM_WAIT_OBJECTS) {
                log::warn(std::format("too many roots to watch; {} is not watched", utf8(path)));
                continue;
            }
            auto root = std::make_unique<Root>();
            root->path = path.lexically_normal();
            root->done = CreateEventW(nullptr, TRUE, FALSE, nullptr);
            root->folder =
                CreateFileW(path.c_str(), FILE_LIST_DIRECTORY, FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE,
                            nullptr, OPEN_EXISTING, FILE_FLAG_BACKUP_SEMANTICS | FILE_FLAG_OVERLAPPED, nullptr);
            if (root->folder == INVALID_HANDLE_VALUE || root->done == nullptr || !root->read()) {
                log::warn(std::format("cannot watch {} (error {})", utf8(path), GetLastError()));
                continue;
            }
            roots.push_back(std::move(root));
        }
        thread = std::jthread([this](const std::stop_token& token) { listen(token); });
    }

    State(const State&) = delete;
    State& operator=(const State&) = delete;
    State(State&&) = delete;
    State& operator=(State&&) = delete;

    ~State() {
        thread.request_stop();
        thread.join();
        roots.clear();
        CloseHandle(stop);
    }

    void
    listen(const std::stop_token& token) {
        const std::stop_callback wake(token, [this] { SetEvent(stop); });
        std::vector<HANDLE> waits = {stop};
        for (const std::unique_ptr<Root>& root : roots) {
            waits.push_back(root->done);
        }
        while (!token.stop_requested()) {
            const DWORD woke = WaitForMultipleObjects(static_cast<DWORD>(waits.size()), waits.data(), FALSE, INFINITE);
            if (woke <= WAIT_OBJECT_0 || woke >= WAIT_OBJECT_0 + waits.size()) {
                break;
            }
            Root& root = *roots[woke - WAIT_OBJECT_0 - 1];
            if (!root.heard(changes) || !root.read()) {
                const DWORD error = GetLastError();
                log::warn(std::format("stopped watching {} (error {})", utf8(root.path), error));
                // Its wait and its root go together, so each later wait still names its own root.
                waits.erase(waits.begin() + static_cast<std::ptrdiff_t>(woke - WAIT_OBJECT_0));
                roots.erase(roots.begin() + static_cast<std::ptrdiff_t>(woke - WAIT_OBJECT_0 - 1));
            }
        }
    }
};

#else

namespace {

constexpr uint32_t EVENTS = IN_CREATE | IN_DELETE | IN_MOVED_FROM | IN_MOVED_TO | IN_CLOSE_WRITE | IN_DELETE_SELF;
// Room for many events at a time: each is a header and a name.
constexpr size_t BUFFER_BYTES = size_t{64} * 1024;

} // namespace

struct Watcher::State {
    Changes changes;
    std::vector<fs::path> roots;
    int inotify = inotify_init1(IN_NONBLOCK | IN_CLOEXEC);
    int stop = eventfd(0, EFD_NONBLOCK | EFD_CLOEXEC);
    // Each watched folder by its watch: inotify watches a folder, not its subfolders.
    std::map<int, fs::path> folders;
    std::jthread thread;

    explicit State(const std::vector<fs::path>& paths) {
        if (inotify < 0 || stop < 0) {
            log::warn(std::format("cannot watch the roots: {}", std::generic_category().message(errno)));
            return;
        }
        for (const fs::path& path : paths) {
            roots.push_back(path.lexically_normal());
            watch_tree(roots.back(), false);
        }
        thread = std::jthread([this](const std::stop_token& token) { listen(token); });
    }

    State(const State&) = delete;
    State& operator=(const State&) = delete;
    State(State&&) = delete;
    State& operator=(State&&) = delete;

    ~State() {
        if (thread.joinable()) {
            thread.request_stop();
            thread.join();
        }
        for (const int fd : {inotify, stop}) {
            if (fd >= 0) {
                close(fd);
            }
        }
    }

    // Watches `folder` and every folder under it; with `fresh`, a folder made
    // after the watch began, whose files may have come before its watch, notes them too.
    void
    watch_tree(const fs::path& folder, bool fresh) {
        watch(folder);
        std::error_code error;
        for (fs::recursive_directory_iterator it(folder, fs::directory_options::skip_permission_denied, error), end;
             !error && it != end; it.increment(error)) {
            if (hidden(it->path())) {
                it.disable_recursion_pending();
                continue;
            }
            if (it->is_directory(error)) {
                watch(it->path());
            }
            if (fresh) {
                changes.note(it->path());
            }
        }
    }

    void
    watch(const fs::path& folder) {
        const int added = inotify_add_watch(inotify, folder.c_str(), EVENTS | IN_ONLYDIR);
        if (added < 0) {
            log::warn(std::format("cannot watch {}: {}", utf8(folder), std::generic_category().message(errno)));
            return;
        }
        folders[added] = folder;
    }

    // The events in `bytes` of the buffer read.
    void
    heard(const std::byte* buffer, size_t bytes) {
        for (size_t at = 0; at < bytes;) {
            inotify_event event{};
            std::memcpy(&event, buffer + at, sizeof(event));
            heard_one(event, reinterpret_cast<const char*>(buffer + at + sizeof(event)));
            at += sizeof(event) + event.len;
        }
    }

    // One event, `name` its file's name under the watched folder.
    void
    heard_one(const inotify_event& event, const char* name) {
        if ((event.mask & IN_Q_OVERFLOW) != 0) {
            for (const fs::path& root : roots) {
                changes.note(root);
            }
            return;
        }
        const auto folder = folders.find(event.wd);
        if (folder == folders.end()) {
            return;
        }
        if ((event.mask & IN_IGNORED) != 0) {
            folders.erase(folder);
            return;
        }
        const fs::path path = event.len > 0 ? folder->second / from_utf8(name) : folder->second;
        if (hidden(path)) {
            return;
        }
        changes.note(path);
        if ((event.mask & IN_ISDIR) != 0 && (event.mask & (IN_CREATE | IN_MOVED_TO)) != 0) {
            watch_tree(path, true);
        }
    }

    void
    listen(const std::stop_token& token) {
        const std::stop_callback wake(token, [this] {
            const uint64_t one = 1;
            (void)!write(stop, &one, sizeof(one));
        });
        alignas(inotify_event) std::array<std::byte, BUFFER_BYTES> buffer{};
        std::array<pollfd, 2> waits = {pollfd{.fd = inotify, .events = POLLIN, .revents = 0},
                                       pollfd{.fd = stop, .events = POLLIN, .revents = 0}};
        while (!token.stop_requested()) {
            if (poll(waits.data(), waits.size(), -1) < 0) {
                if (errno == EINTR) {
                    continue;
                }
                break;
            }
            if ((waits[1].revents & POLLIN) != 0) {
                break;
            }
            for (ssize_t got = 0; (got = read(inotify, buffer.data(), buffer.size())) > 0;) {
                heard(buffer.data(), static_cast<size_t>(got));
            }
        }
    }
};

#endif

Watcher::Watcher(const std::vector<fs::path>& roots) : state_(std::make_unique<State>(roots)) {}

Watcher::~Watcher() = default;

std::vector<fs::path>
Watcher::take(std::chrono::milliseconds quiet) {
    Changes& changes = state_->changes;
    const std::scoped_lock hold(changes.lock);
    if (changes.paths.empty() || std::chrono::steady_clock::now() - changes.latest < quiet) {
        return {};
    }
    std::vector<fs::path> taken(changes.paths.begin(), changes.paths.end());
    changes.paths.clear();
    return taken;
}

} // namespace loupe::project
