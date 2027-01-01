// Rows and the cards they open.
#include "ui/expander.hpp"

#include <algorithm>

#include "imgui.h"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"

namespace loupe::ui {

namespace {

void
right_text(const std::string& text, ImU32 colour) {
    if (text.empty()) {
        return;
    }
    const ImVec2 min = ImGui::GetItemRectMin(), max = ImGui::GetItemRectMax();
    const ImVec2 size = ImGui::CalcTextSize(text.c_str());
    ImGui::GetWindowDrawList()->AddText(
        {max.x - size.x - ImGui::GetStyle().FramePadding.x, (min.y + max.y - size.y) / 2},
        colour == 0 ? ImGui::GetColorU32(ImGuiCol_TextDisabled) : colour, text.c_str());
}

bool
row(const RowText& text, bool picked, const std::string& mark, ImGuiSelectableFlags flags) {
    const ImGuiStyle& style = ImGui::GetStyle();
    const float detail = text.detail.empty() ? 0 : text_width(text.detail.c_str()) + (2 * style.FramePadding.x);
    const float room = ImGui::GetContentRegionAvail().x - style.SelectableRounding - detail;
    const size_t id = text.label.find("##");
    const std::string shown = cut_to(mark + text.label.substr(0, id), std::max(room, 1.0F));
    const std::string label = shown + (id == std::string::npos ? "###" + text.label : text.label.substr(id));
    // manual: data, the list's entries
    const bool clicked = selectable_row(label.c_str(), picked, {}, flags);
    if (ImGui::IsItemHovered(ImGuiHoveredFlags_ForTooltip | ImGuiHoveredFlags_AllowWhenDisabled)) {
        const auto min = ImGui::GetItemRectMin();
        const auto max = ImGui::GetItemRectMax();
        const bool at_detail = !text.detail_tip.empty() && ImGui::IsMouseHoveringRect({max.x - detail, min.y}, max);
        const auto& tip = at_detail ? text.detail_tip : text.tip;
        if (!tip.empty()) {
            ImGui::SetTooltip("%s", tip.c_str());
        }
    }
    right_text(text.detail, text.detail_colour);
    return clicked;
}

} // namespace

void
at_right(const std::string& text) {
    right_text(text, 0);
}

bool
draw_row(const RowText& text, bool picked, const std::string& mark) {
    return row(text, picked, mark, ImGuiSelectableFlags_None);
}

ExpanderAsk
draw_expander(const RowText& header, bool open, bool picked, const std::function<bool()>& content) {
    if (!content) {
        ImGui::PushStyleColor(ImGuiCol_TextDisabled, ImGui::GetStyleColorVec4(ImGuiCol_Text));
        ImGui::PushStyleVar(ImGuiStyleVar_DisabledAlpha, 1.0F);
        row(header, false, {}, ImGuiSelectableFlags_Disabled);
        ImGui::PopStyleVar();
        ImGui::PopStyleColor();
        return {};
    }
    if (!open) {
        return {.clicked = draw_row(header, picked, std::string(icon::FOLDED) + " ")};
    }
    const ImGuiStyle& style = ImGui::GetStyle();
    ImDrawList& draw = *ImGui::GetWindowDrawList();
    // The card goes behind what is drawn on it, once its height is known.
    ImDrawListSplitter layers;
    layers.Split(&draw, 2);
    layers.SetCurrentChannel(&draw, 1);
    ExpanderAsk ask{.clicked = draw_row(header, picked, std::string(icon::UNFOLDED) + " ")};
    const ImVec2 min = ImGui::GetItemRectMin(), head = ImGui::GetItemRectMax();
    ImGui::Spacing();
    ask.worked_on = content();
    const ImVec2 max{head.x, ImGui::GetCursorScreenPos().y};
    layers.SetCurrentChannel(&draw, 0);
    const float rounding = style.SelectableRounding;
    draw.AddRectFilled(min, max, ImGui::GetColorU32(ImGuiCol_WindowBg), rounding);
    draw.AddRectFilled(min, head, picked ? SELECTED_ROW_COLOUR : ROW_HOVER, rounding, ImDrawFlags_RoundTop);
    draw.AddRect(min, max, ImGui::GetColorU32(ImGuiCol_TreeLines), rounding, style.FontScaleDpi);
    layers.Merge(&draw);
    ImGui::Spacing();
    return ask;
}

} // namespace loupe::ui
