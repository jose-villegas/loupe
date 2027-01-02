// Checks message styles, the spinner's cadence and dots, and the mark's fixed layout.
#include <algorithm>
#include <array>
#include <bit>
#include <cmath>
#include <cstdlib>
#include <limits>
#include <string_view>

#include "checks.hpp"
#include "ui/fonts.hpp"
#include "ui/icons.hpp"
#include "ui/message.hpp"
#include "ui/spinner.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"

namespace {

using loupe::test::Tally;
using namespace loupe::ui;

float
mark_width(ImDrawList& draw, const WaitNotice& notice) {
    const int first = draw.VtxBuffer.Size;
    draw_message_mark({.type = MessageType::Info, .text = notice.text, .widest = notice.widest, .spinner_ms = 80},
                      {80, 120}, 300);
    float left = std::numeric_limits<float>::max(), right = 0;
    for (int i = first; i < draw.VtxBuffer.Size; ++i) {
        left = std::min(left, draw.VtxBuffer[i].pos.x);
        right = std::max(right, draw.VtxBuffer[i].pos.x);
    }
    return right - left;
}

void
draw_checks(Tally& check) {
    ImGui::CreateContext();
    auto& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = {640, 480};
    load_fonts();
    ImGui::NewFrame();
    ImGui::Begin("Message mark test");
    auto& draw = *ImGui::GetWindowDrawList();
    const ImVec2 cursor = ImGui::GetCursorScreenPos();
    const float short_width = mark_width(draw, wait_notice_at_once("Updating", 0));
    const float long_width = mark_width(draw, wait_notice_at_once("Updating", 348, 1));
    const ImVec2 after = ImGui::GetCursorScreenPos();
    check(short_width > 0 && short_width == long_width, "the backing width is fixed as seconds and progress appear");
    check(cursor.x == after.x && cursor.y == after.y, "the mark leaves the layout cursor alone");

    for (const float scale : {1.0F, 1.5F, 2.0F}) {
        ImGui::PushFont(nullptr, ImGui::GetStyle().FontSizeBase * scale);
        const int first = draw.VtxBuffer.Size;
        draw_spinner(draw, 0, {80.25F, 120.5F}, IM_COL32_WHITE);
        check(draw.VtxBuffer.Size - first == 4 * std::popcount(spinner_cell(0)), "one rectangle per raised dot");
        bool aligned = true;
        for (int i = first; i < draw.VtxBuffer.Size; ++i) {
            const ImVec2 at = draw.VtxBuffer[i].pos;
            aligned &= at.x == std::round(at.x) && at.y == std::round(at.y);
        }
        check(aligned, "spinner dots use whole pixels");
        ImGui::PopFont();
    }
    ImGui::End();
    ImGui::EndFrame();
    ImGui::DestroyContext();
}

} // namespace

int
main() {
    Tally check{.test = "message mark"};
    constexpr std::array<uint8_t, 10> cells{0x0B, 0x19, 0x39, 0x38, 0x3C, 0x34, 0x26, 0x27, 0x07, 0x0F};
    for (size_t i = 0; i < cells.size(); ++i) {
        const auto start = static_cast<int64_t>(i) * 80;
        check(spinner_cell(start) == cells.at(i) && spinner_cell(start + 79) == cells.at(i), "each cell holds 80 ms");
    }
    check(spinner_cell(800) == cells.front(), "the spinner loops");
    const auto style_is = [](MessageType type, std::string_view glyph, ImVec4 colour) {
        const auto style = message_style(type);
        return style.glyph == glyph
               && ImGui::ColorConvertFloat4ToU32(style.colour) == ImGui::ColorConvertFloat4ToU32(colour);
    };
    check(style_is(MessageType::Info, icon::INFO, INFO_COLOUR), "info uses the theme's information mark");
    check(style_is(MessageType::Warning, icon::DIALOG_WARNING, WARNING_COLOUR), "warning keeps its dialog mark");
    check(style_is(MessageType::Error, icon::DIALOG_ERROR, ERROR_COLOUR), "error keeps its dialog mark");
    draw_checks(check);
    return check.passed ? EXIT_SUCCESS : EXIT_FAILURE;
}
