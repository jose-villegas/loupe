// The icons the panels draw, Lucide's (assets/fonts/lucide.ttf, merged into
// every face by load_fonts()), named by what they stand for: the one file that
// names a glyph, so no panel writes a codepoint or a Lucide name.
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

// `icon`, a space and `text`, as one label.
template <size_t I, size_t T>
consteval std::array<char, I + T>
labeled(const char (&icon)[I], const char (&text)[T]) {
    std::array<char, I + T> out{};
    size_t at = 0;
    for (size_t i = 0; i + 1 < I; i++) {
        out[at++] = icon[i];
    }
    out[at++] = ' ';
    for (size_t i = 0; i + 1 < T; i++) {
        out[at++] = text[i];
    }
    return out;
}

// A window's title: `icon` and `name`, then ###`name`. ImGui hashes only what
// follows ###, so the window's ID, which docks it and which a story's //name
// ref finds, is the one a window named `name` alone has.
template <size_t I, size_t N>
consteval std::array<char, I + (2 * N) + 2>
titled(const char (&icon)[I], const char (&name)[N]) {
    constexpr char ID[] = "###";
    std::array<char, I + (2 * N) + 2> out{};
    const std::array<char, I + N> shown = labeled(icon, name);
    size_t at = 0;
    for (size_t i = 0; i + 1 < shown.size(); i++) {
        out[at++] = shown[i];
    }
    for (size_t i = 0; i + 1 < sizeof ID; i++) {
        out[at++] = ID[i];
    }
    for (size_t i = 0; i + 1 < N; i++) {
        out[at++] = name[i];
    }
    return out;
}

// The dock windows' titles.
namespace title {

constexpr auto VIEWPORT = titled(icon::VIEWPORT, "Viewport");
constexpr auto OUTLINER = titled(icon::OUTLINER, "Outliner");
constexpr auto INSPECTOR = titled(icon::INSPECTOR, "Inspector");
constexpr auto DEBUGGER = titled(icon::DEBUGGER, "Frame debugger");
constexpr auto CONSOLE = titled(icon::CONSOLE, "Console");
constexpr auto PROJECT = titled(icon::PROJECT, "Project");
constexpr auto ABOUT = titled(icon::ABOUT, "About");

} // namespace title

} // namespace loupe::window
