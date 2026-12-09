// The files the window's start panel offers: the sample packs shipped beside
// loupe, and the scenes and projects opened last.
#pragma once

#include <cstddef>
#include <filesystem>
#include <string>
#include <vector>

namespace loupe {

// How many scenes the recent list keeps.
constexpr size_t RECENT_KEPT = 10;

// A recent project: its file, and the name it gives itself (its folder's when it no longer reads).
struct RecentProject {
    std::filesystem::path file;
    std::string name;
};

struct Library {
    std::vector<std::filesystem::path> samples, recent;
    std::vector<RecentProject> projects;
};

// Where the library is kept: the folder loupe's executable is in, and loupe's settings folder.
struct Folders {
    std::filesystem::path exe_dir, config;
};

// Where the samples are installed beside loupe: <exe_dir>/scenes on Windows,
// <exe_dir>/../share/loupe/scenes elsewhere (cmake/package.cmake).
std::filesystem::path samples_dir(const Folders& folders);
// Where an install keeps the firmware packs of its pin (firmware_packs(), pack.hpp).
std::filesystem::path firmware_dir(const Folders& folders);
// The sample of `scene`'s id (a .scene.toml's or .apak's) in samples_dir(); empty when none is installed.
std::filesystem::path sample_for(const Folders& folders, const std::filesystem::path& scene);
// The .apak files in samples_dir(), and the recent lists in <config>/recent.txt
// and <config>/projects.txt without the files gone since.
Library library(const Folders& folders);
// Puts `scene` first in <config>/recent.txt, RECENT_KEPT kept; false when it
// cannot be written, or there is no config folder.
bool remember(const Folders& folders, const std::filesystem::path& scene);
// The same for a project file, in <config>/projects.txt.
bool remember_project(const Folders& folders, const std::filesystem::path& project);

} // namespace loupe
