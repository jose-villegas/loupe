// The Project panel's right-click menus, a folder's and a file's, and the
// dialog their New Scene..., New Folder..., Rename... and Delete... open. The
// files are project/authoring.hpp's and project/file_ops.hpp's.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>

#include "project/project.hpp"

namespace loupe::window {

// The longest name the dialog's field holds, in UTF-8 bytes.
constexpr size_t FILE_NAME_SIZE = 128;

enum class FileTask : uint8_t { NewScene, NewFolder, Rename, Delete };

// What the dialog is for: its task, the folder it makes something in or the
// file or folder it changes, and what names that file, which a rename or a
// delete leaves without it.
struct ProjectMenu {
    bool ask = false; // to be opened this tick
    FileTask task = FileTask::NewScene;
    std::filesystem::path target;
    std::string named_by;
    std::array<char, FILE_NAME_SIZE> name = {};
    std::string why; // why its last try failed
};

// What the dialog did this tick: whether it changed a file, the scene it made,
// to be opened, and where its target went by a rename.
struct FileTaskDone {
    bool changed = false;
    std::optional<std::filesystem::path> made_scene, renamed;
};

// The last item's menu, as the row of the folder `folder`, a root of the project or under one.
void folder_menu(ProjectMenu& menu, const std::filesystem::path& folder, bool root);
// The panel's, where no row is: the folder `root`'s.
void background_menu(ProjectMenu& menu, const std::filesystem::path& root);
// The last item's menu, as `asset`'s row; whether Open was picked.
bool file_menu(ProjectMenu& menu, const project::Asset& asset);
// The dialog while it is open. `open_scene`, empty for none, and the folders it is in are not renamed or deleted.
FileTaskDone draw_file_dialog(ProjectMenu& menu, const std::filesystem::path& open_scene);

} // namespace loupe::window
