// The icons the panels draw, Lucide's (assets/fonts/lucide.ttf, merged into
// every face by load_fonts()), named by what they stand for, and the labels
// built from them: the one file that names a glyph, so no panel writes a
// codepoint or a Lucide name.
#pragma once

#include <array>
#include <cstddef>

#include "IconsLucide.h"

namespace loupe::ui {

namespace icon {

// Folders, closed and open.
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
// An open and a folded row.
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
constexpr const char CHECK[] = ICON_LC_CHECK;
constexpr const char DOT[] = ICON_LC_DOT;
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

// Files, components and window titles.
constexpr const char SUN[] = ICON_LC_SUN;
constexpr const char BOX[] = ICON_LC_BOX;
constexpr const char PAW_PRINT[] = ICON_LC_PAW_PRINT;
constexpr const char ACTIVITY[] = ICON_LC_ACTIVITY;
constexpr const char LINK[] = ICON_LC_LINK;
constexpr const char TARGET[] = ICON_LC_TARGET;
constexpr const char ROTATE_CW[] = ICON_LC_ROTATE_CW;
constexpr const char STAMP[] = ICON_LC_STAMP;
constexpr const char COMPONENT[] = ICON_LC_COMPONENT;
constexpr const char FILE_INPUT[] = ICON_LC_FILE_INPUT;
constexpr const char SPLINE[] = ICON_LC_SPLINE;
constexpr const char LIGHTBULB[] = ICON_LC_LIGHTBULB;
constexpr const char PACKAGE[] = ICON_LC_PACKAGE;
constexpr const char FILE[] = ICON_LC_FILE;
constexpr const char VIEW[] = ICON_LC_VIEW;
constexpr const char LIST_TREE[] = ICON_LC_LIST_TREE;
constexpr const char SLIDERS_HORIZONTAL[] = ICON_LC_SLIDERS_HORIZONTAL;
constexpr const char BUG[] = ICON_LC_BUG;
constexpr const char CHART_GANTT[] = ICON_LC_CHART_GANTT;
constexpr const char CHART_SPLINE[] = ICON_LC_CHART_SPLINE;
constexpr const char SQUARE_TERMINAL[] = ICON_LC_SQUARE_TERMINAL;
constexpr const char FOLDER_TREE[] = ICON_LC_FOLDER_TREE;
constexpr const char TRASH_2[] = ICON_LC_TRASH_2;
constexpr char SEARCH[] = ICON_LC_SEARCH " Search";

// Dialog status marks.
constexpr const char DIALOG_ERROR[] = ICON_LC_CIRCLE_X;
constexpr const char DIALOG_WARNING[] = ICON_LC_TRIANGLE_ALERT;

} // namespace icon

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

} // namespace loupe::ui
