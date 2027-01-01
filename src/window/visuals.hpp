// Loupe's window IDs, asset colours and icons, and component icons.
#pragma once

#include <algorithm>
#include <array>
#include <span>
#include <string>
#include <string_view>
#include <utility>

#include "imgui.h"
#include "project/project.hpp"
#include "ui/icons.hpp"

namespace loupe::editor {
struct Docs;
}

namespace loupe::window {

namespace icon {

struct Component {
    std::string_view key;
    const char* glyph;
    const char* name;
    bool primary = false;
    const char* tip = "";
};

// The first primary component in this order goes before the object's name.
constexpr std::array COMPONENTS = {
    Component{.key = "camera",
              .glyph = ui::icon::CAMERA,
              .name = "Camera",
              .primary = true,
              .tip = "Draws the scene from a viewpoint."},
    Component{.key = "light", .glyph = ui::icon::SUN, .name = "Light", .primary = true, .tip = "Lights the scene."},
    Component{.key = "mesh_renderer",
              .glyph = ui::icon::BOX,
              .name = "Mesh",
              .primary = true,
              .tip = "Draws a mesh that does not use bones."},
    Component{.key = "skinned_renderer",
              .glyph = ui::icon::PAW_PRINT,
              .name = "Rig",
              .primary = true,
              .tip = "A mesh moved by its bones."},
    Component{.key = "director", .glyph = ui::icon::DEMOS, .name = "Timeline", .tip = "Plays tracks and clips."},
    Component{
        .key = "animator", .glyph = ui::icon::ACTIVITY, .name = "Animation", .tip = "Plays the rig's animation clips."},
    Component{.key = "position_constraint",
              .glyph = ui::icon::LINK,
              .name = "Follow",
              .tip = "Follows another object's position."},
    Component{
        .key = "aim_constraint", .glyph = ui::icon::TARGET, .name = "Aim", .tip = "Turns towards another object."},
    Component{.key = "hinge", .glyph = ui::icon::ROTATE_CW, .name = "Hinge", .tip = "Turns around one axis."},
};
constexpr Component PLACEMENT{
    .key = "placement", .glyph = ui::icon::MOVE, .name = "Placement", .tip = "Sets position, rotation and scale."};
constexpr Component PATH{.key = "director", .glyph = ui::icon::DEMOS, .name = "Path", .tip = "Plays a camera path."};
constexpr Component GROUP{
    .key = "", .glyph = ui::icon::FOLDER, .name = "Group", .tip = "Holds objects under a shared placement."};
constexpr Component BAKED{
    .key = "", .glyph = ui::icon::STAMP, .name = "Baked", .tip = "Locked: its lighting is baked."};

bool plays_path(const editor::Docs& docs, std::string_view director);

// An unknown component borrows its name from the scene.
inline Component
component(const std::string& key, bool path = false) {
    if (path && key == PATH.key) {
        return PATH;
    }
    const auto found = std::ranges::find(COMPONENTS, key, &Component::key);
    return found == COMPONENTS.end() ? Component{.key = key, .glyph = ui::icon::COMPONENT, .name = key.c_str()}
                                     : *found;
}

// The icon an object with `components` goes by; a group's when none is primary.
inline Component
primary(std::span<const std::string> components) {
    for (const Component& part : COMPONENTS) {
        if (part.primary && std::ranges::find(components, part.key) != components.end()) {
            return part;
        }
    }
    return GROUP;
}

// The Project panel's icon for a file of `kind`.
constexpr const char*
of(project::AssetKind kind) {
    using namespace ui::icon;
    switch (kind) {
        case project::AssetKind::Scene: return DEMOS;
        case project::AssetKind::Import: return FILE_INPUT;
        case project::AssetKind::Source: return BOX;
        case project::AssetKind::Texture: return TEXTURES;
        case project::AssetKind::Animation:
        case project::AssetKind::Keys: return SPLINE;
        case project::AssetKind::Probes: return LIGHTBULB;
        case project::AssetKind::Pack: return PACKAGE;
        case project::AssetKind::Recording: return RECORD;
        case project::AssetKind::Other: return FILE;
    }
    return FILE;
}

} // namespace icon

ImVec4 file_colour(project::AssetKind kind);

// The panel the window shows without a project: no dock window, so no title,
// but the ID its buttons and lists sit under.
constexpr const char START_PANEL[] = "Start panel";

// A window: its icon, its name, which is its ID, and its title, built from both.
template <size_t I, size_t N> struct WindowId {
    const char (&icon)[I];
    const char (&name)[N];
    decltype(ui::titled(std::declval<const char (&)[I]>(), std::declval<const char (&)[N]>())) title;
};

template <size_t I, size_t N>
consteval WindowId<I, N>
window_id(const char (&icon)[I], const char (&name)[N]) {
    return {icon, name, ui::titled(icon, name)};
}

constexpr auto VIEWPORT = window_id(ui::icon::VIEW, "Viewport");
constexpr auto SCENE = window_id(ui::icon::BOX, "Scene");
constexpr auto OUTLINER = window_id(ui::icon::LIST_TREE, "Outliner");
constexpr auto INSPECTOR = window_id(ui::icon::SLIDERS_HORIZONTAL, "Inspector");
constexpr auto DEBUGGER = window_id(ui::icon::BUG, "Frame debugger");
constexpr auto TIMELINE = window_id(ui::icon::CHART_GANTT, "Timeline");
constexpr auto CURVES = window_id(ui::icon::CHART_SPLINE, "Curves");
constexpr auto CONSOLE = window_id(ui::icon::SQUARE_TERMINAL, "Console");
constexpr auto PACKAGES = window_id(ui::icon::PACKAGE, "Packages");
constexpr auto PROJECT = window_id(ui::icon::FOLDER_TREE, "Project");
constexpr auto ABOUT = window_id(ui::icon::GENERATED, "About");
constexpr auto DEMO_PROJECT = window_id(ui::icon::DEMOS, "Demo project");
constexpr auto NEW_PROJECT = window_id(ui::icon::NEW, "New project");
constexpr auto DELETE_FILE = window_id(ui::icon::TRASH_2, "Delete file");
constexpr auto SAVING = window_id(ui::icon::SAVE, "Saving");

} // namespace loupe::window
