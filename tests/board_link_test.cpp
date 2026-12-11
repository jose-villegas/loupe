// A board link against a fake `autana record`: every stream byte arrives
// through take(), stderr goes to the log, console lines reach the child's stdin, and
// stop() ends it; a child that never ends is let go within its bound, and a
// link that cannot start says so at once. A board's serial names its log. The
// child gets no console window of its own, and its exit code comes back. A
// child that failed has its after-failure command run once it is dropped, and
// one that ended well does not.
// parse_boards reads `autana devices --json`'s shape, naming who holds a board
// a command holds; a listing is one autana call, and the last one kept reads back.
#include <algorithm>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <optional>
#include <string>
#include <system_error>
#include <thread>
#include <vector>

#if defined(_WIN32)
#include <windows.h>
#endif

#include "board/boards.hpp"
#include "paths.hpp"
#include "tools.hpp"
#include "window/board_link.hpp"

namespace fs = std::filesystem;

namespace {

constexpr const char TEST[] = "board_link_test";
// Several of the fake's pieces, and not a whole number of them.
constexpr size_t PAYLOAD_BYTES = 300 * 1024 + 17;
// How long the fake may take to end once stdin is closed.
constexpr auto END_WITHIN = std::chrono::seconds(20);
constexpr auto POLL = std::chrono::milliseconds(10);
// The bound a hung child is given, and how long letting it go may take in all.
constexpr auto HUNG_BOUND = std::chrono::milliseconds(500);
constexpr auto HUNG_LET_GO = std::chrono::seconds(10);
// A stream far longer than a pipe holds, and the pace the link must take it
// at: twice a board's USB serial at its fastest, about 1 MB/s, which the
// link before its wide pipe only matched, and in reach under the sanitizers.
constexpr size_t PACE_BYTES = size_t{8} * 1024 * 1024;
constexpr double PACE_BYTES_PER_S = 2.0 * 1024 * 1024;
// How long a link that cannot start may take to say so.
constexpr auto REFUSED_WITHIN = std::chrono::seconds(1);
// A board's serial as autana lists it, and its file stem.
constexpr const char SERIAL[] = "90:70:69:FE:A3:08";
constexpr const char SERIAL_STEM[] = "907069FEA308";
// What fake_record.cpp writes last.
constexpr const char DONE[] = "fake_record: done";
// What fake_record.cpp --report writes and exits with when it has no console window.
constexpr const char NO_WINDOW[] = "fake_record: console window no";
constexpr int REPORT_EXIT = 3;
// `autana devices --json`'s shape after a note on stderr: a board plugged in
// here, one on another host, one held.
constexpr const char DEVICES[] =
    "gpu-runner could not answer\n"
    R"({"boards": [)"
    R"({"board": "90:70:69:FE:A3:08", "port": "COM5", "state": "unlocked", "holder": null}, )"
    R"({"board": "44:BD:8D:78:20:E8", "port": null, "state": "unlocked", "holder": null}, )"
    R"({"board": "AA:BB:CC:DD:EE:FF", "port": "COM7", "state": "held", )"
    R"("holder": {"owner": "sam@bench:recorder:8552", "purpose": "autana lock run"}, "estimated_free": 0}, )"
    R"({"board": "90:70:69:FE:A3:09", "port": "COM9", "state": "human", )"
    R"("holder": {"owner": "sam@bench:39780", "purpose": "checking the panel"}}]})"
    "\n";

// The boards DEVICES lists.
constexpr size_t BOARDS = 4;
// A lock token as autana prints it.
constexpr const char TOKEN[] = "0123456789abcdef0123456789abcdef";

bool
expect(bool ok, const char* what) {
    std::fprintf(stderr, "%s: %s %s\n", TEST, what, ok ? "ok" : "FAILED");
    return ok;
}

bool
boards_parse() {
    const loupe::BoardList list = loupe::parse_boards(DEVICES);
    const std::vector<loupe::Board>& boards = list.boards;
    using loupe::Holder;
    bool ok = expect(boards.size() == BOARDS && list.why.empty(), "every board listed past a stderr note");
    if (boards.size() != BOARDS) {
        return false;
    }
    ok &= expect(boards[0].id == "90:70:69:FE:A3:08" && boards[0].port == "COM5" && boards[0].holder == Holder::Nobody
                     && loupe::recordable(boards[0]),
                 "a free board plugged in here records, with its port");
    ok &= expect(boards[1].port.empty() && !loupe::recordable(boards[1]), "a board on another host has no port");
    ok &= expect(boards[2].holder == Holder::Command && !loupe::recordable(boards[2]),
                 "a board a command holds does not record");
    ok &= expect(boards[2].busy.starts_with("held by recorder: autana lock run, free ~"),
                 "it says which program holds it, for what, and when it should be free");
    ok &= expect(boards[0].busy.empty() && boards[3].busy.empty(), "a free or reserved board is not busy");
    ok &= expect(loupe::recordable(boards[2], true) && !loupe::recordable(boards[1], true),
                 "inside that command's hold it records, still only plugged in here");
    ok &= expect(boards[3].holder == Holder::Person && boards[3].note == "checking the panel"
                     && loupe::recordable(boards[3]),
                 "a person's reserved board records inside the reservation, its note kept");
    const loupe::BoardList broken = loupe::parse_boards(R"({"boards": [{"port": null}]})");
    ok &= expect(broken.boards.empty() && !broken.why.empty(), "a board without its fields is refused");
    return ok;
}

// A listing runs autana once, `devices --json`, whatever the boards; what it
// found is kept and reads back, and nothing kept reads as no boards.
bool
one_call_a_listing(const fs::path& folder) {
    int calls = 0;
    std::vector<std::string> ran;
    const loupe::Run fake = [&](const std::vector<std::string>& args, const fs::path& log) {
        ++calls;
        ran = args;
        std::ofstream(log, std::ios::binary) << DEVICES;
        return true;
    };
    const loupe::BoardList list = loupe::list_boards(folder / "devices.log", fake);
    if (!loupe::pinned_tools()) {
        return expect(calls == 0 && list.boards.empty() && !list.why.empty(),
                      "a download pins no autana to ask, and the list says so");
    }
    bool ok = expect(calls == 1 && list.boards.size() == BOARDS, "four boards come from one autana call");
    ok &= expect(ran.size() >= 3 && ran[ran.size() - 2] == "devices" && ran.back() == "--json",
                 "the call is autana devices --json");
    // The pinned checkout's own launcher, by its whole path: no autana from PATH.
#if defined(_WIN32)
    const fs::path cli = loupe::autana_dir() / "tools" / "autana.cmd";
#else
    const fs::path cli = loupe::autana_dir() / "tools" / "autana";
#endif
    ok &= expect(!ran.empty() && fs::path(ran[0]).is_absolute() && std::ranges::find(ran, loupe::utf8(cli)) != ran.end()
                     && fs::exists(cli),
                 "it runs the pinned autana's CLI, never one on PATH");
    const fs::path kept = folder / "kept" / "boards.json";
    std::error_code error;
    fs::remove(kept, error);
    ok &= expect(loupe::kept_boards(kept).boards.empty(), "nothing kept yet reads as no boards");
    ok &= expect(loupe::keep_boards(list, kept), "the listing is kept");
    const loupe::BoardList back = loupe::kept_boards(kept);
    ok &= expect(back.boards.size() == BOARDS && back.boards[2].busy == list.boards[2].busy,
                 "the kept listing reads back, holders and all");
    return ok;
}

// The reservation's token is the line `lock hand` prints alone; an autana that
// prints none gives none.
bool
token_found() {
    const std::string renewed = std::string("human reservation renewed; it expires in 1h\r\n") + TOKEN + "\r\n";
    bool ok = expect(loupe::token_in(renewed) == TOKEN, "the token line, past the renewal message");
    ok &= expect(loupe::token_in("human reservation recorded; it expires in 1h\n").empty(),
                 "an autana that prints no token gives none");
    ok &= expect(loupe::token_in(std::string(TOKEN) + "0\n").empty(), "a longer hex line is not a token");
    return ok;
}

// A link takes a long stream at PACE_BYTES_PER_S or faster, so a board's
// bytes never wait in the child's pipe for the link to read them.
bool
keeps_pace(const fs::path& fake, const fs::path& folder) {
    std::vector<uint8_t> payload(PACE_BYTES);
    for (size_t i = 0; i < payload.size(); i++) {
        payload[i] = static_cast<uint8_t>(i * 7U);
    }
    const fs::path file = folder / "pace.bin";
    std::ofstream(file, std::ios::binary)
        .write(reinterpret_cast<const char*>(payload.data()), static_cast<std::streamsize>(payload.size()));
    std::string why;
    const auto deadline = std::chrono::steady_clock::now() + END_WITHIN;
    const std::unique_ptr<loupe::window::BoardLink> link =
        loupe::window::BoardLink::start({loupe::utf8(fake), loupe::utf8(file)}, folder / "pace.log", &why);
    if (link == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    // Timed from the first byte read: the child's start and its reading of
    // the payload are the machine's pace, not the link's.
    std::vector<uint8_t> taken;
    std::optional<std::chrono::steady_clock::time_point> first;
    while (taken.size() < payload.size() && std::chrono::steady_clock::now() < deadline) {
        std::chrono::steady_clock::time_point arrived{};
        if (link->take(taken, &arrived) == 0) {
            std::this_thread::sleep_for(POLL);
        } else {
            first = first.value_or(arrived);
        }
    }
    if (!expect(first.has_value(), "a long stream's first bytes arrive")) {
        link->stop();
        return false;
    }
    const std::chrono::steady_clock::time_point start = first.value_or(std::chrono::steady_clock::now());
    const double seconds = std::chrono::duration<double>(std::chrono::steady_clock::now() - start).count();
    const double pace = static_cast<double>(taken.size()) / seconds;
    std::fprintf(stderr, "%s: %zu bytes in %.2f s, %.0f bytes/s\n", TEST, taken.size(), seconds, pace);
    link->stop();
    return expect(taken == payload && pace >= PACE_BYTES_PER_S, "a long stream is taken at a board's pace or faster");
}

// A link whose child ends on stop: every byte, the lines sent, its last line.
bool
ends_on_stop(const fs::path& fake, const fs::path& folder, const std::vector<uint8_t>& payload) {
    std::string why;
    const fs::path log_file = folder / "board.log";
    const std::unique_ptr<loupe::window::BoardLink> link =
        loupe::window::BoardLink::start({loupe::utf8(fake), loupe::utf8(folder / "payload.bin")}, log_file, &why);
    if (link == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    bool ok = expect(link->send("FREEZE") && link->send("STEP"), "console lines sent");
    std::vector<uint8_t> taken;
    const auto started = std::chrono::steady_clock::now();
    const auto deadline = started + END_WITHIN;
    bool arrivals_in_order = true;
    while (taken.size() < payload.size() && std::chrono::steady_clock::now() < deadline) {
        std::chrono::steady_clock::time_point arrived{};
        if (link->take(taken, &arrived) > 0) {
            arrivals_in_order &= arrived >= started && arrived <= std::chrono::steady_clock::now();
        }
        std::this_thread::sleep_for(POLL);
    }
    ok &= expect(arrivals_in_order, "each take says when its first byte was read: after the start, by the take");
    // While it runs, the log's lines come in as written: STEP, echoed after
    // FRAMEREC_BEGIN, is the latest, and the begin stays seen past it.
    loupe::window::BoardLink::Status running = link->status();
    while (running.latest != "STEP" && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(POLL);
        running = link->status();
    }
    ok &= expect(running.running && running.latest == "STEP" && running.began,
                 "the latest log line is read while it runs, and the begin before it is kept");
    ok &= expect(running.received == payload.size(), "every stream byte is counted as received");
    ok &= expect(running.log == log_file, "the status names the log");
    link->stop();
    ok &= expect(!link->send("RESUME"), "nothing is sent after stop");
    loupe::window::BoardLink::Status status = link->status();
    while (status.running && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(POLL);
        status = link->status();
    }
    link->take(taken);
    ok &= expect(!status.running && status.exit == 0 && status.stopped, "it ended on stop, exit 0");
    ok &= expect(taken == payload, "take() gave every stream byte, in order");
    ok &= expect(status.last_line == DONE, "the last stderr line is read back");
    const std::vector<std::string> log = loupe::read_lines(log_file);
    ok &= expect(log.size() == 4 && log[1] == "FREEZE" && log[2] == "STEP", "the child read the lines sent");
    return ok;
}

// A child that never ends: dropping its link returns within the bound.
bool
hung_is_let_go(const fs::path& fake, const fs::path& folder) {
    std::string why;
    std::unique_ptr<loupe::window::BoardLink> link = loupe::window::BoardLink::start(
        {loupe::utf8(fake), loupe::utf8(folder / "payload.bin"), "--hang"}, folder / "hung.log", &why, HUNG_BOUND);
    if (link == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    const auto began = std::chrono::steady_clock::now();
    link.reset();
    return expect(std::chrono::steady_clock::now() - began < HUNG_LET_GO, "a child that never ends is let go");
}

// A log that cannot be written refuses the link at once, with no child to
// wait for: the window waited the whole END_WITHIN for one that never ran.
bool
unwritable_log_refused_at_once(const fs::path& fake, const fs::path& folder) {
    const fs::path not_a_folder = folder / "not-a-folder";
    std::ofstream(not_a_folder) << "a file";
    std::string why;
    const auto began = std::chrono::steady_clock::now();
    const std::unique_ptr<loupe::window::BoardLink> link = loupe::window::BoardLink::start(
        {loupe::utf8(fake), loupe::utf8(folder / "payload.bin")}, not_a_folder / "board.log", &why);
    const auto took = std::chrono::steady_clock::now() - began;
    return expect(link == nullptr && !why.empty() && took < REFUSED_WITHIN,
                  "a log that cannot be written refuses the link at once");
}

// A board's serial names its log: the colons go, and the link starts with it.
bool
serial_names_a_log(const fs::path& fake, const fs::path& folder) {
    const std::string stem = loupe::board_file_stem(SERIAL);
    bool ok = expect(stem == SERIAL_STEM, "a serial's file stem drops its colons");
    std::string why;
    const std::unique_ptr<loupe::window::BoardLink> link = loupe::window::BoardLink::start(
        {loupe::utf8(fake), loupe::utf8(folder / "payload.bin")}, folder / (stem + ".log"), &why, HUNG_BOUND);
    ok &= expect(link != nullptr, "a link logs to its board's file stem");
    if (link == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
    }
    return ok;
}

// The child runs with no console window of its own, which Windows would open
// on the desktop for a console program started from a GUI one; and its exit
// code is the one it gave.
bool
no_console_window(const fs::path& fake, const fs::path& folder) {
#if defined(_WIN32)
    // As Loupe, a GUI program: no console for the child to share. Its output
    // still reaches ctest, which reads it from a pipe.
    FreeConsole();
#endif
    std::string why;
    const std::unique_ptr<loupe::window::BoardLink> link =
        loupe::window::BoardLink::start({loupe::utf8(fake), "--report"}, folder / "report.log", &why);
    if (link == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    const auto deadline = std::chrono::steady_clock::now() + END_WITHIN;
    loupe::window::BoardLink::Status status = link->status();
    while (status.running && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(POLL);
        status = link->status();
    }
    std::fprintf(stderr, "%s: the child said \"%s\", exit %d\n", TEST, status.last_line.c_str(),
                 status.exit.value_or(-1));
    bool ok = expect(status.last_line == NO_WINDOW, "the child has no console window");
    ok &= expect(status.exit == REPORT_EXIT, "the child's exit code comes back");
    return ok;
}

// The after-failure command runs once a child that failed is dropped, its
// output in the link's log named with AFTER_FAILURE; after a child that
// ended well it does not run.
bool
after_failure_only_on_failure(const fs::path& fake, const fs::path& folder) {
    std::string why;
    const fs::path failed_log = folder / "failed.log";
    std::unique_ptr<loupe::window::BoardLink> failed =
        loupe::window::BoardLink::start({loupe::utf8(fake), "--report"}, failed_log, &why);
    const fs::path well_log = folder / "well.log";
    std::unique_ptr<loupe::window::BoardLink> well =
        loupe::window::BoardLink::start({loupe::utf8(fake), loupe::utf8(folder / "payload.bin")}, well_log, &why);
    if (failed == nullptr || well == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    failed->after_failure({loupe::utf8(fake), "--report"});
    well->after_failure({loupe::utf8(fake), "--report"});
    const auto deadline = std::chrono::steady_clock::now() + END_WITHIN;
    while (failed->status().running && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(POLL);
    }
    failed.reset();
    well->stop();
    well.reset();
    const fs::path ran = loupe::window::after_failure_log(failed_log);
    const std::vector<std::string> lines = fs::exists(ran) ? loupe::read_lines(ran) : std::vector<std::string>{};
    bool ok = expect(std::ranges::find(lines, std::string(NO_WINDOW)) != lines.end(),
                     "a failed child's after-failure command runs, its output in its own log");
    ok &= expect(!fs::exists(loupe::window::after_failure_log(well_log)),
                 "a child that ended well runs no after-failure command");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 3) {
        std::fprintf(stderr, "usage: %s FAKE_RECORD FOLDER\n", TEST);
        return 2;
    }
    const fs::path fake = argv[1];
    const fs::path folder = argv[2];
    fs::create_directories(folder);
    std::vector<uint8_t> payload(PAYLOAD_BYTES);
    for (size_t i = 0; i < payload.size(); i++) {
        payload[i] = static_cast<uint8_t>((i * 31U) ^ (i >> 8U));
    }
    std::ofstream(folder / "payload.bin", std::ios::binary)
        .write(reinterpret_cast<const char*>(payload.data()), static_cast<std::streamsize>(payload.size()));

    bool ok = boards_parse();
    ok &= token_found();
    ok &= one_call_a_listing(folder);
    ok &= ends_on_stop(fake, folder, payload);
    ok &= keeps_pace(fake, folder);
    ok &= hung_is_let_go(fake, folder);
    ok &= unwritable_log_refused_at_once(fake, folder);
    ok &= serial_names_a_log(fake, folder);
    ok &= no_console_window(fake, folder);
    ok &= after_failure_only_on_failure(fake, folder);
    return ok ? 0 : 1;
}
