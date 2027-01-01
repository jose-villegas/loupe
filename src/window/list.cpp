#include "window/list.hpp"

#include <algorithm>
#include <cfloat>
#include <format>
#include <utility>

#include "imgui.h"
#include "imgui_internal.h"
#include "window/flow.hpp"
#include "window/icons.hpp"
#include "window/theme.hpp"

namespace loupe::window {

namespace {

// Under this many rows of room a list takes its whole height, and its panel scrolls instead of it.
constexpr float ROWS = 5.0F;

// Greyed text over the last item, at its right.
void
at_right(const std::string& text) {
    const ImVec2 min = ImGui::GetItemRectMin(), max = ImGui::GetItemRectMax();
    const ImVec2 size = ImGui::CalcTextSize(text.c_str());
    ImGui::GetWindowDrawList()->AddText(
        {max.x - size.x - ImGui::GetStyle().FramePadding.x, (min.y + max.y - size.y) / 2},
        ImGui::GetColorU32(ImGuiCol_TextDisabled), text.c_str());
}

bool
draw_row(const ListEntry& entry, bool picked) {
    const ImGuiStyle& style = ImGui::GetStyle();
    const float detail = entry.detail.empty() ? 0 : text_width(entry.detail.c_str()) + (2 * style.FramePadding.x);
    const float room = ImGui::GetContentRegionAvail().x - style.SelectableRounding - detail;
    const size_t id = entry.label.find("##");
    const std::string shown = cut_to(entry.label.substr(0, id), std::max(room, 1.0F));
    const std::string label = shown + (id == std::string::npos ? "###" + entry.label : entry.label.substr(id));
    // manual: data, the list's entries
    const bool clicked = selectable_row(label.c_str(), picked);
    if (!entry.tip.empty()) {
        ImGui::SetItemTooltip("%s", entry.tip.c_str());
    }
    at_right(entry.detail);
    return clicked;
}

bool
draw_button(const ListButton& button, const char* glyph) {
    const std::string& tip = button.refusal.empty() ? button.tip : button.refusal;
    ImGui::BeginDisabled(!button.refusal.empty());
    // manual: data, the list's own + and -
    const bool pressed = tool_button(button.label, glyph, false, tip.c_str());
    ImGui::EndDisabled();
    return pressed;
}

// Entry `i`'s row, with its fields under it when it is the picked one; true when it was clicked.
bool
draw_entry(const List& list, size_t i, bool scroll_to) {
    const bool picked = list.picked == i;
    ImGui::BeginGroup();
    const bool clicked = draw_row(list.entry(i), picked);
    if (picked && list.fields) {
        list.fields();
    }
    ImGui::EndGroup();
    if (picked && scroll_to) {
        ImGui::ScrollToItem(ImGuiScrollFlags_KeepVisibleEdgeY);
    }
    return clicked;
}

// The entries, in a box that scrolls once it is long and its panel has room. One newly picked is scrolled to, its fields with it.
std::optional<size_t>
draw_entries(const List& list) {
    std::optional<size_t> clicked;
    const ImGuiWindow* panel = ImGui::GetCurrentWindow();
    const ImGuiStyle& style = ImGui::GetStyle();
    // The foot, and a line of status under the list: with those in sight the panel needs no scrollbar of its own.
    const float foot =
        ImGui::GetFrameHeight() + ImGui::GetTextLineHeight() + (4 * style.ItemSpacing.y) + style.WindowPadding.y;
    const float room = panel->InnerRect.Max.y - ImGui::GetCursorScreenPos().y - panel->Scroll.y - foot;
    const float most = room < ROWS * ImGui::GetTextLineHeightWithSpacing() ? FLT_MAX : room;
    // Rows and fields keep the ids they would have in the panel itself.
    const ImGuiID ids = panel->IDStack.back();
    ImGui::PushStyleColor(ImGuiCol_ChildBg, ROW_COLOUR);
    ImGui::SetNextWindowSizeConstraints({0, 0}, {FLT_MAX, most});
    ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, {style.ItemInnerSpacing.x, style.WindowPadding.y});
    const std::string box = std::format("{} rows", list.name);
    const bool drawn =
        ImGui::BeginChild(box.c_str(), {0, 0}, ImGuiChildFlags_AutoResizeY | ImGuiChildFlags_AlwaysUseWindowPadding);
    ImGui::PopStyleVar();
    if (drawn) {
        int* const last = ImGui::GetStateStorage()->GetIntRef(ImGui::GetID("picked"), -1);
        const int picked = list.picked ? static_cast<int>(*list.picked) : -1;
        const bool moved = std::exchange(*last, picked) != picked;
        ImGui::PushOverrideID(ids);
        for (size_t i = 0; i < list.count; i++) {
            if (draw_entry(list, i, moved)) {
                clicked = i;
            }
        }
        if (list.count == 0) {
            hint(list.empty);
        }
        ImGui::PopID();
    }
    ImGui::EndChild();
    ImGui::PopStyleColor();
    return clicked;
}

} // namespace

ListAsk
draw_list(FoldedLists& folded, const List& list) {
    ListAsk ask;
    const bool open = !folded.contains(list.name);
    const std::string header = std::format("{} {}###{}", open ? icon::UNFOLDED : icon::FOLDED, list.name, list.name);
    ImGui::Spacing();
    // manual: data, the list's name
    if (ImGui::Selectable(header.c_str())) {
        if (open) {
            folded.insert(list.name);
        } else {
            folded.erase(list.name);
        }
    }
    at_right(std::to_string(list.count));
    if (!open) {
        return ask;
    }
    ask.clicked = draw_entries(list);
    if (!list.add || !list.remove) {
        return ask;
    }
    const float gap = ImGui::GetStyle().FramePadding.y;
    const float width = (2 * ImGui::GetFrameHeight()) + gap;
    ImGui::SetCursorPosX(ImGui::GetCursorPosX() + std::max(0.0F, ImGui::GetContentRegionAvail().x - width));
    ask.add = draw_button(*list.add, icon::ADD);
    ImGui::SameLine(0, gap);
    ask.remove = draw_button(*list.remove, icon::REMOVE);
    return ask;
}

} // namespace loupe::window
