// A watch on a project's roots: a thread of its own hears the system's file
// events (ReadDirectoryChangesW on Windows, inotify on Linux) under every root,
// subfolders too, and keeps the paths they name until the window takes them.
#pragma once

#include <chrono>
#include <filesystem>
#include <memory>
#include <vector>

namespace loupe::project {

// How long the roots stay quiet before a burst of changes is handed over as one.
inline constexpr std::chrono::milliseconds QUIET{100};

// Watches the roots it is made with until it goes, which stops and joins its
// thread; a root that cannot be watched is left out and said in the log.
//
// take() gives the paths that appeared, changed, moved (both names) or went
// since the last take, each once, once no change has come for `quiet`; none
// before then. A root's own path stands for "anything under it" when the
// system dropped events.
class Watcher {
  public:
    explicit Watcher(const std::vector<std::filesystem::path>& roots);
    Watcher(const Watcher&) = delete;
    Watcher& operator=(const Watcher&) = delete;
    Watcher(Watcher&&) = delete;
    Watcher& operator=(Watcher&&) = delete;
    ~Watcher();

    std::vector<std::filesystem::path> take(std::chrono::milliseconds quiet = QUIET);

    struct State;

  private:
    std::unique_ptr<State> state_;
};

} // namespace loupe::project
