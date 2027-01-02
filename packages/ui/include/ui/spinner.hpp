// Draws an animated braille cell without loading a braille font.
#pragma once

#include <cstdint>

#include "imgui.h"

namespace loupe::ui {

// The raised dots in the braille cell at elapsed_ms; bit zero is dot one.
uint8_t spinner_cell(int64_t elapsed_ms);
// The width reserved for the spinner, and its dots at the start of a line of text.
float spinner_width();
void draw_spinner(ImDrawList& draw, int64_t elapsed_ms, ImVec2 text_at, ImU32 colour);

} // namespace loupe::ui
