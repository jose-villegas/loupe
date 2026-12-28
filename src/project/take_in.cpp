#include "project/take_in.hpp"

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
#include <array>
#include <cstddef>
#include <format>
#include <fstream>
#include <map>
#include <optional>
#include <set>
#include <system_error>

#include "paths.hpp"
#include "project/authoring.hpp"
#include "project/file_ops.hpp"
#include "project/mesh_bake.hpp"
#include "project/new_import.hpp"
#include "project/project.hpp"
#include "scratch.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr size_t BLOCK = size_t{64} * 1024;
constexpr const char STOPPED[] = "stopped";

// What a copy heeds: a request to stop, and, when given, who follows it.
struct Watched {
    const std::stop_token& stop;
    CopyProgress* progress;

    void
    add(std::uintmax_t bytes) const {
        if (progress != nullptr) {
            progress->add(bytes);
        }
    }
};

// A file to copy, and its place under the folder it goes in.
struct Part {
    fs::path from, at;
};

// Whether the files `a` and `b` hold the same bytes; not, when a request on `stop` ends the look.
bool
same_bytes(const fs::path& a, const fs::path& b, const std::stop_token& stop) {
    std::error_code error;
    if (fs::file_size(a, error) != fs::file_size(b, error) || error) {
        return false;
    }
    std::ifstream one(a, std::ios::binary);
    std::ifstream other(b, std::ios::binary);
    std::vector<char> left(BLOCK);
    std::vector<char> right(BLOCK);
    while (one && other) {
        one.read(left.data(), static_cast<std::streamsize>(left.size()));
        other.read(right.data(), static_cast<std::streamsize>(right.size()));
        if (stop.stop_requested() || one.gcount() != other.gcount()
            || !std::equal(left.begin(), left.begin() + one.gcount(), right.begin())) {
            return false;
        }
    }
    return one.eof() && other.eof();
}

// Whether `part` is in `folder` already, under its name.
bool
there(const Part& part, const fs::path& folder, const std::stop_token& stop) {
    std::error_code error;
    const fs::path to = folder / part.at;
    return fs::is_regular_file(to, error) && same_bytes(part.from, to, stop);
}

// Whether `part` can go in `folder` under its name: nothing is there, or the same file.
bool
fits(const Part& part, const fs::path& folder, const std::stop_token& stop) {
    std::error_code error;
    return !fs::exists(folder / part.at, error) || there(part, folder, stop);
}

// What `file` names and comes with: an .obj its materials and their textures,
// an import its source and what that comes with. Whether or not they are there.
std::vector<fs::path>
brought_by(const fs::path& file) {
    if (kind_of(file) != AssetKind::Import) {
        return materials_of(file);
    }
    const std::optional<fs::path> source = source_of(file);
    if (!source) {
        return {};
    }
    std::vector<fs::path> files = materials_of(*source);
    files.push_back(*source);
    return files;
}

// The dropped `file` and what it brings, itself last, so a watch that sees it
// finds the rest there. What it names and cannot bring goes in `left`.
std::vector<Part>
parts_of(const fs::path& file, std::vector<std::string>& left) {
    std::map<fs::path, fs::path> brought; // by place, as a texture is named by many materials
    for (const fs::path& each : brought_by(file)) {
        const fs::path at = each.lexically_normal().lexically_relative(file.parent_path());
        std::error_code error;
        if (!fs::is_regular_file(each, error)) {
            left.push_back(std::format("{} names {}, which is not there", utf8(file.filename()), utf8(each)));
        } else if (at.empty() || *at.begin() == "..") {
            left.push_back(std::format("{} names {}, outside its folder", utf8(file.filename()), utf8(each)));
        } else {
            brought.emplace(at, each);
        }
    }
    std::vector<Part> parts;
    parts.reserve(brought.size() + 1);
    for (const auto& [at, from] : brought) {
        parts.push_back({.from = from, .at = at});
    }
    parts.push_back({.from = file, .at = file.filename()});
    return parts;
}

// Copies the file `from` as `to`, in blocks, so a request to stop ends a long
// one. Why it was not copied; empty when it was.
std::string
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): from, then to.
copy_blocks(const fs::path& from, const fs::path& to, const Watched& watched) {
    std::ifstream in(from, std::ios::binary);
    std::ofstream out(to, std::ios::binary);
    std::vector<char> block(BLOCK);
    while (in && out) {
        if (watched.stop.stop_requested()) {
            return STOPPED;
        }
        in.read(block.data(), static_cast<std::streamsize>(block.size()));
        out.write(block.data(), in.gcount());
        watched.add(static_cast<std::uintmax_t>(in.gcount()));
    }
    out.close();
    if (!out) {
        return "it cannot be written";
    }
    return in.eof() ? "" : "it cannot be read";
}

// Copies `parts` into `into`, under `folder`, those there already left as they are. False with `why` set.
bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the folder copied in, then the one they end in.
place(const std::vector<Part>& parts, const fs::path& folder, const fs::path& into, std::string* why,
      const Watched& watched) {
    const Scratch making(folder, MAKING);
    if (making.path().empty()) {
        *why = std::format("cannot write in {}", utf8(folder));
        return false;
    }
    for (size_t i = 0; i < parts.size(); i++) {
        if (const std::string left = copy_blocks(parts[i].from, making.path() / std::to_string(i), watched);
            !left.empty()) {
            *why = std::format("cannot copy {} into {}: {}", utf8(parts[i].from), utf8(folder), left);
            return false;
        }
    }
    std::error_code error;
    if (!fs::is_directory(folder, error)) { // renamed since: it is not made anew
        *why = std::format("{} is not there", utf8(folder));
        return false;
    }
    for (size_t i = 0; i < parts.size(); i++) {
        const fs::path to = into / parts[i].at;
        fs::create_directories(to.parent_path(), error);
        if (!fs::exists(to, error) && !rename_retried(making.path() / std::to_string(i), to, error)) {
            *why = std::format("cannot write {}: {}", utf8(to), error.message());
            return false;
        }
    }
    return true;
}

// Takes `file` with what it brings: the files copied, empty for none.
std::vector<Part>
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): what is taken, then where, as in take_in().
take_file(const fs::path& file, const fs::path& folder, TakenIn& out, const Watched& watched) {
    std::vector<Part> parts = parts_of(file, out.left);
    fs::path into = folder;
    if (!std::ranges::all_of(parts, [&](const Part& part) { return fits(part, folder, watched.stop); })) {
        const std::string suffix = kept_suffix(file);
        const std::string name = utf8(file.filename());
        const std::string stem = name.substr(0, name.size() - suffix.size());
        if (parts.size() == 1) {
            parts.front().at = from_utf8(free_name(folder, stem, suffix) + suffix);
        } else {
            into /= from_utf8(free_name(folder, stem, ""));
        }
    }
    std::string why;
    if (!place(parts, folder, into, &why, watched)) {
        out.left.push_back(why);
        return {};
    }
    for (const Part& part : parts) {
        out.files.push_back(into / part.at);
    }
    return parts;
}

// Whether `folder` is a link to another, which may be one it is in. The C++
// library of MinGW knows none of Windows' links; a folder only kept in a cloud
// is marked much as they are, and is none.
bool
is_link(const fs::path& folder) {
#if defined(_WIN32)
    WIN32_FIND_DATAW found = {};
    const HANDLE search = FindFirstFileW(folder.c_str(), &found);
    if (search == INVALID_HANDLE_VALUE) {
        return false;
    }
    FindClose(search);
    return (found.dwFileAttributes & FILE_ATTRIBUTE_REPARSE_POINT) != 0
           && (found.dwReserved0 == IO_REPARSE_TAG_SYMLINK || found.dwReserved0 == IO_REPARSE_TAG_MOUNT_POINT);
#else
    std::error_code error;
    return fs::is_symlink(folder, error);
#endif
}

// Puts `entry`, somewhere in the folder `from`, in `folders`, still to be read, or in
// `parts`; what is neither, but the hidden, in `left`.
void
sort_entry(const fs::directory_entry& entry, const fs::path& from, std::vector<fs::path>& folders,
           std::vector<Part>& parts, std::vector<std::string>& left) {
    const fs::path& path = entry.path();
    if (hidden(path)) {
        return;
    }
    std::error_code unread;
    const bool folder = entry.is_directory(unread);
    if (folder && !is_link(path)) {
        folders.push_back(path);
    } else if (!folder && entry.is_regular_file(unread)) {
        parts.push_back({.from = path, .at = path.lexically_relative(from)});
    } else {
        left.push_back(std::format("{} is not taken: it is no file, or a link to a folder", utf8(path)));
    }
}

// Every file of the folder `from`, but the hidden ones, with its place under
// it. What else is there, or cannot be read, goes in `left`.
std::vector<Part>
files_in(const fs::path& from, std::vector<std::string>& left) {
    std::vector<Part> parts;
    std::vector<fs::path> folders = {from};
    while (!folders.empty()) {
        const fs::path folder = std::move(folders.back());
        folders.pop_back();
        std::error_code error;
        for (fs::directory_iterator it(folder, error), end; !error && it != end; it.increment(error)) {
            sort_entry(*it, from, folders, parts, left);
        }
        if (error) {
            left.push_back(std::format("cannot read all of {}: {}", utf8(folder), error.message()));
        }
    }
    return parts;
}

// How many bytes `parts` hold.
std::uintmax_t
bytes_in(const std::vector<Part>& parts) {
    std::uintmax_t bytes = 0;
    for (const Part& part : parts) {
        std::error_code error;
        const std::uintmax_t size = fs::file_size(part.from, error);
        bytes += error ? 0 : size;
    }
    return bytes;
}

// Copies `parts` into the new folder `copy`. Why not all were; empty when they were.
std::string
copy_all(const std::vector<Part>& parts, const fs::path& copy, const Watched& watched) {
    std::error_code error;
    fs::create_directories(copy, error);
    for (const Part& part : parts) {
        fs::create_directories((copy / part.at).parent_path(), error);
        if (const std::string why = copy_blocks(part.from, copy / part.at, watched); !why.empty()) {
            return std::format("{}: {}", utf8(part.at), why);
        }
    }
    return watched.stop.stop_requested() ? STOPPED : "";
}

void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the same.
take_folder(const fs::path& from, const fs::path& folder, TakenIn& out, const Watched& watched) {
    const std::vector<Part> parts = files_in(from, out.left);
    const fs::path same = folder / from.filename();
    std::error_code none;
    if (fs::is_directory(same, none)
        && std::ranges::all_of(parts, [&](const Part& part) { return there(part, same, watched.stop); })) {
        watched.add(bytes_in(parts));
        for (const Part& part : parts) { // as a file that is there already
            out.files.push_back(same / part.at);
        }
        return;
    }
    const Scratch making(folder, MAKING);
    if (making.path().empty()) {
        out.left.push_back(std::format("cannot write in {}", utf8(folder)));
        return;
    }
    const fs::path copy = making.path() / "copy";
    std::string why = copy_all(parts, copy, watched);
    const fs::path to = folder / from_utf8(free_name(folder, utf8(from.filename()), ""));
    std::error_code error;
    if (why.empty() && !rename_retried(copy, to, error)) {
        why = error.message();
    }
    if (!why.empty()) {
        out.left.push_back(std::format("cannot copy {} into {}: {}", utf8(from), utf8(folder), why));
        return;
    }
    for (const Part& part : parts) {
        out.files.push_back(to / part.at);
    }
}

// Whether the folder `item` is `folder` or one it is in, as the disk tells them, however they are spelled.
bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the same.
around(const fs::path& item, const fs::path& folder) {
    for (fs::path at = resolved(folder);; at = at.parent_path()) {
        std::error_code error;
        if (fs::equivalent(item, at, error)) {
            return true;
        }
        if (at == at.parent_path()) {
            return false;
        }
    }
}

// When `item` is taken among what it was dropped with, the first lowest: what
// brings others before them, and a folder before what would make it anew.
int
turn(const fs::path& item) {
    std::error_code error;
    if (fs::is_directory(item, error)) {
        return 0;
    }
    if (kind_of(item) == AssetKind::Import) {
        return 1;
    }
    return materials_of(item).empty() ? 3 : 2;
}

// Why `item` is not taken into `folder`; empty when it can be.
std::string
refused(const fs::path& item, const fs::path& folder) {
    std::error_code error;
    if (!fs::exists(item, error)) {
        return std::format("{} is not there", utf8(item));
    }
    if (hidden(item)) {
        return std::format("{} starts with a dot, and a project shows no such file", utf8(item.filename()));
    }
    if (fs::is_directory(item, error) && around(item, folder)) {
        return std::format("{} holds the folder it was dropped on", utf8(item.filename()));
    }
    return "";
}

// How many bytes take_in() copies of `items` into `folder`, as it goes through them.
std::uintmax_t
bytes_to_copy(const std::vector<fs::path>& items, const fs::path& folder, const std::stop_token& stop) {
    std::uintmax_t bytes = 0;
    std::set<std::string> brought;
    std::vector<std::string> left; // said when they are taken
    for (const fs::path& item : items) {
        if (stop.stop_requested() || brought.contains(told_apart(item)) || !refused(item, folder).empty()
            || same_folder(item.parent_path(), folder)) {
            continue;
        }
        std::error_code error;
        const bool all = fs::is_directory(item, error);
        const std::vector<Part> parts = all ? files_in(item, left) : parts_of(item, left);
        bytes += bytes_in(parts);
        for (const Part& part : all ? std::vector<Part>() : parts) {
            brought.insert(told_apart(part.from));
        }
    }
    return bytes;
}

// Takes `item`, one of a drop, into `folder`. What it brings goes in `brought`, as told_apart.
void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the same.
take_one(const fs::path& item, const fs::path& folder, TakenIn& out, std::set<std::string>& brought,
         const Watched& watched) {
    std::error_code error;
    if (std::string why = refused(item, folder); !why.empty()) {
        out.left.push_back(std::move(why));
    } else if (same_folder(item.parent_path(), folder)) {
        out.files.push_back(folder / item.filename());
    } else if (fs::is_directory(item, error)) {
        take_folder(item, folder, out, watched);
    } else {
        for (const Part& part : take_file(item, folder, out, watched)) {
            brought.insert(told_apart(part.from));
        }
    }
}

} // namespace

std::optional<float>
CopyProgress::fraction() const {
    const std::uintmax_t total = total_;
    // More is copied than was counted when a file grows meanwhile.
    return total == 0 ? std::nullopt
                      : std::optional(static_cast<float>(static_cast<double>(std::min<std::uintmax_t>(copied_, total))
                                                         / static_cast<double>(total)));
}

TakenIn
take_in(const std::vector<fs::path>& dropped, const fs::path& folder, const std::stop_token& stop,
        CopyProgress* progress) {
    // What one brings is not taken again on its own.
    std::vector<fs::path> items;
    for (const fs::path& each : dropped) {
        const fs::path item = each.lexically_normal();
        items.push_back(item.has_filename() ? item : item.parent_path());
    }
    std::ranges::stable_sort(items, {}, turn);
    const Watched watched{.stop = stop, .progress = progress};
    if (progress != nullptr) {
        progress->expect(bytes_to_copy(items, folder, stop));
    }
    std::set<std::string> brought;
    TakenIn out;
    for (const fs::path& item : items) {
        if (!stop.stop_requested() && !brought.contains(told_apart(item))) {
            take_one(item, folder, out, brought, watched);
        }
    }
    return out;
}

} // namespace loupe::project
