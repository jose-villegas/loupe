#include "window/flow.hpp"

#include <algorithm>

#include "imgui.h"
#include "imgui_internal.h"

namespace loupe::window {

Modal
begin_modal(const char* title) {
    if (!ImGui::IsPopupOpen(title)) {
        return Modal::Closed;
    }
    bool open = true;
    if (!ImGui::BeginPopupModal(title, &open, ImGuiWindowFlags_AlwaysAutoResize)) {
        return open ? Modal::Closed : Modal::Dismissed;
    }
    if (!ImGui::GetIO().WantTextInput && ImGui::IsKeyPressed(ImGuiKey_Escape, false)) {
        // About closes before the panels read their keys.
        ImGui::SetKeyOwner(ImGuiKey_Escape, ImGui::GetCurrentWindow()->ID, ImGuiInputFlags_LockUntilRelease);
        ImGui::CloseCurrentPopup();
        ImGui::EndPopup();
        return Modal::Dismissed;
    }
    return Modal::Open;
}

bool
clear_selection_key() {
    return !ImGui::GetIO().WantTextInput && ImGui::GetTopMostPopupModal() == nullptr
           && ImGui::IsKeyPressed(ImGuiKey_Escape, false);
}

void
flow(float width) {
    // Past the last item the cursor starts the next line, so it and the room
    // left there span the panel's content, whatever its scrollbar. SameLine
    // puts the next item where the last one ended (CursorPosPrevLine), which
    // for a wrapped or framed item is not its rectangle's right edge.
    const float right = ImGui::GetCursorScreenPos().x + ImGui::GetContentRegionAvail().x;
    const float beside = ImGui::GetCurrentWindow()->DC.CursorPosPrevLine.x + ImGui::GetStyle().ItemSpacing.x;
    if (beside + width <= right) {
        ImGui::SameLine();
    }
}

float
button_width(const char* label) {
    return ImGui::CalcTextSize(label, nullptr, true).x + (ImGui::GetStyle().FramePadding.x * 2);
}

float
check_width(const char* label) {
    return ImGui::GetFrameHeight() + ImGui::GetStyle().ItemInnerSpacing.x + ImGui::CalcTextSize(label, nullptr, true).x;
}

float
text_width(const char* text) {
    return ImGui::CalcTextSize(text).x;
}

std::string
cut_to(const std::string& text, float width) {
    if (text_width(text.c_str()) <= width) {
        return text;
    }
    constexpr const char CUT[] = "...";
    const char* end = text.c_str();
    ImGui::GetFont()->CalcTextSizeA(ImGui::GetFontSize(), std::max(width - text_width(CUT), 0.0F), 0, text.c_str(),
                                    text.c_str() + text.size(), &end);
    return std::string(text.c_str(), end) + CUT;
}

std::string
label_of(std::string text) {
    for (size_t at = text.find("##"); at != std::string::npos; at = text.find("##", at + 1)) {
        text.insert(at + 1, "\\");
    }
    return text;
}

void
hint(const char* text) {
    ImGui::PushStyleColor(ImGuiCol_Text, ImGui::GetStyleColorVec4(ImGuiCol_TextDisabled));
    ImGui::TextWrapped("%s", text);
    ImGui::PopStyleColor();
}

} // namespace loupe::window
