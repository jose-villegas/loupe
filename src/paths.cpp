#include "paths.hpp"

extern "C" {
#include "hash/name_hash64.h"
}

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

// How long write_lines retries replacing its file. On Windows, replacing a
// file written moments before now and then fails with access denied, and
// succeeds when tried again; Node's graceful-fs retries such renames too.
constexpr auto REPLACE_RETRY_FOR = std::chrono::seconds(1);
constexpr auto REPLACE_RETRY_EVERY = std::chrono::milliseconds(10);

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
    const auto give_up = std::chrono::steady_clock::now() + REPLACE_RETRY_FOR;
    fs::rename(temp, file, error);
    while (error && std::chrono::steady_clock::now() < give_up) {
        std::this_thread::sleep_for(REPLACE_RETRY_EVERY);
        fs::rename(temp, file, error);
    }
    return !error;
}

} // namespace loupe
