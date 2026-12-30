// The Project panel's right-click menus, a folder's and a file's: a scene or a
// folder made under a name of its own, which its row then edits; a name edited
// in its row; and the dialog that asks before a delete. The files are
// project/authoring.hpp's and project/file_ops.hpp's.
#pragma once

#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <vector>

#include "project/project.hpp"
#include "window/name_field.hpp"

namespace loupe::window {

// What waits for the open scene.
enum class FileTask : uint8_t { NewScene, Rename, Delete };

// The scene or source file the window shows or is opening, empty for none; why
// it cannot be closed now, as with changes not saved, empty when it can; the
// keys files its Timeline and its cameras' paths are saved to; and the open
// project's roots and file.
struct OpenScene {
    std::filesystem::path file;
    std::string busy;
    std::vector<std::filesystem::path> edited;
    std::vector<std::filesystem::path> project;
    bool refreshing = false;
};

// What the menus did to the disk this tick and where a file or folder went by a rename.
struct FilesChanged {
    bool any = false;
    std::optional<project::Renamed> renamed;
};

// What the menus keep between ticks.
struct ProjectMenu {
    std::filesystem::path renaming; // the file or folder whose row edits its name; empty for none
    std::string was, suffix;        // that name, and the ending its file keeps
    NameField field;
    bool reveal = false; // the folders it is in open, to show it
    bool drawn = false;  // its row was drawn this tick
    bool ask = false;    // the delete dialog is to be opened this tick
    std::filesystem::path deleting;
    std::string named_by; // what will not find the file or folder renamed or deleted
    std::string why;      // why the last task was not done
    bool told = false;    // that is shown under the files
    FilesChanged done;
    std::optional<std::filesystem::path> new_scene; // the folder picked for New Scene
    std::optional<std::filesystem::path> import;    // the source whose Import was picked this tick
};

// Makes a scene and starts editing its name.
std::optional<std::filesystem::path> make_scene(ProjectMenu& menu, const std::filesystem::path& folder);

// The last item's menu, as the row of the folder `folder`, a root of the project or under one.
void folder_menu(ProjectMenu& menu, const std::filesystem::path& folder, bool root,
                 const std::vector<project::Asset>& assets, const OpenScene& open);
// The panel's, where no row is: the folder `root`'s.
void background_menu(ProjectMenu& menu, const std::filesystem::path& root, const std::vector<project::Asset>& assets,
                     const OpenScene& open);
// The last item's menu, as `asset`'s row, with Import for one that `imports`; whether Open was picked.
bool file_menu(ProjectMenu& menu, const project::Asset& asset, const std::vector<project::Asset>& assets,
               const OpenScene& open, bool imports);

// Starts editing the name of `target` in its row; the project's own file keeps its name, as that is what opens it.
void rename_file(ProjectMenu& menu, const std::filesystem::path& target, const std::vector<project::Asset>& assets,
                 const OpenScene& open);
// The field of `menu.renaming`, beside its row's icon; under it, what names
// the file and why the last name given was refused.
void draw_file_name(ProjectMenu& menu, const OpenScene& open);

// Why `open`, with changes not saved, is not closed for another file.
std::string unsaved_refused(const std::filesystem::path& open);
// Why what would write or close `open`, whose save is under way, is not done.
std::string saving_refused(const std::filesystem::path& open);
// Why `task` on `target` waits for `open`; empty when it can be done. A renamed
// scene opens again, so it waits while busy. The open scene and the folders it is in are not deleted, and what
// it edits beside it is neither renamed nor deleted, nor is a folder the project's
// file or a root of it is in.
std::string held_by_open(FileTask task, const std::filesystem::path& target, const OpenScene& open);
// The dialog that asks before a delete, while it is open.
void draw_delete_dialog(ProjectMenu& menu, const OpenScene& open);

} // namespace loupe::window
