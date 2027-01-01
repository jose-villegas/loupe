// The icons the panels draw, Lucide's (assets/fonts/lucide.ttf, merged into
// every face by load_fonts()), named by what they stand for, and the labels
// built from them: the one file that names a glyph, so no panel writes a
// codepoint or a Lucide name.
#pragma once

#include <algorithm>
#include <array>
#include <cstddef>
#include <span>
#include <string>
#include <string_view>
#include <utility>

#include "IconsLucide.h"
#include "project/project.hpp"

namespace loupe::window {

namespace icon {

// The Project panel's folders, closed and open.
constexpr const char FOLDER[] = ICON_LC_FOLDER;
constexpr const char FOLDER_OPEN[] = ICON_LC_FOLDER_OPEN;
// The actions'.
constexpr const char OPEN[] = ICON_LC_FOLDER_OPEN;
constexpr const char DEMOS[] = ICON_LC_CLAPPERBOARD;
constexpr const char NEW[] = ICON_LC_FOLDER_PLUS;
constexpr const char SAVE[] = ICON_LC_SAVE;
constexpr const char UNDO[] = ICON_LC_UNDO_2;
constexpr const char REDO[] = ICON_LC_REDO_2;
constexpr const char PLAY[] = ICON_LC_PLAY;
constexpr const char PAUSE[] = ICON_LC_PAUSE;
constexpr const char STEP_BACK[] = ICON_LC_STEP_BACK;
constexpr const char STEP_FORWARD[] = ICON_LC_STEP_FORWARD;
constexpr const char ADD[] = ICON_LC_PLUS;
constexpr const char REMOVE[] = ICON_LC_MINUS;
constexpr const char CLOSE[] = ICON_LC_X;
// A list in the Inspector, open and folded.
constexpr const char UNFOLDED[] = ICON_LC_CHEVRON_DOWN;
constexpr const char FOLDED[] = ICON_LC_CHEVRON_RIGHT;
// A board's: listed, viewed live, recorded, frozen and stepped.
constexpr const char LIST_BOARDS[] = ICON_LC_REFRESH_CW;
constexpr const char VIEW_LIVE[] = ICON_LC_MONITOR_PLAY;
constexpr const char RECORD[] = ICON_LC_CIRCLE_DOT;
constexpr const char STOP[] = ICON_LC_SQUARE;
constexpr const char FREEZE[] = ICON_LC_SNOWFLAKE;
// Beside a mesh in the Project panel: its import waits its turn, or it has none.
// One being made has a bar, one that failed INVALID.
constexpr const char WAITING[] = ICON_LC_CLOCK;
constexpr const char NOT_IMPORTED[] = ICON_LC_CIRCLE_DASHED;
// The Frame debugger's note on a generated frame.
constexpr const char GENERATED[] = ICON_LC_INFO;
// The Inspector's validity line for an import: accepted, or refused.
constexpr const char VALID[] = ICON_LC_CIRCLE_CHECK;
constexpr const char INVALID[] = ICON_LC_CIRCLE_ALERT;
// Its note that the settings are read-only.
constexpr const char READ_ONLY[] = ICON_LC_LOCK;

// Viewport tools and picture controls.
constexpr const char LOOK[] = ICON_LC_HAND;
constexpr const char MOVE[] = ICON_LC_MOVE_3D;
constexpr const char ROTATE[] = ICON_LC_ROTATE_3D;
constexpr const char SCALE[] = ICON_LC_SCALE_3D;
constexpr const char WORLD[] = ICON_LC_GLOBE;
constexpr const char MARKS[] = ICON_LC_EYE;
constexpr const char ORIGIN[] = ICON_LC_AXIS_3D;
constexpr const char TEXTURES[] = ICON_LC_IMAGE;
constexpr const char CAMERA[] = ICON_LC_VIDEO;
constexpr const char COMPARE[] = ICON_LC_COLUMNS_2;
constexpr const char KEY_VIEW[] = ICON_LC_DIAMOND_PLUS;
constexpr const char SHOT[] = ICON_LC_CAMERA;
constexpr const char POSE[] = ICON_LC_CLIPBOARD_COPY;

struct Component {
    std::string_view key;
    const char* glyph;
    const char* name;
    bool primary = false;
};

// The first primary component in this order goes before the object's name.
constexpr std::array COMPONENTS = {
    Component{.key = "camera", .glyph = ICON_LC_VIDEO, .name = "Camera", .primary = true},
    Component{.key = "light", .glyph = ICON_LC_SUN, .name = "Light", .primary = true},
    Component{.key = "mesh_renderer", .glyph = ICON_LC_BOX, .name = "Mesh", .primary = true},
    Component{.key = "skinned_renderer", .glyph = ICON_LC_PAW_PRINT, .name = "Animated model", .primary = true},
    Component{.key = "director", .glyph = ICON_LC_CLAPPERBOARD, .name = "Timeline or camera path"},
    Component{.key = "animator", .glyph = ICON_LC_ACTIVITY, .name = "Animation"},
    Component{.key = "position_constraint", .glyph = ICON_LC_LINK, .name = "Follows another object"},
    Component{.key = "aim_constraint", .glyph = ICON_LC_TARGET, .name = "Turns towards another object"},
    Component{.key = "hinge", .glyph = ICON_LC_ROTATE_CW, .name = "Hinge"},
};
constexpr Component GROUP{.key = "", .glyph = FOLDER, .name = "Group"};
constexpr Component BAKED{.key = "", .glyph = ICON_LC_STAMP, .name = "Baked lighting: locked"};
constexpr char SEARCH[] = ICON_LC_SEARCH " Search";

// An unknown component borrows its name from the scene.
inline Component
component(const std::string& key) {
    const auto found = std::ranges::find(COMPONENTS, key, &Component::key);
    return found == COMPONENTS.end() ? Component{.key = key, .glyph = ICON_LC_COMPONENT, .name = key.c_str()} : *found;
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
    switch (kind) {
        case project::AssetKind::Scene: return ICON_LC_CLAPPERBOARD;
        case project::AssetKind::Import: return ICON_LC_FILE_INPUT;
        case project::AssetKind::Source: return ICON_LC_BOX;
        case project::AssetKind::Texture: return ICON_LC_IMAGE;
        case project::AssetKind::Animation:
        case project::AssetKind::Keys: return ICON_LC_SPLINE;
        case project::AssetKind::Probes: return ICON_LC_LIGHTBULB;
        case project::AssetKind::Pack: return ICON_LC_PACKAGE;
        case project::AssetKind::Recording: return ICON_LC_CIRCLE_DOT;
        case project::AssetKind::Other: return ICON_LC_FILE;
    }
    return ICON_LC_FILE;
}

} // namespace icon

// The panel the window shows without a project: no dock window, so no title,
// but the ID its buttons and lists sit under.
constexpr const char START_PANEL[] = "Start panel";

// The strings `parts`, one after another, as one string.
template <size_t... N>
consteval std::array<char, (N + ...) - sizeof...(N) + 1>
joined(const char (&... parts)[N]) {
    std::array<char, (N + ...) - sizeof...(N) + 1> out{};
    size_t at = 0;
    const auto append = [&](const auto& part) {
        for (size_t i = 0; part[i] != '\0'; i++) {
            out[at++] = part[i];
        }
    };
    (append(parts), ...);
    return out;
}

// `icon`, a space and `text`, as one label.
template <size_t I, size_t T>
consteval auto
labeled(const char (&icon)[I], const char (&text)[T]) {
    return joined(icon, " ", text);
}

// A window's title or a button's label: `icon` and `name`, then ###`name`.
// ImGui hashes only what follows ###, so the ID, which docks a window and
// which a story's //name ref finds, is the one `name` alone has.
template <size_t I, size_t N>
consteval auto
titled(const char (&icon)[I], const char (&name)[N]) {
    return joined(icon, " ", name, "###", name);
}

// A window: its icon, its name, which is its ID, and its title, built from both.
template <size_t I, size_t N> struct WindowId {
    const char (&icon)[I];
    const char (&name)[N];
    decltype(titled(std::declval<const char (&)[I]>(), std::declval<const char (&)[N]>())) title;
};

template <size_t I, size_t N>
consteval WindowId<I, N>
window_id(const char (&icon)[I], const char (&name)[N]) {
    return {icon, name, titled(icon, name)};
}

constexpr auto VIEWPORT = window_id(ICON_LC_VIEW, "Viewport");
constexpr auto SCENE = window_id(ICON_LC_BOX, "Scene");
constexpr auto OUTLINER = window_id(ICON_LC_LIST_TREE, "Outliner");
constexpr auto INSPECTOR = window_id(ICON_LC_SLIDERS_HORIZONTAL, "Inspector");
constexpr auto DEBUGGER = window_id(ICON_LC_BUG, "Frame debugger");
constexpr auto TIMELINE = window_id(ICON_LC_CHART_GANTT, "Timeline");
constexpr auto CURVES = window_id(ICON_LC_CHART_SPLINE, "Curves");
constexpr auto CONSOLE = window_id(ICON_LC_SQUARE_TERMINAL, "Console");
constexpr auto PACKAGES = window_id(ICON_LC_PACKAGE, "Packages");
constexpr auto PROJECT = window_id(ICON_LC_FOLDER_TREE, "Project");
constexpr auto ABOUT = window_id(ICON_LC_INFO, "About");
constexpr auto DEMO_PROJECT = window_id(ICON_LC_CLAPPERBOARD, "Demo project");
constexpr auto NEW_PROJECT = window_id(ICON_LC_FOLDER_PLUS, "New project");
constexpr auto DELETE_FILE = window_id(ICON_LC_TRASH_2, "Delete file");
constexpr auto SAVING = window_id(ICON_LC_SAVE, "Saving");

} // namespace loupe::window
