// Other processes: a tool run_logged() starts gets its arguments intact, and
// its output lands in the log (this test copies itself into a folder named
// outside any one Windows code page, runs the copy with an argument holding a
// space and a quote, and the copy writes it with C's fopen, as autana opens
// its packs, beside itself, then says so on stdout); a run is given variables
// over Loupe's own, none of which names a git repository; one that is to end
// with Loupe does; a stop request ends a tool still running; and start_unwaited() passes a plain switch as it is,
// unquoted, as NSIS's /S must arrive.
#include <array>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <memory>
#include <sstream>
#include <stop_token>
#include <string>
#include <string_view>
#include <thread>

#if defined(_WIN32)
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#else
#include <unistd.h>
#endif

#include "checks.hpp"
#include "paths.hpp"
#include "process.hpp"

namespace fs = std::filesystem;
using std::chrono::steady_clock;

namespace {

constexpr const char TEST[] = "process_test";
constexpr const char CHILD[] = "--child";
constexpr const char SLEEP[] = "--sleep";
constexpr const char LINE[] = "--line";
constexpr const char VARIABLES[] = "--variables";
constexpr const char ARGUMENT[] = "a \"quoted\" word";
constexpr const char SAID[] = "the child wrote its argument";
// "é 漢", spelled in UTF-8 bytes: no one Windows code page holds both.
constexpr const char FOLDER[] = "\xC3\xA9 \xE6\xBC\xA2";
// How long the sleeping child would run, how soon it is asked to stop, and
// how long the test waits for anything.
constexpr auto CHILD_SLEEP = std::chrono::seconds(60);
constexpr auto STOP_AFTER = std::chrono::milliseconds(200);
constexpr auto PATIENCE = std::chrono::seconds(10);
constexpr auto POLL = std::chrono::milliseconds(50);

// The child: writes `text` to `out` with C's narrow file calls, and says so.
int
child(const std::string& out, const std::string& text) {
    const std::unique_ptr<std::FILE, int (*)(std::FILE*)> file(std::fopen(out.c_str(), "wb"), &std::fclose);
    if (file == nullptr || std::fputs(text.c_str(), file.get()) < 0) {
        return 1;
    }
    std::puts(SAID);
    return 0;
}

// The child: writes the command line it was started with to `out`, as the
// system handed it over: raw on Windows, its arguments by spaces elsewhere.
int
line_child(int argc, char** argv, const fs::path& out) {
#if defined(_WIN32)
    (void)argc;
    (void)argv;
    const std::string line = loupe::utf8(fs::path(GetCommandLineW()));
#else
    std::string line;
    for (int i = 0; i < argc; i++) {
        line += (i == 0 ? "" : " ") + std::string(argv[i]);
    }
#endif
    const fs::path temp = fs::path(out) += ".tmp";
    std::ofstream(temp, std::ios::binary) << line;
    std::error_code error;
    fs::rename(temp, out, error);
    return error ? 1 : 0;
}

std::string
read_all(const fs::path& file) {
    const std::ifstream in(file, std::ios::binary);
    std::ostringstream text;
    text << in.rdbuf();
    return text.str();
}

// This test's copy in `folder`, which main() makes.
fs::path
copy_in(const fs::path& folder) {
    return folder / loupe::exe_path().filename();
}

constexpr loupe::test::Checks check{TEST};

bool
check_logged(const fs::path& folder) {
    const fs::path copy = copy_in(folder);
    const fs::path out = folder / "out.txt";
    const fs::path log = folder / "child.log";
    const bool ran = loupe::run_logged({loupe::utf8(copy), CHILD, loupe::utf8(out), ARGUMENT}, log);
    bool ok = check(ran && read_all(out) == ARGUMENT, "the child wrote its argument");
    ok &= check(read_all(log).starts_with(SAID), "its output is in the log");
    return ok;
}

// The child: says each of the variables check_environment() sets, or that it has none.
int
variables_child() {
    for (const char* name :
         {"LOUPE_TEST_SET", "LOUPE_TEST_EMPTY", "LOUPE_TEST_HAD", "LOUPE_TEST_KEPT", "GIT_DIR", "GIT_INDEX_FILE"}) {
        const char* value = std::getenv(name); // NOLINT(concurrency-mt-unsafe): a test's one thread
        std::printf("%s=%s\n", name, value == nullptr ? "(none)" : value);
    }
    return 0;
}

// What a run is given over this process's environment, in which `name` is `value`.
void
set_variable(const char* name, const char* value) { // NOLINT(bugprone-easily-swappable-parameters): as setenv()
#if defined(_WIN32)
    SetEnvironmentVariableA(name, value);
#else
    setenv(name, value, 1); // NOLINT(concurrency-mt-unsafe): a test's one thread
#endif
}

bool
check_environment(const fs::path& folder) {
    const fs::path log = folder / "variables.log";
    set_variable("LOUPE_TEST_HAD", "before");
    set_variable("LOUPE_TEST_KEPT", "kept");
    set_variable("GIT_DIR", "another");
    set_variable("GIT_INDEX_FILE", "another/index");
    const loupe::Environment given = {
        {"LOUPE_TEST_SET", FOLDER}, {"LOUPE_TEST_EMPTY", ""}, {"LOUPE_TEST_HAD", "after"}};
    const bool ran = loupe::run_logged({loupe::utf8(copy_in(folder)), VARIABLES}, log, {}, nullptr, {}, given);
    std::string said = read_all(log);
    std::erase(said, '\r');
    bool ok = check(ran
                        && said
                               == std::string("LOUPE_TEST_SET=") + FOLDER
                                      + "\nLOUPE_TEST_EMPTY=\nLOUPE_TEST_HAD=after\nLOUPE_TEST_KEPT=kept\n"
                                        "GIT_DIR=(none)\nGIT_INDEX_FILE=(none)\n",
                    "a run's variables go over ours, an empty one too, and no repository is named by one: " + said);
    const char* had = std::getenv("LOUPE_TEST_HAD"); // NOLINT(concurrency-mt-unsafe): a test's one thread
#if defined(_WIN32)
    std::array<char, 16> now = {};
    GetEnvironmentVariableA("LOUPE_TEST_HAD", now.data(), static_cast<DWORD>(now.size()));
    had = now.data();
#endif
    ok &= check(had != nullptr && std::string(had) == "before", "and ours stay as they were");
    return ok;
}

bool
check_stopped(const fs::path& folder) {
    const fs::path copy = copy_in(folder);
    std::stop_source stop;
    const steady_clock::time_point start = steady_clock::now();
    const std::jthread asker([&stop] {
        std::this_thread::sleep_for(STOP_AFTER);
        stop.request_stop();
    });
    const bool ran = loupe::run_logged({loupe::utf8(copy), SLEEP}, folder / "sleep.log", stop.get_token());
    return check(!ran && steady_clock::now() - start < PATIENCE, "a stop request ends a child still running");
}

#if defined(_WIN32)
constexpr std::string_view KEEPER = "--keeper", KEPT = "--kept";

// The child: runs kept_child() with `lifetime`, and ends at once, as a crash does, when that has started.
int
keeper_child(const fs::path& pid, loupe::Lifetime lifetime) {
    std::thread([&] {
        (void)loupe::run_logged({loupe::utf8(loupe::exe_path()), std::string(KEPT), loupe::utf8(pid), "-"},
                                fs::path(pid) += ".log", {}, nullptr, {}, {}, lifetime);
    }).detach();
    while (!fs::exists(pid)) {
        std::this_thread::sleep_for(POLL);
    }
    std::_Exit(0);
}

// The child of the child: says its number in `pid`, and stays.
int
kept_child(const fs::path& pid) {
    const fs::path temp = fs::path(pid) += ".tmp";
    std::ofstream(temp) << loupe::own_process();
    fs::rename(temp, pid);
    std::this_thread::sleep_for(PATIENCE);
    return 0;
}

int
keeper_or_kept(const std::string& which, const fs::path& pid, const std::string& lifetime) {
    return which == KEPT ? kept_child(pid)
                         : keeper_child(pid, lifetime == "with" ? loupe::Lifetime::WithLoupe : loupe::Lifetime::Own);
}

bool
check_ends_with_loupe(const fs::path& folder) {
    bool ok = true;
    for (const bool with : {true, false}) {
        const fs::path pid = folder / (with ? "with.txt" : "own.txt");
        ok &= check(loupe::run_logged(
                        {loupe::utf8(copy_in(folder)), std::string(KEEPER), loupe::utf8(pid), with ? "with" : "own"},
                        folder / "keeper.log"),
                    "one that runs another ended");
        const int64_t kept = std::atoll(read_all(pid).c_str());
        const steady_clock::time_point deadline = steady_clock::now() + std::chrono::seconds(2);
        while (loupe::process_runs(kept) && steady_clock::now() < deadline) {
            std::this_thread::sleep_for(POLL);
        }
        ok &= check(kept != 0 && loupe::process_runs(kept) != with,
                    with ? "and what was to end with it did" : "and what has its own end goes on");
    }
    return ok;
}
#endif

#if defined(_WIN32)
// What a run starts by name alone is not looked for in the current folder.
bool
check_planted(const fs::path& folder) {
    const fs::path here = folder / "planted";
    fs::create_directories(here);
    std::ofstream(here / "loupe_planted.bat") << "@echo ran> ran\r\n";
    set_variable("NoDefaultCurrentDirectoryInExePath", nullptr); // which a shell may have set
    const fs::path was = fs::current_path();
    fs::current_path(here);
    const std::string shell = loupe::utf8(loupe::system_program("cmd"));
    (void)loupe::run_logged({shell, "/c", "loupe_planted"}, folder / "planted.log");
    fs::current_path(was);
    return check(!shell.empty() && !fs::exists(here / "ran"), "no program of the current folder is run by its name");
}
#endif

bool
check_unwaited(const fs::path& folder) {
    const fs::path copy = copy_in(folder);
    const fs::path out = folder / "line.txt";
    bool ok = check(loupe::start_unwaited(copy, {LINE, loupe::utf8(out), "/S"}), "start_unwaited starts the child");
    const steady_clock::time_point deadline = steady_clock::now() + PATIENCE;
    while (!fs::exists(out) && steady_clock::now() < deadline) {
        std::this_thread::sleep_for(POLL);
    }
    const std::string line = read_all(out);
    ok &= check(line.ends_with(" /S"), "a plain switch arrives unquoted: " + line);
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
#if !defined(_WIN32)
    if (argc == 2 && std::string(argv[1]) == "--session") {
        std::printf("%d %d\n", getpgrp() == getpgid(getppid()), getsid(0) == getpid());
        return 0;
    }
#endif
    if (argc == 4 && std::string(argv[1]) == CHILD) {
        return child(argv[2], argv[3]);
    }
    if (argc == 2 && std::string(argv[1]) == VARIABLES) {
        return variables_child();
    }
    if (argc == 2 && std::string(argv[1]) == SLEEP) {
        std::this_thread::sleep_for(CHILD_SLEEP);
        return 0;
    }
#if defined(_WIN32)
    if (argc == 4 && (std::string(argv[1]) == KEEPER || std::string(argv[1]) == KEPT)) {
        return keeper_or_kept(argv[1], loupe::from_utf8(argv[2]), argv[3]);
    }
#endif
    if (argc >= 3 && std::string(argv[1]) == LINE) {
        return line_child(argc, argv, loupe::from_utf8(argv[2]));
    }
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT_DIR\n", TEST);
        return 2;
    }
    const fs::path folder = fs::absolute(argv[1]) / loupe::from_utf8(FOLDER);
    fs::remove_all(folder);
    fs::create_directories(folder);
    fs::copy_file(loupe::exe_path(), copy_in(folder));
    bool ok = check_logged(folder);
#if !defined(_WIN32)
    const auto session = folder / "session.log";
    const std::vector<std::string> probe{loupe::utf8(copy_in(folder)), "--session"};
    ok &= check(loupe::run_logged(probe, session) && read_all(session) == "1 0\n",
                "ordinary commands keep the terminal's process group");
    ok &= check(loupe::run_logged(probe, session, std::stop_source().get_token()) && read_all(session) == "0 1\n",
                "a cancellable command leads a separate session");
#endif
    ok &= check_environment(folder);
    ok &= check_stopped(folder);
    ok &= check_unwaited(folder);
#if defined(_WIN32)
    ok &= check_ends_with_loupe(folder);
    ok &= check_planted(folder);
#endif
    return ok ? 0 : 1;
}
