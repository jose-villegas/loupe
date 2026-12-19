// The scenes and projects opened last, which the window's start panel offers,
// and the packs shipped beside loupe, on which an unedited demo scene opens.
#pragma once

#include <cstddef>
#include <filesystem>
#include <optional>
#include <string>
#include <vector>

#include "pack.hpp"

namespace loupe {

// How many scenes the recent list keeps.
constexpr size_t RECENT_KEPT = 10;

// A recent project: its file, and the name it gives itself (its folder's when it no longer reads).
struct RecentProject {
    std::filesystem::path file;
    std::string name;
};

struct Library {
    std::vector<std::filesystem::path> recent;
    std::vector<RecentProject> projects;
};

// Where the library is kept: the folder loupe's executable is in, and loupe's settings folder.
struct Folders {
    std::filesystem::path exe_dir, config;
};

// Where the samples, the demo scenes' ready-made packs, are installed beside loupe: <exe_dir>/scenes on Windows,
// <exe_dir>/../share/loupe/scenes elsewhere (cmake/package.cmake).
std::filesystem::path samples_dir(const Folders& folders);
// Where an install keeps the firmware packs of its pin (firmware_packs(), pack.hpp).
std::filesystem::path firmware_dir(const Folders& folders);
// The ready-made pack of `scene`, a .scene.toml, in samples_dir() or the
// firmware packs for `commit`: its own or its folder's NAME.pack.toml's.
// whether `scene` is still what it was made from is the caller's to ask.
std::optional<ScenePack> sample_for(const Folders& folders, const std::filesystem::path& scene,
                                    const std::string& commit);
// The recent lists in <config>/recent.txt and <config>/projects.txt without the files gone since.
Library library(const Folders& folders);
// Puts `scene` first in <config>/recent.txt, RECENT_KEPT kept; false when it
// cannot be written, or there is no config folder.
bool remember(const Folders& folders, const std::filesystem::path& scene);
// The same for a project file, in <config>/projects.txt.
bool remember_project(const Folders& folders, const std::filesystem::path& project);

} // namespace loupe
