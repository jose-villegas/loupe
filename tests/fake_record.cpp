// A stand-in for `autana record`: says on stderr that the board records,
// writes PAYLOAD's bytes to stdout in pieces, echoes each stdin line to stderr, and ends once stdin closes, as autana
// stops when its stdin ends. With --hang it never ends, as a stuck autana.
// With --report it says on stderr whether it has a console window of its
// own, and exits REPORT_EXIT.
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <string_view>
#include <thread>
#include <vector>

#if defined(_WIN32)
#include <fcntl.h>
#include <io.h>
#include <windows.h>
#endif

namespace {

// A pipe-sized piece, so the reader sees the stream arrive in several reads.
constexpr size_t PIECE = 4096;
// What it writes first, as autana once the board records.
constexpr const char BEGAN[] = "FRAMEREC_BEGIN ring=98304 keyframe_every=30";
// What it writes last, which Recording::Status::last_line reads back.
constexpr const char DONE[] = "fake_record: done";
constexpr std::string_view HANG = "--hang";
constexpr auto HANG_NAP = std::chrono::seconds(1);
constexpr std::string_view REPORT = "--report";
// What --report exits with: no failure autana itself gives.
constexpr int REPORT_EXIT = 3;

// Whether this process has a console window: on Windows, one a console
// program started from a program with none would open on the desktop.
bool
console_window() {
#if defined(_WIN32)
    return GetConsoleWindow() != nullptr;
#else
    return false;
#endif
}

} // namespace

int
main(int argc, char** argv) {
    if (argc == 2 && argv[1] == REPORT) {
        std::fprintf(stderr, "fake_record: console window %s\n", console_window() ? "yes" : "no");
        return REPORT_EXIT;
    }
    const bool hang = argc == 3 && argv[2] == HANG;
    if (argc != 2 && !hang) {
        std::fprintf(stderr, "usage: fake_record PAYLOAD [--hang] | --report\n");
        return 2;
    }
#if defined(_WIN32)
    (void)_setmode(_fileno(stdout), _O_BINARY);
#endif
    // Read whole before the first byte goes out, so the stream's pace is the pipe's, not the file's.
    std::ifstream file(argv[1], std::ios::binary);
    std::vector<char> payload(static_cast<size_t>(std::filesystem::file_size(argv[1])));
    if (!file.read(payload.data(), static_cast<std::streamsize>(payload.size()))) {
        return 1;
    }
    std::fprintf(stderr, "%s\n", BEGAN);
    std::fflush(stderr);
    for (size_t at = 0; at < payload.size(); at += PIECE) {
        const size_t count = std::min(PIECE, payload.size() - at);
        if (std::fwrite(payload.data() + at, 1, count, stdout) != count) {
            return 1;
        }
        std::fflush(stdout);
    }
    for (std::string line; std::getline(std::cin, line);) {
        std::fprintf(stderr, "%s\n", line.c_str());
        std::fflush(stderr);
    }
    if (hang) {
        for (;;) {
            std::this_thread::sleep_for(HANG_NAP);
        }
    }
    std::fprintf(stderr, "%s\n", DONE);
    return 0;
}
