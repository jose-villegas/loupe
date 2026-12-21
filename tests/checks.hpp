// What every test that checks one thing at a time does: say each check under
// the test's name, and read, split and write the files it works on.
#pragma once

#include <cstdio>
#include <filesystem>
#include <fstream>
#include <optional>
#include <sstream>
#include <string>
#include <vector>

namespace loupe::test {

// A test's checks: check(ok, what) says "TEST: what ok", or FAILED, on stderr and gives back `ok`.
struct Checks {
    const char* test;

    bool
    operator()(bool ok, const std::string& what) const {
        std::fprintf(stderr, "%s: %s %s\n", test, what.c_str(), ok ? "ok" : "FAILED");
        return ok;
    }
};

// Checks that remember whether every one held: `passed`, for main()'s exit.
struct Tally {
    const char* test = "";
    bool passed = true;

    bool
    operator()(bool ok, const std::string& what) {
        passed &= Checks{test}(ok, what);
        return ok;
    }
};

// The bytes of the file at `path`; empty when it does not read.
inline std::string
read_file(const std::filesystem::path& path) {
    const std::ifstream in(path, std::ios::binary);
    std::ostringstream bytes;
    bytes << in.rdbuf();
    return bytes.str();
}

// `text`'s lines, without their ends.
inline std::vector<std::string>
lines(const std::string& text) {
    std::vector<std::string> out;
    std::istringstream in(text);
    for (std::string line; std::getline(in, line);) {
        out.push_back(line);
    }
    return out;
}

// Writes `text` as the file at `path`, byte for byte.
inline void
write_file(const std::filesystem::path& path, const std::string& text) {
    std::ofstream(path, std::ios::binary) << text;
}

// Writes `text` as the file at `path`, its folders made first.
inline void
put(const std::filesystem::path& path, const std::string& text) {
    std::filesystem::create_directories(path.parent_path());
    write_file(path, text);
}

// The folder a test given OUT_DIR as its one argument writes into, absolute,
// emptied and made; none, with its usage said on stderr, for other arguments.
inline std::optional<std::filesystem::path>
out_dir(int argc, char** argv, const char* test) {
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT_DIR\n", test);
        return std::nullopt;
    }
    std::filesystem::path out = std::filesystem::absolute(argv[1]);
    std::filesystem::remove_all(out);
    std::filesystem::create_directories(out);
    return out;
}

} // namespace loupe::test
