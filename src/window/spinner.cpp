#include "window/spinner.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include "imgui.h"
#include "window/flow.hpp"

namespace loupe::window {

namespace {

// UTF-8's three-byte form for U+2800 to U+28FF: E2, then A0 plus the cell's
// top two bits, then 80 plus its low six.
constexpr uint8_t LEAD = 0xE2;
constexpr uint8_t SECOND = 0xA0;
constexpr uint8_t CONTINUATION = 0x80;
constexpr unsigned LOW_BITS = 6;
constexpr uint8_t LOW_MASK = 0x3F;
constexpr double SHOW_S = 0.5;
constexpr double SHOW_SECONDS_S = 3;
constexpr int MS_PER_SECOND = 1000;
constexpr int PERCENT = 100;

} // namespace

std::string
spinner_frame(int64_t ms) {
    const uint8_t cell = SPINNER_CELLS.at(static_cast<size_t>(ms / SPINNER_FRAME_MS) % SPINNER_CELLS.size());
    return {static_cast<char>(LEAD), static_cast<char>(SECOND | (cell >> LOW_BITS)),
            static_cast<char>(CONTINUATION | (cell & LOW_MASK))};
}

WaitNotice
wait_notice(std::string_view label, double elapsed_s, std::optional<float> fraction) {
    if (elapsed_s < SHOW_S) {
        return {};
    }
    const auto ms = static_cast<int64_t>(elapsed_s * MS_PER_SECOND);
    auto text = fraction ? std::format("{}  {}%", label, static_cast<int>(*fraction * PERCENT))
                         : std::format("{} {}", spinner_frame(ms), label);
    if (elapsed_s >= SHOW_SECONDS_S) {
        text += std::format("  {} s", ms / MS_PER_SECOND);
    }
    return {.text = std::move(text), .fraction = fraction};
}

bool
draw_wait_notice(const WaitNotice& notice, bool cancel, float width) {
    if (notice.text.empty()) {
        return false;
    }
    if (notice.fraction) {
        const float space =
            ImGui::GetContentRegionAvail().x - (cancel ? button_width("Cancel") + ImGui::GetStyle().ItemSpacing.x : 0);
        const float wanted = width > 0 ? width : text_width(notice.text.c_str()) + ImGui::GetFrameHeight();
        const float size = std::min(wanted, std::max(space, ImGui::GetFrameHeight()));
        ImGui::PushStyleColor(ImGuiCol_PlotHistogram, ImGui::GetStyleColorVec4(ImGuiCol_ButtonActive));
        ImGui::ProgressBar(*notice.fraction, ImVec2(size, ImGui::GetFrameHeight()), notice.text.c_str());
        ImGui::PopStyleColor();
    } else {
        if (cancel) {
            ImGui::AlignTextToFramePadding();
        }
        ImGui::TextWrapped("%s", notice.text.c_str());
    }
    if (!cancel) {
        return false;
    }
    flow(button_width("Cancel"));
    return ImGui::Button("Cancel");
}

} // namespace loupe::window
