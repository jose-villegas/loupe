#include "library.hpp"

#include "pack.hpp"
#include "paths.hpp"
#include "project/demos.hpp"
#include "project/project.hpp"

#include <algorithm>
#include <optional>
#include <string>
#include <system_error>
#include <utility>

namespace fs = std::filesystem;

namespace loupe {

namespace {

constexpr const char RECENT_FILE[] = "recent.txt";
constexpr const char PROJECTS_FILE[] = "projects.txt";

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
sample_for(const Folders& folders, const fs::path& scene, const std::string& commit) {
    const std::string id = scene_id(scene);
    if (id.empty()) {
        return std::nullopt;
    }
    std::string name = id;
    std::error_code error;
    // The walk and the empty atrium have the same locked scene id. Never
    // substitute the firmware's plain Sponza pack when the walk is missing.
    const auto resolved = fs::weakly_canonical(scene, error);
    if (error) {
        return std::nullopt;
    }
    if (resolved.parent_path().filename() == project::WALK_FOLDER) {
        for (const auto& root : {samples_dir(folders), folders.exe_dir / "scenes"}) {
            ScenePack walk = scene_in(root / project::WALK_FOLDER, name, id);
            if (fs::is_regular_file(pack_file(walk), error)) {
                return walk;
            }
        }
        return std::nullopt;
    }
    for (const fs::directory_entry& entry : fs::directory_iterator(resolved.parent_path(), error)) {
        if (const std::string file = utf8(entry.path().filename()); file.ends_with(FOLDER_PACK_SUFFIX)) {
            name = file.substr(0, file.size() - FOLDER_PACK_SUFFIX.size());
        }
    }
    ScenePack pack = scene_in(samples_dir(folders), name, id);
    if (fs::is_regular_file(pack_file(pack), error)) {
        return pack;
    }
    const auto firmware = ready_firmware(commit, firmware_dir(folders));
    if (!firmware) {
        return std::nullopt;
    }
    pack.folder = *firmware;
    return fs::is_regular_file(pack_file(pack), error) ? std::optional(std::move(pack)) : std::nullopt;
}

Library
library(const Folders& folders) {
    Library found;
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
