#include "project/take_in.hpp"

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

// A file to copy, and its place under the folder it goes in.
struct Part {
    fs::path from, at;
};

// Whether the files `a` and `b` hold the same bytes.
bool
same_bytes(const fs::path& a, const fs::path& b) {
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
        if (one.gcount() != other.gcount() || !std::equal(left.begin(), left.begin() + one.gcount(), right.begin())) {
            return false;
        }
    }
    return one.eof() && other.eof();
}

// Whether `part` can go in `folder` under its name: nothing is there, or the same file.
bool
fits(const Part& part, const fs::path& folder) {
    std::error_code error;
    const fs::path to = folder / part.at;
    return !fs::exists(to, error) || (fs::is_regular_file(to, error) && same_bytes(part.from, to));
}

// The dropped `file` and what it brings, itself last, so a watch that sees it
// finds the rest there. What it names and cannot bring goes in `left`.
std::vector<Part>
parts_of(const fs::path& file, std::vector<std::string>& left) {
    std::map<fs::path, fs::path> brought; // by place, as a texture is named by many materials
    for (const fs::path& each : materials_of(file)) {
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

// Copies `parts` into `into`, under `folder`, those there already left as they are. False with `why` set.
bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the folder copied in, then the one they end in.
place(const std::vector<Part>& parts, const fs::path& folder, const fs::path& into, std::string* why,
      const std::stop_token& stop) {
    const Scratch making(folder, MAKING);
    std::error_code error;
    for (size_t i = 0; i < parts.size(); i++) {
        if (stop.stop_requested()) {
            *why = "stopped";
            return false;
        }
        if (making.path().empty() || (fs::copy_file(parts[i].from, making.path() / std::to_string(i), error), error)) {
            *why = std::format("cannot copy {} into {}: {}", utf8(parts[i].from), utf8(folder), error.message());
            return false;
        }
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

void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): what is taken, then where, as in take_in().
take_file(const fs::path& file, const fs::path& folder, TakenIn& out, const std::stop_token& stop) {
    std::vector<Part> parts = parts_of(file, out.left);
    fs::path into = folder;
    if (!std::ranges::all_of(parts, [&folder](const Part& part) { return fits(part, folder); })) {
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
    if (!place(parts, folder, into, &why, stop)) {
        out.left.push_back(why);
        return;
    }
    for (const Part& part : parts) {
        out.files.push_back(into / part.at);
    }
}

// Every file of the folder `from`, but the hidden ones, with its place under it.
std::vector<Part>
files_in(const fs::path& from) {
    std::vector<Part> parts;
    std::error_code error;
    for (fs::recursive_directory_iterator it(from, fs::directory_options::skip_permission_denied, error), end;
         !error && it != end; it.increment(error)) {
        std::error_code unread;
        if (hidden(it->path())) {
            it.disable_recursion_pending();
        } else if (it->is_regular_file(unread)) {
            parts.push_back({.from = it->path(), .at = it->path().lexically_relative(from)});
        }
    }
    return parts;
}

void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the same.
take_folder(const fs::path& from, const fs::path& folder, TakenIn& out, const std::stop_token& stop) {
    const fs::path to = folder / from_utf8(free_name(folder, utf8(from.filename()), ""));
    const Scratch making(folder, MAKING);
    const fs::path copy = making.path() / "copy";
    const std::vector<Part> parts = files_in(from);
    std::error_code error;
    fs::create_directories(copy, error);
    for (const Part& part : parts) {
        if (error || stop.stop_requested()) {
            break;
        }
        fs::create_directories((copy / part.at).parent_path(), error);
        fs::copy_file(part.from, copy / part.at, error);
    }
    if (making.path().empty() || stop.stop_requested() || error || !rename_retried(copy, to, error)) {
        out.left.push_back(std::format("cannot copy {} into {}: {}", utf8(from), utf8(folder),
                                       stop.stop_requested() ? "stopped" : error.message()));
        return;
    }
    for (const Part& part : parts) {
        out.files.push_back(to / part.at);
    }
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
    if (fs::is_directory(item, error) && within(resolved(item), resolved(folder))) {
        return std::format("{} holds the folder it was dropped on", utf8(item.filename()));
    }
    return "";
}

} // namespace

TakenIn
take_in(const std::vector<fs::path>& dropped, const fs::path& folder, const std::stop_token& stop) {
    // An .obj first: what it brings is not taken again on its own.
    std::vector<fs::path> items;
    for (const fs::path& each : dropped) {
        const fs::path item = each.lexically_normal();
        items.push_back(item.has_filename() ? item : item.parent_path());
    }
    std::ranges::stable_partition(items, [](const fs::path& item) { return !materials_of(item).empty(); });
    std::set<fs::path> brought;
    TakenIn out;
    for (const fs::path& item : items) {
        std::error_code error;
        if (stop.stop_requested() || brought.contains(item)) {
            continue;
        }
        if (std::string why = refused(item, folder); !why.empty()) {
            out.left.push_back(std::move(why));
        } else if (same_folder(item.parent_path(), folder)) {
            out.files.push_back(folder / item.filename());
        } else if (fs::is_directory(item, error)) {
            take_folder(item, folder, out, stop);
        } else {
            take_file(item, folder, out, stop);
            for (const fs::path& each : materials_of(item)) {
                brought.insert(each.lexically_normal());
            }
        }
    }
    return out;
}

} // namespace loupe::project
