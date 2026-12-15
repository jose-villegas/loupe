#include "library.hpp"

#include "pack.hpp"
#include "paths.hpp"
#include "project/project.hpp"

#include <algorithm>
#include <format>
#include <optional>
#include <string>
#include <system_error>
#include <utility>

namespace fs = std::filesystem;

namespace loupe {

namespace {

constexpr const char RECENT_FILE[] = "recent.txt";
constexpr const char PROJECTS_FILE[] = "projects.txt";

// The .apak files in `folder`, by name; none when there is no such folder.
std::vector<fs::path>
packs_in(const fs::path& folder) {
    std::vector<fs::path> packs;
    std::error_code error;
    for (const fs::directory_entry& entry : fs::directory_iterator(folder, error)) {
        if (entry.is_regular_file(error) && entry.path().extension() == PACK_SUFFIX) {
            packs.push_back(entry.path());
        }
    }
    std::ranges::sort(packs);
    return packs;
}

// <config>/`list`'s files, one UTF-8 path a line, most recent first; none
// without a config folder.
std::vector<fs::path>
read_recent(const fs::path& config, const char* list) {
    std::vector<fs::path> recent;
    if (config.empty()) {
        return recent;
    }
    for (const std::string& line : read_lines(config / list)) {
        if (!line.empty()) {
            recent.push_back(from_utf8(line));
        }
    }
    return recent;
}

// The files of <config>/`list` that are still there.
std::vector<fs::path>
still_there(const fs::path& config, const char* list) {
    std::vector<fs::path> there;
    std::error_code error;
    for (fs::path& file : read_recent(config, list)) {
        if (fs::is_regular_file(file, error)) {
            there.push_back(std::move(file));
        }
    }
    return there;
}

// Puts `file` first in <config>/`list`, RECENT_KEPT kept.
bool
remember_in(const fs::path& config, const char* list, const fs::path& file) {
    if (config.empty()) {
        return false;
    }
    std::error_code error;
    const fs::path absolute = fs::absolute(file, error).lexically_normal();
    if (error) {
        return false;
    }
    std::vector<fs::path> recent = {absolute};
    for (fs::path& path : read_recent(config, list)) {
        if (path != absolute && recent.size() < RECENT_KEPT) {
            recent.push_back(std::move(path));
        }
    }
    std::vector<std::string> lines;
    lines.reserve(recent.size());
    for (const fs::path& path : recent) {
        lines.push_back(utf8(path));
    }
    return write_lines(config / list, lines);
}

} // namespace

fs::path
samples_dir(const Folders& folders) {
    return folders.exe_dir / LOUPE_SAMPLES_DIR;
}

fs::path
firmware_dir(const Folders& folders) {
    return folders.exe_dir / LOUPE_FIRMWARE_DIR;
}

std::optional<ScenePack>
sample_for(const Folders& folders, const fs::path& scene) {
    const std::string id = scene_id(scene);
    if (id.empty()) {
        return std::nullopt;
    }
    std::error_code error;
    const auto installed = [&](std::string name, std::string loaded_as) -> std::optional<ScenePack> {
        ScenePack pack{.folder = samples_dir(folders), .name = std::move(name), .id = std::move(loaded_as)};
        return fs::is_regular_file(pack_file(pack), error) ? std::optional(std::move(pack)) : std::nullopt;
    };
    for (const fs::directory_entry& entry : fs::directory_iterator(scene.parent_path(), error)) {
        const std::string file = utf8(entry.path().filename());
        if (file.ends_with(FOLDER_PACK_SUFFIX)) {
            const std::string name = file.substr(0, file.size() - FOLDER_PACK_SUFFIX.size());
            return installed(name, name == id ? id : std::format("{}/{}", name, id));
        }
    }
    return installed(id, id);
}

Library
library(const Folders& folders) {
    Library found;
    found.samples = packs_in(samples_dir(folders));
    found.recent = still_there(folders.config, RECENT_FILE);
    for (fs::path& file : still_there(folders.config, PROJECTS_FILE)) {
        std::string why;
        const std::optional<project::Project> read = project::read_project(file, &why);
        std::string name = read ? read->name : utf8(file.parent_path().filename());
        found.projects.push_back({.file = std::move(file), .name = std::move(name)});
    }
    return found;
}

bool
remember(const Folders& folders, const fs::path& scene) {
    return remember_in(folders.config, RECENT_FILE, scene);
}

bool
remember_project(const Folders& folders, const fs::path& project) {
    return remember_in(folders.config, PROJECTS_FILE, project);
}

} // namespace loupe
