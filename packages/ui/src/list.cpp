// Foldable lists with scrolling rows and their fields.
#include "ui/list.hpp"

#include <algorithm>
#include <cfloat>
#include <format>

#include "imgui.h"
#include "imgui_internal.h"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"

namespace loupe::ui {

namespace {

// Under this many rows of room a list takes its whole height, and its panel scrolls instead of it.
constexpr float ROWS = 5.0F;

bool
draw_button(const ListButton& button, const char* glyph) {
    const std::string& tip = button.refusal.empty() ? button.tip : button.refusal;
    ImGui::BeginDisabled(!button.refusal.empty());
    // manual: data, the list's own + and -
    const bool pressed = tool_button(button.label, glyph, false, tip.c_str());
    ImGui::EndDisabled();
    return pressed;
}

// Entry `i`, a row or, where the list has fields, an expander.
ExpanderAsk
draw_entry(const List& list, size_t i, bool scroll_to) {
    const bool picked = list.picked == i;
    ImGui::BeginGroup();
    ExpanderAsk ask;
    if (list.fields) {
        ask = draw_expander(list.entry(i), list.open(i), picked, [&list, i] {
            ImGui::PushID(static_cast<int>(i));
            const bool worked_on = list.fields(i);
            ImGui::PopID();
            return worked_on;
        });
    } else {
        ask.clicked = draw_row(list.entry(i), picked);
    }
    ImGui::EndGroup();
    if (picked && scroll_to) {
        ImGui::ScrollToItem(ImGuiScrollFlags_KeepVisibleEdgeY);
    }
    return ask;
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
        const ImGuiID last = ImGui::GetID("picked");
        int picked = list.picked ? static_cast<int>(*list.picked) : -1;
        const bool moved = ImGui::GetStateStorage()->GetInt(last, -1) != picked;
        ImGui::PushOverrideID(ids);
        for (size_t i = 0; i < list.count; i++) {
            const ExpanderAsk done = draw_entry(list, i, moved);
            if (done.clicked) {
                clicked = i;
            }
            if (done.worked_on) {
                picked = static_cast<int>(i); // its field is under the mouse: no scrolling to it
            }
        }
        ImGui::GetStateStorage()->SetInt(last, picked);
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

} // namespace loupe::ui
