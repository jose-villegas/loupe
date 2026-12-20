#include "project/file_ops.hpp"

#include <algorithm>
#include <format>
#include <string_view>
#include <system_error>

#include "pack.hpp"
#include "paths.hpp"
#include "project/authoring.hpp"

#ifdef _WIN32
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
// After windows.h, whose types its header uses without including it.
#include <shellapi.h>
#else
#include <chrono>
#include <cstdlib>
#endif

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// Whether a URL's path holds `c` as it is: RFC 3986's unreserved, and the separators.
bool
url_safe(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')
           || std::string_view("-._~/:").find(c) != std::string_view::npos;
}

// `path` with forward slashes, percent-encoded as UTF-8.
std::string
encoded(const fs::path& path) {
    std::string out;
    for (const char8_t byte : path.generic_u8string()) {
        const char c = static_cast<char>(byte);
        out += url_safe(c) ? std::string(1, c) : std::format("%{:02X}", static_cast<unsigned char>(c));
    }
    return out;
}

#ifndef _WIN32
// The desktop's trash, as freedesktop.org's Trash specification places it; empty with no home.
fs::path
trash_folder() {
    if (const char* data = std::getenv("XDG_DATA_HOME"); data != nullptr && *data != '\0') {
        return fs::path(data) / "Trash";
    }
    const char* home = std::getenv("HOME");
    return home != nullptr && *home != '\0' ? fs::path(home) / ".local/share/Trash" : fs::path();
}
#endif

// Whether the names `a` and `b` differ in case alone.
bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): either way round.
only_case(const fs::path& a, const fs::path& b) {
#ifdef _WIN32
    return CompareStringOrdinal(a.c_str(), -1, b.c_str(), -1, TRUE) == CSTR_EQUAL;
#else
    return lowered(utf8(a)) == lowered(utf8(b));
#endif
}

// Whether something else than `path` has the name `to`, in the same folder. Where
// case tells no files apart, `path` itself is there under any spelling of its
// name, though its folder lists one alone. Asked of names only: a link and the
// file it leads to are two, and one that leads nowhere is there too.
bool
taken(const fs::path& path, const fs::path& to) {
    std::error_code error;
    if (!fs::exists(fs::symlink_status(to, error))) {
        return false;
    }
    for (fs::directory_iterator it(to.parent_path(), error), end; !error && it != end; it.increment(error)) {
        if (it->path().filename() == to.filename()) {
            return true;
        }
    }
    return error || !only_case(path.filename(), to.filename());
}

} // namespace

std::string
kept_suffix(const fs::path& file) {
    const fs::path name = file.filename();
    const std::string last = utf8(name.extension());
    return last == ".toml" ? utf8(name.stem().extension()) + last : last;
}

std::string
file_url(const fs::path& path) {
    const std::string text = encoded(path);
    return (text.starts_with('/') ? "file://" : "file:///") + text;
}

std::optional<fs::path>
make_folder(const fs::path& parent, const std::string& name, std::string* why) {
    if (*why = folder_name_refused(name); !why->empty()) {
        return std::nullopt;
    }
    fs::path folder = parent / from_utf8(name);
    std::error_code error;
    if (fs::exists(folder, error)) {
        *why = std::format("{} is there already", name);
        return std::nullopt;
    }
    if (!fs::create_directory(folder, error)) {
        *why = std::format("cannot make {}: {}", utf8(folder), error.message());
        return std::nullopt;
    }
    return folder;
}

std::optional<fs::path>
rename_in_place(const fs::path& path, const std::string& name, std::string* why) {
    std::error_code error;
    const bool folder = fs::is_directory(path, error);
    const std::string suffix = folder ? std::string() : kept_suffix(path);
    *why = suffix == SCENE_SUFFIX ? scene_name_refused(name) : folder_name_refused(name);
    if (!why->empty()) {
        return std::nullopt;
    }
    fs::path to = path.parent_path() / from_utf8(name + suffix);
    if (to == path) {
        return path;
    }
    if (taken(path, to)) {
        *why = std::format("{} is there already", utf8(to.filename()));
        return std::nullopt;
    }
    fs::rename(path, to, error);
    if (error) {
        *why = std::format("cannot rename {}: {}", utf8(path.filename()), error.message());
        return std::nullopt;
    }
    return to;
}

#ifdef _WIN32
bool
move_to_trash(const fs::path& path, std::string* why) {
    std::error_code error;
    if (!fs::exists(path, error)) {
        *why = std::format("{} is not there", utf8(path));
        return false;
    }
    // A list of paths, each ended by a zero, the list by one more; the shell takes no forward slash.
    std::wstring from = fs::absolute(path).lexically_normal().make_preferred().wstring();
    from.push_back(L'\0');
    SHFILEOPSTRUCTW move = {};
    move.wFunc = FO_DELETE;
    move.pFrom = from.c_str();
    // A drive without a Recycle Bin would erase it: Windows asks first (FOF_WANTNUKEWARNING).
    move.fFlags = FOF_ALLOWUNDO | FOF_NOCONFIRMATION | FOF_SILENT | FOF_NOERRORUI | FOF_WANTNUKEWARNING;
    const int failed = SHFileOperationW(&move);
    if (failed != 0 || move.fAnyOperationsAborted != 0) {
        *why = std::format("cannot move {} to the Recycle Bin ({})", utf8(path), failed);
        return false;
    }
    return true;
}
#else
bool
move_to_trash(const fs::path& path, std::string* why) {
    const fs::path trash = trash_folder();
    const fs::path from = fs::absolute(path).lexically_normal();
    std::error_code error;
    if (trash.empty() || !fs::exists(from, error)) {
        *why =
            std::format("cannot move {} to the trash: {}", utf8(from), trash.empty() ? "no home" : "it is not there");
        return false;
    }
    fs::create_directories(trash / "files", error);
    fs::create_directories(trash / "info", error);
    const std::string stem = utf8(from.filename());
    std::string name = stem;
    for (int i = 2;
         fs::exists(trash / "files" / name, error) || fs::exists(trash / "info" / (name + ".trashinfo"), error); i++) {
        name = std::format("{}.{}", stem, i);
    }
    const fs::path info = trash / "info" / (name + ".trashinfo");
    const auto now = std::chrono::floor<std::chrono::seconds>(std::chrono::system_clock::now());
    if (!write_lines(info, {"[Trash Info]", "Path=" + encoded(from), std::format("DeletionDate={:%FT%T}", now)})) {
        *why = std::format("cannot move {} to the trash: cannot write {}", utf8(from), utf8(info));
        return false;
    }
    fs::rename(from, trash / "files" / name, error);
    if (error) { // another disk's, mostly: it stays rather than being copied and erased
        *why = std::format("cannot move {} to the trash: {}", utf8(from), error.message());
        fs::remove(info, error);
        return false;
    }
    return true;
}
#endif

} // namespace loupe::project
