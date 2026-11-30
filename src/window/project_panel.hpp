// The Project panel: the open project's roots as a folder tree, each file with
// its kind, a filter in the Console's syntax, and a watch that keeps the tree
// as the files on disk are. A click selects an asset; a double-click opens a
// scene or a pack.
#pragma once

#include <filesystem>
#include <memory>
#include <optional>
#include <string>
#include <vector>

#include "imgui.h"
#include "project/project.hpp"
#include "project/watcher.hpp"

namespace loupe::window {

// The panel's name, which docks it.
constexpr const char PROJECT_PANEL[] = "Project";

// A folder of the tree: its subfolders, then its files (indices into the assets), each by name.
struct Folder {
    std::string name;
    std::vector<Folder> folders;
    std::vector<size_t> files;
};

// The open project, its assets as last scanned and as a tree per root, the
// watch on its roots, the filter, and the selected asset (empty for none).
struct ProjectView {
    loupe::project::Project project;
    std::vector<loupe::project::Asset> assets;
    std::vector<Folder> roots;
    std::unique_ptr<loupe::project::Watcher> watcher;
    ImGuiTextFilter filter;
    std::filesystem::path selected;
};

// What the panel asked this tick: an asset to open, and whether one was selected.
struct ProjectAsk {
    std::optional<std::filesystem::path> open;
    bool selected = false;
};

// The view of `opened`, scanned, its roots watched.
ProjectView view_project(project::Project opened);
// Scans again when the watch heard changes, dropping a selection that went;
// true when it did.
bool refresh(ProjectView& view);
// The scenes and packs a double-click opens; the rest only select.
bool opens(project::AssetKind kind);
// The panel's contents, inside its window.
ProjectAsk draw_project(ProjectView& view);
// The selected asset in the Inspector: its path and kind.
void draw_asset_inspector(const ProjectView& view);

} // namespace loupe::window
