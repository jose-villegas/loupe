// The watch on a project's roots: a file added, renamed and deleted under a
// root, in a subfolder, in a folder made after the watch began, and under a
// second root, each reaches take(); a hidden folder's files do not; a burst
// comes once the roots are quiet; a root deleted leaves the others watched.
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <string>
#include <thread>
#include <vector>

#include "checks.hpp"
#include "project/watcher.hpp"

namespace fs = std::filesystem;
using namespace std::chrono_literals;

namespace {

constexpr const char TEST[] = "watcher_test";
constexpr loupe::test::Checks check{TEST};
// How long a change may take to be heard: the system's, not Loupe's, so generous.
constexpr auto HEARD_WITHIN = 10s;
constexpr auto POLL = 10ms;

// Whether every one of `paths` reaches `watcher.take()` within HEARD_WITHIN;
// every path taken meanwhile into `taken` when given.
bool
heard(loupe::project::Watcher& watcher, const std::vector<fs::path>& paths, std::vector<fs::path>* taken = nullptr) {
    std::vector<fs::path> own;
    std::vector<fs::path>& seen = taken != nullptr ? *taken : own;
    const auto until = std::chrono::steady_clock::now() + HEARD_WITHIN;
    const auto all_seen = [&] {
        for (const fs::path& path : paths) {
            bool found = false;
            for (const fs::path& got : seen) {
                found |= got.lexically_normal() == path.lexically_normal();
            }
            if (!found) {
                return false;
            }
        }
        return true;
    };
    while (!all_seen() && std::chrono::steady_clock::now() < until) {
        for (fs::path& path : watcher.take(0ms)) {
            seen.push_back(std::move(path));
        }
        std::this_thread::sleep_for(POLL);
    }
    return all_seen();
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT_DIR\n", TEST);
        return 2;
    }
    const fs::path out = fs::absolute(argv[1]).lexically_normal();
    fs::remove_all(out);
    const fs::path root = out / "root";
    const fs::path doomed = out / "doomed";
    const fs::path second = out / "second";
    fs::create_directories(root / "sub");
    fs::create_directories(root / ".git");
    fs::create_directories(doomed);
    fs::create_directories(second);
    loupe::project::Watcher watcher({root, doomed, second});

    bool ok = true;
    const fs::path added = root / "sub" / "added.scene.toml";
    loupe::test::write_file(added, "");
    ok &= check(heard(watcher, {added}), "a file added in a subfolder");
    const fs::path renamed = root / "sub" / "renamed.scene.toml";
    fs::rename(added, renamed);
    ok &= check(heard(watcher, {added, renamed}), "a rename, both names");
    fs::remove(renamed);
    ok &= check(heard(watcher, {renamed}), "a file deleted");
    fs::create_directories(root / "made");
    // Give a new folder's own watch time to start, where the system watches folder by folder.
    std::this_thread::sleep_for(100ms);
    const fs::path inside = root / "made" / "inside.apak";
    loupe::test::write_file(inside, "");
    ok &= check(heard(watcher, {inside}), "a file in a folder made after the watch began");
    const fs::path other = second / "other.png";
    loupe::test::write_file(other, "");
    ok &= check(heard(watcher, {other}), "a file under the second root");
    loupe::test::write_file(root / ".git" / "index", "");
    const fs::path after_hidden = root / "after_hidden.txt";
    loupe::test::write_file(after_hidden, "");
    std::vector<fs::path> taken;
    ok &= check(heard(watcher, {after_hidden}, &taken)
                    && std::ranges::none_of(taken,
                                            [&root](const fs::path& path) {
                                                return path.lexically_normal()
                                                       == (root / ".git" / "index").lexically_normal();
                                            }),
                "a hidden folder's files are not heard");

    // A burst is held until the roots have been quiet for the time asked.
    loupe::test::write_file(root / "burst.txt", "");
    std::this_thread::sleep_for(200ms);
    ok &= check(watcher.take(1h).empty(), "nothing before the roots are quiet");
    ok &= check(heard(watcher, {root / "burst.txt"}), "the burst after");

    // A root between two others goes; the last one is still heard.
    fs::remove_all(doomed);
    std::this_thread::sleep_for(200ms);
    (void)watcher.take(0ms);
    const fs::path last = second / "last.scene.toml";
    loupe::test::write_file(last, "");
    ok &= check(heard(watcher, {last}), "a root deleted leaves the next one watched");
    return ok ? 0 : 1;
}
