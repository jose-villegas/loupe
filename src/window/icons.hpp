// The icons the panels draw, Lucide's (assets/fonts/lucide.ttf, merged into
// every face by load_fonts()), named by what they stand for, and the labels
// built from them: the one file that names a glyph, so no panel writes a
// codepoint or a Lucide name.
#pragma once

#include <array>
#include <cstddef>

#include "IconsLucide.h"
#include "project/project.hpp"

namespace loupe::window {

namespace icon {

// The dock windows'.
constexpr const char VIEWPORT[] = ICON_LC_VIEW;
constexpr const char OUTLINER[] = ICON_LC_LIST_TREE;
constexpr const char INSPECTOR[] = ICON_LC_SLIDERS_HORIZONTAL;
constexpr const char DEBUGGER[] = ICON_LC_BUG;
constexpr const char CONSOLE[] = ICON_LC_SQUARE_TERMINAL;
constexpr const char PACKAGES[] = ICON_LC_PACKAGE;
constexpr const char PROJECT[] = ICON_LC_FOLDER_TREE;
constexpr const char ABOUT[] = ICON_LC_INFO;
// The Project panel's folders, closed and open.
constexpr const char FOLDER[] = ICON_LC_FOLDER;
constexpr const char FOLDER_OPEN[] = ICON_LC_FOLDER_OPEN;
// The actions'.
constexpr const char OPEN[] = ICON_LC_FOLDER_OPEN;
constexpr const char SAVE[] = ICON_LC_SAVE;
constexpr const char UNDO[] = ICON_LC_UNDO_2;
constexpr const char REDO[] = ICON_LC_REDO_2;
constexpr const char PLAY[] = ICON_LC_PLAY;
constexpr const char PAUSE[] = ICON_LC_PAUSE;
constexpr const char STEP_BACK[] = ICON_LC_STEP_BACK;
constexpr const char STEP_FORWARD[] = ICON_LC_STEP_FORWARD;
constexpr const char ADD[] = ICON_LC_PLUS;
constexpr const char DELETE[] = ICON_LC_TRASH_2;
// A board's: listed, viewed live, recorded, frozen and stepped.
constexpr const char LIST_BOARDS[] = ICON_LC_REFRESH_CW;
constexpr const char VIEW_LIVE[] = ICON_LC_MONITOR_PLAY;
constexpr const char RECORD[] = ICON_LC_CIRCLE_DOT;
constexpr const char STOP[] = ICON_LC_SQUARE;
constexpr const char FREEZE[] = ICON_LC_SNOWFLAKE;
// The Inspector's validity line for an import: accepted, or refused.
constexpr const char VALID[] = ICON_LC_CIRCLE_CHECK;
constexpr const char INVALID[] = ICON_LC_CIRCLE_ALERT;
// Its note that the settings are read-only.
constexpr const char READ_ONLY[] = ICON_LC_LOCK;

// The Project panel's icon for a file of `kind`.
constexpr const char*
of(project::AssetKind kind) {
    switch (kind) {
        case project::AssetKind::Scene: return ICON_LC_CLAPPERBOARD;
        case project::AssetKind::Import: return ICON_LC_FILE_INPUT;
        case project::AssetKind::Source: return ICON_LC_BOX;
        case project::AssetKind::Texture: return ICON_LC_IMAGE;
        case project::AssetKind::Animation: return ICON_LC_SPLINE;
        case project::AssetKind::Probes: return ICON_LC_LIGHTBULB;
        case project::AssetKind::Pack: return ICON_LC_PACKAGE;
        case project::AssetKind::Recording: return ICON_LC_CIRCLE_DOT;
        case project::AssetKind::Other: return ICON_LC_FILE;
    }
    return ICON_LC_FILE;
}

} // namespace icon

// The windows' names, which are their IDs.
namespace name {

constexpr const char VIEWPORT[] = "Viewport";
constexpr const char OUTLINER[] = "Outliner";
constexpr const char INSPECTOR[] = "Inspector";
constexpr const char DEBUGGER[] = "Frame debugger";
constexpr const char CONSOLE[] = "Console";
constexpr const char PACKAGES[] = "Packages";
constexpr const char PROJECT[] = "Project";
constexpr const char ABOUT[] = "About";
// The panel the window shows without a project: no dock window, so no title,
// but the ID its buttons and lists sit under.
constexpr const char START[] = "Start panel";

} // namespace name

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

// The windows' titles.
namespace title {

constexpr auto VIEWPORT = titled(icon::VIEWPORT, name::VIEWPORT);
constexpr auto OUTLINER = titled(icon::OUTLINER, name::OUTLINER);
constexpr auto INSPECTOR = titled(icon::INSPECTOR, name::INSPECTOR);
constexpr auto DEBUGGER = titled(icon::DEBUGGER, name::DEBUGGER);
constexpr auto CONSOLE = titled(icon::CONSOLE, name::CONSOLE);
constexpr auto PACKAGES = titled(icon::PACKAGES, name::PACKAGES);
constexpr auto PROJECT = titled(icon::PROJECT, name::PROJECT);
constexpr auto ABOUT = titled(icon::ABOUT, name::ABOUT);

} // namespace title

} // namespace loupe::window
