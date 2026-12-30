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
#include <cerrno>
#include <chrono>
#include <format>
#include <fstream>
#include <sstream>
#include <system_error>
#include <thread>

#if defined(_WIN32)
#include <windows.h>
#endif

namespace fs = std::filesystem;

namespace loupe {

namespace {

// How long rename_retried tries; Node's graceful-fs retries such renames too.
constexpr auto RENAME_RETRY_FOR = std::chrono::seconds(1);
constexpr auto RENAME_RETRY_EVERY = std::chrono::milliseconds(10);
constexpr size_t HEADER_BYTES = size_t{1} << 20;

#if defined(_WIN32)
// `path` past Windows' 260 letters: a deep folder's files have longer names.
fs::path
unlimited(const fs::path& path) {
    const std::wstring name = absolute_path(path).make_preferred().wstring();
    return name.starts_with(LR"(\\)") ? fs::path(LR"(\\?\UNC)" + name.substr(1)) : fs::path(LR"(\\?\)" + name);
}

// Deletes `path`, a folder with what is in it; false when something stays.
// libstdc++ follows a junction here, so Windows is asked what is a link.
bool
remove_once(const fs::path& path) {
    const DWORD attributes = GetFileAttributesW(path.c_str());
    if (attributes == INVALID_FILE_ATTRIBUTES) {
        const DWORD error = GetLastError();
        return error == ERROR_FILE_NOT_FOUND || error == ERROR_PATH_NOT_FOUND;
    }
    if ((attributes & FILE_ATTRIBUTE_READONLY) != 0) {
        SetFileAttributesW(path.c_str(), attributes & ~FILE_ATTRIBUTE_READONLY);
    }
    if ((attributes & FILE_ATTRIBUTE_DIRECTORY) == 0) {
        return DeleteFileW(path.c_str()) != 0;
    }
    bool ok = true;
    if ((attributes & FILE_ATTRIBUTE_REPARSE_POINT) == 0) {
        WIN32_FIND_DATAW found = {};
        const HANDLE search = FindFirstFileW((path / L"*").c_str(), &found);
        if (search != INVALID_HANDLE_VALUE) { // NOLINT(performance-no-int-to-ptr): the Windows header's own cast
            do {
                const std::wstring_view name = found.cFileName;
                ok &= name == L"." || name == L".." || remove_once(path / name);
            } while (FindNextFileW(search, &found) != 0);
            FindClose(search);
        }
    }
    return RemoveDirectoryW(path.c_str()) != 0 && ok;
}

// `path`, which is there, as Windows names it once its links are followed;
// empty when it cannot say. libstdc++'s canonical() follows no link there.
fs::path
final_path(const fs::path& path) {
    const HANDLE file = CreateFileW(path.c_str(), 0, FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE, nullptr,
                                    OPEN_EXISTING, FILE_FLAG_BACKUP_SEMANTICS, nullptr);
    if (file == INVALID_HANDLE_VALUE) { // NOLINT(performance-no-int-to-ptr): the Windows header's own cast
        return {};
    }
    std::wstring name(GetFinalPathNameByHandleW(file, nullptr, 0, 0), L'\0');
    const DWORD length = GetFinalPathNameByHandleW(file, name.data(), static_cast<DWORD>(name.size()), 0);
    CloseHandle(file);
    if (length == 0 || length >= name.size()) {
        return {};
    }
    name.resize(length);
    constexpr std::wstring_view SHARE = L"\\\\?\\UNC\\";
    constexpr std::wstring_view LOCAL = L"\\\\?\\";
    if (name.starts_with(SHARE)) {
        return L"\\\\" + name.substr(SHARE.size());
    }
    return name.starts_with(LOCAL) ? name.substr(LOCAL.size()) : name;
}

// Where `whole`, an absolute path, leads: its nearest folder that is there
// followed, the rest as spelled; itself when nothing on its way is there.
fs::path
led_to(const fs::path& whole) {
    fs::path rest;
    for (fs::path at = whole; !at.empty(); at = at.parent_path()) {
        if (const fs::path there = final_path(at); !there.empty()) {
            return rest.empty() ? there : there / rest;
        }
        // Above a share is its server's name alone, then a slash that Windows opens as C:'s root.
        if (at == at.parent_path() || (whole.native().starts_with(L"\\\\") && !at.relative_path().has_parent_path())) {
            break;
        }
        // A path that ends in its separator has no name there.
        if (at.has_filename()) {
            rest = rest.empty() ? at.filename() : at.filename() / rest;
        }
    }
    return whole;
}
#endif

#if !defined(_WIN32)
fs::path
unlimited(fs::path path) {
    return path;
}

// Deletes `path`, a folder with what is in it, a link as itself; false when something stays.
bool
remove_once(const fs::path& path) {
    std::error_code error;
    if (fs::is_directory(fs::symlink_status(path, error))) {
        // What is in a folder goes only from one that may be written.
        fs::permissions(path, fs::perms::owner_all, fs::perm_options::add | fs::perm_options::nofollow, error);
        for (fs::directory_iterator it(path, error); !error && it != fs::directory_iterator{}; it.increment(error)) {
            remove_once(it->path());
        }
    }
    fs::remove(path, error);
    return !fs::exists(fs::symlink_status(path, error));
}
#endif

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

bool
is_whole(const fs::path& path) {
#if defined(_WIN32)
    const std::wstring_view text = path.native();
    const auto slash = [](wchar_t c) { return c == L'\\' || c == L'/'; };
    if (text.size() > 2 && slash(text[0]) && slash(text[1])) {
        return true;
    }
#endif
    return path.is_absolute();
}

fs::path
absolute_path(const fs::path& path) {
#if defined(_WIN32)
    std::wstring whole(GetFullPathNameW(path.c_str(), 0, nullptr, nullptr), L'\0');
    const DWORD length = GetFullPathNameW(path.c_str(), static_cast<DWORD>(whole.size()), whole.data(), nullptr);
    if (length > 0 && length < whole.size()) {
        whole.resize(length);
        return whole;
    }
#endif
    std::error_code error;
    return fs::absolute(path, error).lexically_normal();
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
    const std::string text = utf8(absolute_path(folder));
#if defined(_WIN32)
    return path_tag(lowered(text));
#else
    return path_tag(text);
#endif
}

std::string
shown(std::string_view text) {
    std::string plain;
    for (const char c : text) {
        const auto byte = static_cast<unsigned char>(c);
        if (std::iscntrl(byte) != 0 && byte < 0x80) {
            plain += std::format("\\x{:02x}", byte);
        } else {
            plain += c;
        }
    }
    return plain;
}

std::string
shown(const fs::path& path) {
    return shown(std::string_view(utf8(path)));
}

fs::path
real_path(const fs::path& path) {
    if (path.empty()) {
        return {};
    }
    const fs::path whole = absolute_path(path);
#if defined(_WIN32)
    const fs::path found = led_to(whole);
#else
    std::error_code error;
    const fs::path resolved = fs::weakly_canonical(whole, error);
    const fs::path& found = error ? whole : resolved;
#endif
    return found.has_filename() ? found : found.parent_path();
}

bool
same_folder(const fs::path& a, const fs::path& b) {
    return !a.empty() && !b.empty() && real_path(a) == real_path(b);
}

std::string
utf8(const fs::path& path) {
    const std::u8string text = path.u8string();
    return {text.begin(), text.end()};
}

std::string
slashed(const fs::path& path) {
    const std::u8string text = path.generic_u8string();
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

namespace {

std::vector<std::string>
lines_of(std::istream& in) {
    std::vector<std::string> lines;
    std::string line;
    while (std::getline(in, line)) {
        if (line.ends_with('\r')) {
            line.pop_back();
        }
        lines.push_back(line);
    }
    return lines;
}

} // namespace

std::vector<std::string>
read_lines(const std::filesystem::path& file) {
    std::ifstream in(file, std::ios::binary);
    return lines_of(in);
}

std::vector<std::string>
header_lines(const fs::path& file) {
    std::error_code error;
    if (!fs::is_regular_file(file, error)) {
        return {};
    }
    std::ifstream in(file, std::ios::binary);
    std::string text(HEADER_BYTES, '\0');
    in.read(text.data(), static_cast<std::streamsize>(text.size()));
    text.resize(static_cast<size_t>(in.gcount()));
    std::istringstream start(text);
    return lines_of(start);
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
remove_tree(const fs::path& folder) {
    const fs::path whole = unlimited(folder);
    const auto give_up = std::chrono::steady_clock::now() + RENAME_RETRY_FOR;
    while (!remove_once(whole)) {
        if (std::chrono::steady_clock::now() > give_up) {
            return false;
        }
        std::this_thread::sleep_for(RENAME_RETRY_EVERY);
    }
    return true;
}

bool
write_text(const fs::path& file, std::string_view text, std::error_code* error) {
    std::error_code failed;
    std::error_code ignored;
    fs::create_directories(file.parent_path(), ignored);
    const fs::path temp = fs::path(file) += ".tmp";
    clear_file_error();
    std::ofstream out(temp, std::ios::binary | std::ios::trunc);
    const bool opened = out.is_open();
    if (opened) {
        out << text;
        // Closing writes what is buffered: only then is a full disk known.
        out.close();
    }
    if (!out) {
        failed = file_error();
    }
    const bool written = out && rename_retried(temp, file, failed);
    if (opened && !written) { // what did not open is not Loupe's to remove
        fs::remove(temp, ignored);
    }
    if (error != nullptr) {
        *error = failed;
    }
    return written;
}

bool
write_lines(const fs::path& file, const std::vector<std::string>& lines, std::error_code* error) {
    std::string text;
    for (const std::string& line : lines) {
        text += line + '\n';
    }
    return write_text(file, text, error);
}

std::string
short_reason(const std::error_code& error) {
#if defined(_WIN32)
    if (error == std::error_code(ERROR_HANDLE_DISK_FULL, std::system_category())) { // no std::errc for libstdc++
        return "the disk is full";
    }
#endif
    if (error == std::errc::no_space_on_device) {
        return "the disk is full";
    }
    if (error == std::errc::permission_denied || error == std::errc::operation_not_permitted) {
        return "no permission";
    }
    return error ? error.message() : "the system gave no reason";
}

std::error_code
file_error() {
#if defined(_WIN32)
    // Finer than errno, which has one value for a file held by another program and one that may not be read.
    return {static_cast<int>(_doserrno), std::system_category()};
#else
    return {errno, std::generic_category()};
#endif
}

void
clear_file_error() {
#if defined(_WIN32)
    _set_doserrno(0);
#else
    errno = 0;
#endif
}

} // namespace loupe
