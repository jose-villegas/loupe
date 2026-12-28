#include "window/wait_notice.hpp"

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <format>
#include <utility>

#include "imgui_internal.h"
#include "window/flow.hpp"

namespace loupe::window {

namespace {

constexpr double SHOW_S = 0.5;
constexpr double SHOW_SECONDS_S = 3;
constexpr int PERCENT = 100;
// How long the segment takes to cross the bar.
constexpr double SWEEP_S = 1.6;
// The bar's least width in ems, so most labels share one width.
constexpr float LEAST_EMS = 20;
// A row's bar, in ems.
constexpr float ROW_EMS = 4;

void
draw_bar(const WaitNotice& notice, const ImVec2& size) {
    ImGui::PushStyleColor(ImGuiCol_PlotHistogram, ImGui::GetStyleColorVec4(ImGuiCol_ButtonActive));
    ImGui::ProgressBar(bar_fraction(notice), size, "");
    ImGui::PopStyleColor();
}

} // namespace

WaitNotice
wait_notice(std::string_view label, double elapsed_s, std::optional<float> fraction) {
    if (elapsed_s < SHOW_S) {
        return {};
    }
    auto text = std::string(label);
    if (fraction) {
        text += std::format("  {}%", static_cast<int>(*fraction * PERCENT));
    }
    if (elapsed_s >= SHOW_SECONDS_S) {
        text += std::format("  {} s", static_cast<int64_t>(elapsed_s));
    }
    return {.text = std::move(text),
            .widest = std::format("{}  100%  999 s", label),
            .fraction = fraction,
            .elapsed_s = elapsed_s};
}

float
bar_fraction(const WaitNotice& notice) {
    return notice.fraction.value_or(-static_cast<float>(std::fmod(notice.elapsed_s, SWEEP_S) / SWEEP_S));
}

ImVec2
wait_size(const WaitNotice& notice, bool cancel) {
    const ImVec2 pad = ImGui::GetStyle().FramePadding;
    const float words = std::max(text_width(notice.text.c_str()), text_width(notice.widest.c_str())) + (pad.x * 2);
    const float room = ImGui::GetContentRegionAvail().x;
    // Cancel goes beside the bar only where that leaves the words on one line.
    const float beside = room - (cancel ? button_width("Cancel") + ImGui::GetStyle().ItemSpacing.x : 0);
    const float width =
        std::max(std::min(std::max(words, ImGui::GetFontSize() * LEAST_EMS), beside >= words ? beside : room),
                 ImGui::GetFrameHeight());
    const float wrap = std::max(width - (pad.x * 2), 1.0F);
    const float tall = std::max(ImGui::CalcTextSize(notice.text.c_str(), nullptr, false, wrap).y,
                                ImGui::CalcTextSize(notice.widest.c_str(), nullptr, false, wrap).y);
    return {width, tall + (pad.y * 2)};
}

bool
draw_wait_notice(const WaitNotice& notice, bool cancel, float width) {
    if (notice.text.empty()) {
        return false;
    }
    const ImVec2 pad = ImGui::GetStyle().FramePadding;
    const ImVec2 size = width > 0 ? ImVec2(width, ImGui::GetFrameHeight()) : wait_size(notice, cancel);
    draw_bar(notice, size);
    // ProgressBar's own words would move with the fill.
    const ImVec2 least = ImGui::GetItemRectMin(), most = ImGui::GetItemRectMax();
    const ImVec2 at(least.x + pad.x, least.y + pad.y);
    const float right = most.x - pad.x;
    if (width > 0) {
        ImGui::RenderTextEllipsis(ImGui::GetWindowDrawList(), at, ImVec2(right, most.y), right, notice.text.c_str(),
                                  nullptr, nullptr);
    } else {
        ImGui::GetWindowDrawList()->AddText(nullptr, 0, at, ImGui::GetColorU32(ImGuiCol_Text), notice.text.c_str(),
                                            nullptr, std::max(right - at.x, 1.0F));
    }
    if (!cancel) {
        return false;
    }
    flow(button_width("Cancel"));
    return ImGui::Button("Cancel");
}

void
draw_row_wait(const WaitNotice& notice) {
    if (notice.text.empty()) {
        return;
    }
    ImGui::SameLine();
    draw_bar(notice, ImVec2(ImGui::GetFontSize() * ROW_EMS, ImGui::GetTextLineHeight()));
    ImGui::SetItemTooltip("%s", notice.text.c_str());
}

} // namespace loupe::window
