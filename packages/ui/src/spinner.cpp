// The braille spinner's ten cells, drawn as pixel-aligned dots.
#include "ui/spinner.hpp"

#include <algorithm>
#include <array>
#include <cmath>

namespace loupe::ui {

namespace {

constexpr std::array<uint8_t, 10> CELLS = {0x0B, 0x19, 0x39, 0x38, 0x3C, 0x34, 0x26, 0x27, 0x07, 0x0F};
constexpr int64_t FRAME_MS = 80;

} // namespace

uint8_t
spinner_cell(int64_t elapsed_ms) {
    const auto frame = static_cast<size_t>(std::max(int64_t{0}, elapsed_ms) / FRAME_MS);
    return CELLS.at(frame % CELLS.size());
}

float
spinner_width() {
    return std::ceil(ImGui::GetFontSize() * 0.55F);
}

void
draw_spinner(ImDrawList& draw, int64_t elapsed_ms, ImVec2 text_at, ImU32 colour) {
    const auto& capital = *ImGui::GetFontBaked()->FindGlyph('H');
    const float pitch = (capital.Y1 - capital.Y0) / 3.0F;
    const float side = std::max(1.0F, std::round(pitch * 0.56F));
    const float left = text_at.x + (spinner_width() - pitch - side) * 0.5F;
    const float top = text_at.y + capital.Y0 + (pitch - side) * 0.5F;
    const uint8_t cell = spinner_cell(elapsed_ms);
    for (unsigned dot = 0; dot < 6; ++dot) {
        if ((cell & (1U << dot)) != 0) {
            const unsigned column = dot / 3;
            const unsigned row = dot % 3;
            const float x = std::round(left + static_cast<float>(column) * pitch);
            const float y = std::round(top + static_cast<float>(row) * pitch);
            draw.AddRectFilled({x, y}, {x + side, y + side}, colour);
        }
    }
}

} // namespace loupe::ui
