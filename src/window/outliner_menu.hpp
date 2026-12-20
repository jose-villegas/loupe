// The Outliner's right-click menus, an object's and the panel's, the mesh
// dropped on it from the Project panel, and the dialog that renames an object.
// They only say what was asked: the window edits the scene's file
// (editor/scene_text.hpp) and opens it again.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>

namespace loupe::window {

// The longest object name the dialog's field holds, in UTF-8 bytes: more than autana takes, so it says why.
constexpr size_t OBJECT_NAME_SIZE = 64;

enum class ObjectTask : uint8_t { AddCamera, AddLight, AddMesh, Duplicate, Rename, Delete };

// One change to the open scene: the object it is made to, empty for an added
// one, the name a Rename gives it, and the import or source an AddMesh draws.
struct ObjectAsk {
    ObjectTask task = ObjectTask::AddCamera;
    std::string object;
    std::string name;
    std::filesystem::path mesh;
};

// What the menus keep between ticks: the rename dialog's object and field, and
// why its last try failed; and the change asked this tick, taken by the window.
struct OutlinerMenu {
    bool ask_rename = false; // the dialog is to be opened this tick
    bool renamed = false;    // the rename was made: the dialog closes
    std::string object;
    std::array<char, OBJECT_NAME_SIZE> name = {};
    std::string why;
    std::optional<ObjectAsk> asked;
};

// Makes the last item, the Project panel's row of `asset`, one that can be dragged to the Outliner.
void drag_asset(const std::filesystem::path& asset);
// The last item's menu, as the row of `object`.
void object_menu(OutlinerMenu& menu, const std::string& object);
// The panel's menu, where no row is, and the whole panel as where a mesh is
// dropped. `lit` is whether a mesh of the scene reads lights: autana refuses a
// light none does.
void outliner_background(OutlinerMenu& menu, bool lit);
// The rename dialog, while it is open.
void draw_rename_dialog(OutlinerMenu& menu);

} // namespace loupe::window
