// The window's palette and the marks shared by the docked panels.
#pragma once

#include <array>

#include "imgui.h"
#include "project/project.hpp"

namespace loupe::window {

extern const ImVec4 ERROR_COLOUR, WARNING_COLOUR, VALID_COLOUR, INFO_COLOUR;
extern const ImU32 KEY_COLOUR, PICKED_KEY_COLOUR, NOW_COLOUR, MARKER_RIM, CURVE_COLOUR;
extern const ImU32 BLOCK_COLOUR, BLOCK_TEXT, ROW_COLOUR, SELECTED_ROW_COLOUR, HIDDEN;
extern const ImU32 MARK, SELECTED_MARK, MARK_DISC;
extern const ImU32 ZOOM_GRIP, ZOOM_ACTIVE;
extern const ImU32 CONTROL_OUTLINE, ROW_HOVER, SELECTED_ROW_HOVER;
extern const std::array<ImU32, 4> COMPONENT_COLOURS;

void apply_theme(float scale);
bool accent_button(const char* label);
// A square tool, or a wider button for a caption. The tooltip names the action.
bool tool_button(const char* label, const char* glyph, bool active = false, const char* tip = nullptr, float width = 0);
bool checkbox(const char* label, bool* value);
bool radio_button(const char* label, int* value, int choice);
ImVec4 file_colour(project::AssetKind kind);
void begin_tree_row(bool selected);
void end_tree_row(bool selected);
bool selectable_row(const char* label, bool selected, ImVec2 size = {});
float playhead_width();
void panel_frames();
void curve_marks(ImGuiID graph);

} // namespace loupe::window
