#include "window/name_field.hpp"

#include <algorithm>
#include <utility>

#include "imgui.h"
// After imgui.h, whose types its header uses without including it.
#include "imgui_internal.h"

namespace loupe::window {

namespace {

// The field is at least this many of the font's heights wide.
constexpr float NARROWEST = 4.0F;

} // namespace

void
edit_name(NameField& field, const std::string& name) {
    field = {.take_keys = true, .text = {}};
    name.copy(field.text.data(), field.text.size() - 1);
}

NameDone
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
    const bool entered = ImGui::InputText("##Name", field.text.data(), field.text.size(),
                                          ImGuiInputTextFlags_EnterReturnsTrue | ImGuiInputTextFlags_AutoSelectAll);
    ImGui::PopID();
    ImGui::PopStyleVar();
    const bool ended = entered || ImGui::IsItemDeactivated();
    if (!after.empty()) {
        ImGui::SameLine(0.0F, style.ItemInnerSpacing.x);
        ImGui::TextDisabled("%s", after.c_str());
    }
    if (!ended) {
        return NameDone::No;
    }
    if (ImGui::IsKeyPressed(ImGuiKey_Escape, false) || was == field.text.data()) {
        return NameDone::Dropped;
    }
    return entered ? NameDone::Entered : NameDone::Left;
}

bool
rename_key() {
    return ImGui::IsWindowFocused(ImGuiFocusedFlags_ChildWindows) && !ImGui::GetIO().WantTextInput
           && ImGui::IsKeyPressed(ImGuiKey_F2, false);
}

} // namespace loupe::window
