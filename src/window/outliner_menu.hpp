// The Outliner's right-click menus, an object's and the panel's, the mesh
// dropped on it from the Project panel, and an object's name edited in its row.
// They only say what was asked: the window edits the scene's file
// (editor/scene_text.hpp) and opens it again.
#pragma once

#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>

#include "imgui.h"
#include "ui/name_field.hpp"

namespace loupe::window {

enum class ObjectTask : uint8_t { AddCamera, AddLight, AddMesh, Duplicate, Rename, Delete };

// One change to the open scene: the object it is made to, empty for an added
// one, the name a Rename gives it, and the import or source an AddMesh draws.
struct ObjectAsk {
    ObjectTask task = ObjectTask::AddCamera;
    std::string object;
    std::string name;
    std::filesystem::path mesh;
};

// What the menus keep between ticks: the object whose row edits its name,
// empty for none, that field, and whether its row was drawn this tick; why the
// last change was not made; and the change asked this tick, taken by the window.
struct OutlinerMenu {
    ImGuiTextFilter filter;
    std::string renaming;
    ui::NameField field;
    bool drawn = false;
    std::string why;
    std::optional<ObjectAsk> asked;
    std::optional<ObjectAsk> held; // waits for the scene's save
};

// Makes the last item, the Project panel's row of `asset`, one that can be dragged to the Outliner.
void drag_asset(const std::filesystem::path& asset);
// The last item's menu, as the row of `object`.
void object_menu(OutlinerMenu& menu, const std::string& object);
// The field of `menu.renaming`, where its name is in its row.
void draw_object_name(OutlinerMenu& menu);
// The panel's menu, where no row is, the whole panel as where a mesh is
// dropped, and F2, which renames `selected`, empty for none. `lit` is whether a
// mesh of the scene reads lights: autana refuses a light none does.
void outliner_background(OutlinerMenu& menu, const std::string& selected, bool lit);

} // namespace loupe::window
