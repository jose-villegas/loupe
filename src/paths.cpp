#include "paths.hpp"

extern "C" {
#include "hash/name_hash64.h"
}

#if defined(_WIN32)
#ifndef WIN32_LEAN_AND_MEAN
#define WIN32_LEAN_AND_MEAN
#endif
#ifndef NOMINMAX // MinGW's C++ library defines it
#define NOMINMAX
#endif
#include <windows.h>
#endif

#include <algorithm>
#include <cctype>
#include <chrono>
#include <format>
#include <fstream>
#include <sstream>
#include <system_error>
#include <thread>

namespace fs = std::filesystem;

namespace loupe {

namespace {

// How long rename_retried tries; Node's graceful-fs retries such renames too.
constexpr auto RENAME_RETRY_FOR = std::chrono::seconds(1);
constexpr auto RENAME_RETRY_EVERY = std::chrono::milliseconds(10);

} // namespace

std::string
path_tag(std::string_view text) {
    return std::format("{:016x}", name_hash64_n(NAME_HASH64_OFFSET_BASIS, text.data(), text.size()));
}

bool
is_path_tag(std::string_view name) {
    return name.size() == path_tag({}).size()
           && std::ranges::all_of(name, [](char c) { return std::isxdigit(static_cast<unsigned char>(c)) != 0; });
}

std::string
lowered(std::string_view text) {
    std::string lower(text);
    std::ranges::transform(lower, lower.begin(),
                           [](char c) { return static_cast<char>(std::tolower(static_cast<unsigned char>(c))); });
    return lower;
}

std::string
told_apart(const fs::path& file) {
#if defined(_WIN32)
    return lowered(utf8(file.lexically_normal()));
#else
    return utf8(file.lexically_normal());
#endif
}

std::string
folder_tag(const fs::path& folder) {
    std::error_code error;
    const std::string text = utf8(fs::absolute(folder, error).lexically_normal());
#if defined(_WIN32)
    return path_tag(lowered(text));
#else
    return path_tag(text);
#endif
}

bool
same_folder(const fs::path& a, const fs::path& b) {
    std::error_code error;
    return !a.empty() && !b.empty() && fs::weakly_canonical(a, error) == fs::weakly_canonical(b, error);
}

std::string
utf8(const fs::path& path) {
    const std::u8string text = path.u8string();
    return {text.begin(), text.end()};
}

fs::path
from_utf8(std::string_view text) {
    return {std::u8string(text.begin(), text.end())};
}

std::string
read_text(const std::filesystem::path& file) {
    const std::ifstream in(file, std::ios::binary);
    std::ostringstream text;
    text << in.rdbuf();
    return text.str();
}

std::string
file_stamp(const fs::path& file) {
#if defined(_WIN32)
    // Asked of Windows: its C++ library gives a file's time in whole seconds.
    WIN32_FILE_ATTRIBUTE_DATA data = {};
    if (GetFileAttributesExW(file.c_str(), GetFileExInfoStandard, &data) == 0) {
        return "none";
    }
    const ULARGE_INTEGER size = {{.LowPart = data.nFileSizeLow, .HighPart = data.nFileSizeHigh}};
    const ULARGE_INTEGER at = {
        {.LowPart = data.ftLastWriteTime.dwLowDateTime, .HighPart = data.ftLastWriteTime.dwHighDateTime}};
    return std::format("{} {}", size.QuadPart, at.QuadPart);
#else
    std::error_code error;
    const auto size = fs::file_size(file, error);
    const fs::file_time_type at = fs::last_write_time(file, error);
    return error ? "none" : std::format("{} {}", size, static_cast<long long>(at.time_since_epoch().count()));
#endif
}

std::vector<std::string>
read_lines(const std::filesystem::path& file) {
    std::vector<std::string> lines;
    std::ifstream in(file, std::ios::binary);
    std::string line;
    while (std::getline(in, line)) {
        if (line.ends_with('\r')) {
            line.pop_back();
        }
        lines.push_back(line);
    }
    return lines;
}

bool
rename_retried(const fs::path& from, const fs::path& to, std::error_code& error) {
    const auto give_up = std::chrono::steady_clock::now() + RENAME_RETRY_FOR;
    fs::rename(from, to, error);
    while (error && std::chrono::steady_clock::now() < give_up) {
        std::this_thread::sleep_for(RENAME_RETRY_EVERY);
        fs::rename(from, to, error);
    }
    return !error;
}

bool
write_lines(const std::filesystem::path& file, const std::vector<std::string>& lines) {
    std::error_code error;
    fs::create_directories(file.parent_path(), error);
    const fs::path temp = fs::path(file) += ".tmp";
    {
        std::ofstream out(temp, std::ios::binary | std::ios::trunc);
        for (const std::string& line : lines) {
            out << line << '\n';
        }
        if (!out.good()) {
            return false;
        }
    }
    return rename_retried(temp, file, error);
}

} // namespace loupe
