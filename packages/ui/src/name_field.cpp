// A name field edited in place.
#include "ui/name_field.hpp"

#include <algorithm>
#include <utility>

#include "imgui.h"
// After imgui.h, whose types its header uses without including it.
#include "imgui_internal.h"

namespace loupe::ui {

namespace {

// The field is at least this many of the font's heights wide.
constexpr float NARROWEST = 4.0F;

// Whether a person is leaving the field, by a click or the menu one opened: a
// panel that opens meanwhile takes the keyboard too, and gives no name.
bool
left_by_hand() {
    const auto clicks = [](ImGuiMouseButton button) {
        return ImGui::IsMouseDown(button) || ImGui::IsMouseReleased(button);
    };
    return clicks(ImGuiMouseButton_Left) || clicks(ImGuiMouseButton_Right) || clicks(ImGuiMouseButton_Middle)
           || (ImGui::IsPopupOpen(nullptr, ImGuiPopupFlags_AnyPopup) && ImGui::GetTopMostPopupModal() == nullptr);
}

} // namespace

void
edit_name(NameField& field, const std::string& name) {
    field = {.take_keys = true, .active = false, .text = {}};
    name.copy(field.text.data(), field.text.size() - 1);
}

NameDone
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the name, then what stands behind it.
draw_name_field(NameField& field, const std::string& was, const std::string& after) {
    const ImGuiStyle& style = ImGui::GetStyle();
    const float behind = after.empty() ? 0.0F : ImGui::CalcTextSize(after.c_str()).x + style.ItemInnerSpacing.x;
    ImGui::SetNextItemWidth(std::max(ImGui::GetContentRegionAvail().x - behind, ImGui::GetFontSize() * NARROWEST));
    if (std::exchange(field.take_keys, false)) {
        ImGui::SetKeyboardFocusHere();
    }
    // No taller than the row it stands in.
    ImGui::PushStyleVar(ImGuiStyleVar_FramePadding, ImVec2(style.FramePadding.x, 0.0F));
    ImGui::PushOverrideID(ImGui::GetCurrentWindow()->ID);
    bool entered = ImGui::InputText("##Name", field.text.data(), field.text.size(),
                                    ImGuiInputTextFlags_EnterReturnsTrue | ImGuiInputTextFlags_AutoSelectAll);
    ImGui::PopID();
    ImGui::PopStyleVar();
    // ImGui does not say it was left when a menu opens with no item between the two.
    const bool active = ImGui::IsItemActive();
    const bool left = (std::exchange(field.active, active) && !active) || ImGui::IsItemDeactivated();
    if ((left || active) && ImGui::IsKeyChordPressed(ImGuiKey_Tab)) {
        ImGui::NavMoveRequestCancel(); // it gives the name, and goes to no other field
        entered = true;
    }
    const bool ended = entered || left;
    if (!after.empty()) {
        ImGui::SameLine(0.0F, style.ItemInnerSpacing.x);
        ImGui::TextDisabled("%s", after.c_str());
    }
    if (!ended) {
        return NameDone::No;
    }
    if (ImGui::IsKeyPressed(ImGuiKey_Escape, false)) {
        return NameDone::Dropped;
    }
    if (!entered && !left_by_hand()) {
        field.take_keys = ImGui::GetTopMostPopupModal() == nullptr;
        return NameDone::No;
    }
    if (was == field.text.data()) {
        return NameDone::Dropped;
    }
    return entered ? NameDone::Entered : NameDone::Left;
}

bool
rename_key() {
    return ImGui::IsWindowFocused(ImGuiFocusedFlags_ChildWindows) && !ImGui::GetIO().WantTextInput
           && ImGui::IsKeyPressed(ImGuiKey_F2, false);
}

} // namespace loupe::ui
