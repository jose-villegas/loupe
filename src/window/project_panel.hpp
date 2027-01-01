// The Project panel: the open project's roots as a folder tree, each file with
// its kind, a filter in the Console's syntax, and a watch that keeps the tree
// as the files on disk are. A click selects an asset; a double-click opens a
// scene, pack or recording, or toggles the probes view; a right-click has the file's
// or folder's menu (project_menu.hpp). Files dropped on it go in the folder they
// are dropped on, and a source's row says how its import stands (imports.hpp).
#pragma once

#include <filesystem>
#include <map>
#include <memory>
#include <optional>
#include <set>
#include <string>
#include <vector>

#include "editor/doc.hpp"
#include "imgui.h"
#include "project/import_read.hpp"
#include "project/project.hpp"
#include "project/watcher.hpp"
#include "window/background_job.hpp"
#include "window/gpu.hpp"
#include "window/imports.hpp"
#include "window/left.hpp"
#include "window/project_menu.hpp"

namespace loupe::window {

// A folder of the tree: its path, its subfolders, then its files (indices into the
// assets), each by name; and whether it holds a file the filter keeps.
struct Folder {
    std::string name;
    std::filesystem::path path;
    std::vector<Folder> folders;
    std::vector<size_t> files;
    bool shown = true;
};

// An import as the Inspector read it: its settings, or why they did not read.
struct ImportShown {
    std::optional<loupe::project::ImportRead> read;
    std::string why;
};

// The import being read for the Inspector, off the window's thread; one
// cancelled is dropped as it lands.
struct ImportReading {
    std::filesystem::path import;
    BackgroundJob<ImportShown> job;
};

struct ProbeRead {
    std::optional<editor::ProbeSettings> settings;
    std::string why;
};

struct ProbePanel {
    BackgroundJob<ProbeRead> job;
    std::filesystem::path file, pack;
    std::optional<ProbeRead> read;
    std::string shown;
    bool editable = false;
    bool toggle = false;
};

// The open project, its assets as last scanned, each one's path under its root
// (what the filter reads), and as a tree per root; the watch on its roots; the
// filter, which assets it keeps and the filter text that was for, none after a
// scan; the selected asset (empty for none); and for the Inspector, each
// import read since the last scan, the one being read, and the import picked
// for a source several name. Made in place, never moved:
// ImGuiTextFilter keeps pointers into its own text.
struct ProjectView {
    editor::Work work; // the project, the open scene's documents and their undo history
    std::vector<loupe::project::Asset> assets;
    std::vector<std::string> texts;
    std::vector<Folder> roots;
    ProjectLeft left; // as it is remembered, kept up while it is open
    std::unique_ptr<loupe::project::Watcher> watcher;
    ImGuiTextFilter filter;
    std::vector<bool> kept;
    std::optional<std::string> filtered_for;
    std::filesystem::path selected;
    std::filesystem::path reveal; // the file to select and bring into sight as the rows are next drawn
    std::map<std::filesystem::path, ImportShown> read_imports;
    ImportReading reading;
    ProbePanel probes;
    std::filesystem::path picked_import;
    ProjectMenu menu;
    std::set<std::filesystem::path> unimported; // the sources no import names, as last scanned, but a checkout's
    // Where files are held over the window, or were dropped this tick; and the
    // folder under it, empty when that is not the panel.
    std::optional<Place> held_over;
    std::filesystem::path drop_into;
    Imports imports;

    ProjectView() = default;
    ProjectView(const ProjectView&) = delete;
    ProjectView& operator=(const ProjectView&) = delete;
    ProjectView(ProjectView&&) = delete;
    ProjectView& operator=(ProjectView&&) = delete;
    ~ProjectView() = default;
};

// What the panel asked this tick: an asset to open, what was renamed, and whether an asset was selected.
struct ProjectAsk {
    std::optional<std::filesystem::path> open;
    std::optional<project::Renamed> renamed;
    bool selected = false;
};

// Makes `view` the view of `opened`, scanned, its roots watched; with
// `takes_new`, sources that come into it later are imported on their own.
void open_view(ProjectView& view, project::Project opened, bool takes_new);
// Scans again when the watch heard changes, dropping a selection that went;
// true when it did.
bool refresh(ProjectView& view);
// Scans again now, for what Loupe itself did to the files.
void rescan(ProjectView& view);
// The panel's contents, inside its window. `open_scene` is the scene the window shows.
ProjectAsk draw_project(ProjectView& view, const OpenScene& open_scene);

} // namespace loupe::window
