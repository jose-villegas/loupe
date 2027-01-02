// Dialogs and the layout of controls and labels.
#include "ui/flow.hpp"

#include <algorithm>

#include "imgui.h"
#include "imgui_internal.h"
#include "ui/icons.hpp"
#include "ui/message.hpp"
#include "ui/theme.hpp"

namespace loupe::ui {

namespace {

constexpr float ICON_SCALE = 2.8F;

struct DialogIcon {
    const char* glyph = nullptr;
    const char* name = nullptr;
    ImVec4 colour = {};
};

DialogIcon
dialog_icon(MessageType type, const char* name) {
    const auto style = message_style(type);
    return {.glyph = style.glyph, .name = name, .colour = style.colour};
}

DialogIcon
dialog_icon(DialogType type) {
    switch (type) {
        case DialogType::Error: return dialog_icon(MessageType::Error, "error icon");
        case DialogType::Warning: return dialog_icon(MessageType::Warning, "warning icon");
        case DialogType::Success: return {.glyph = icon::VALID, .name = "success icon", .colour = VALID_COLOUR};
        case DialogType::Information: return {.glyph = icon::INFO, .name = "information icon", .colour = INFO_COLOUR};
        case DialogType::None: return {};
    }
    return {};
}

void
draw_dialog_icon(const DialogIcon& icon, ImTextureData* logo) {
    const float size = ImGui::GetFontSize() * ICON_SCALE;
    if (logo != nullptr) {
        ImGui::Image(logo->GetTexRef(), {size, size});
    } else {
        ImGui::PushFont(nullptr, ImGui::GetStyle().FontSizeBase * ICON_SCALE);
        ImGui::PushStyleColor(ImGuiCol_Text, icon.colour);
        ImGui::TextUnformatted(icon.glyph);
        ImGui::PopStyleColor();
        ImGui::PopFont();
    }
    ImGui::ItemAdd({ImGui::GetItemRectMin(), ImGui::GetItemRectMax()},
                   ImGui::GetID(logo != nullptr ? "Loupe logo" : icon.name), nullptr, ImGuiItemFlags_NoNav);
    ImGui::SameLine(0, ImGui::GetStyle().ItemSpacing.x * 2);
}

} // namespace

Modal
begin_modal(const char* title, DialogType type, ImTextureData* logo) {
    if (!ImGui::IsPopupOpen(title)) {
        return Modal::Closed;
    }
    const ImGuiStyle& style = ImGui::GetStyle();
    const float pad = style.WindowPadding.x + (2 * style.ItemSpacing.x);
    ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, {pad, pad});
    bool open = true;
    const bool shown = ImGui::BeginPopupModal(title, &open, ImGuiWindowFlags_AlwaysAutoResize);
    ImGui::PopStyleVar();
    if (!shown) {
        return open ? Modal::Closed : Modal::Dismissed;
    }
    if (!ImGui::GetIO().WantTextInput && ImGui::IsKeyPressed(ImGuiKey_Escape, false)) {
        // Keep Escape from reaching the panels.
        ImGui::SetKeyOwner(ImGuiKey_Escape, ImGui::GetCurrentWindow()->ID, ImGuiInputFlags_LockUntilRelease);
        ImGui::CloseCurrentPopup();
        ImGui::EndPopup();
        return Modal::Dismissed;
    }
    ImGui::BeginGroup();
    const DialogIcon icon = dialog_icon(type);
    if (icon.glyph != nullptr || logo != nullptr) {
        draw_dialog_icon(icon, logo);
    }
    ImGui::BeginGroup();
    return Modal::Open;
}

void
modal_message(const char* text, float width) {
    const float height = ImGui::CalcTextSize(text, nullptr, false, width).y;
    // The Lucide mark sits a little below the middle of its line box.
    constexpr float ICON_CENTRE = 0.56F;
    const float centre = ImGui::GetFontSize() * ICON_SCALE * ICON_CENTRE;
    ImGui::SetCursorPosY(ImGui::GetCursorPosY() + std::max(0.0F, centre - (height / 2)));
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + width);
    ImGui::TextUnformatted(text);
    ImGui::PopTextWrapPos();
}

void
message_box(DialogType type, std::string_view text) {
    const DialogIcon icon = dialog_icon(type);
    if (text.empty() || icon.glyph == nullptr) {
        return;
    }
    constexpr float FILL_ALPHA = 0.12F;
    constexpr float EDGE_ALPHA = 0.55F;
    const ImGuiStyle& style = ImGui::GetStyle();
    const ImVec2 pad = style.FramePadding;
    const ImVec2 at = ImGui::GetCursorScreenPos();
    const float width = ImGui::GetContentRegionAvail().x;
    const float icon_width = ImGui::CalcTextSize(icon.glyph).x;
    const float inset = pad.x + icon_width + style.ItemInnerSpacing.x;
    const float wrap = std::max(1.0F, width - inset - pad.x);
    const char* const begin = text.data();
    const char* const end = begin + text.size();
    const float body = ImGui::CalcTextSize(begin, end, false, wrap).y;
    const float height = std::max(body, ImGui::GetTextLineHeight()) + 2 * pad.y;
    ImGui::Dummy({width, height});
    const ImVec2 bottom{at.x + width, at.y + height};
    ImDrawList& draw = *ImGui::GetWindowDrawList();
    ImVec4 tint = icon.colour;
    tint.w *= FILL_ALPHA;
    draw.AddRectFilled(at, bottom, ImGui::GetColorU32(tint), style.FrameRounding);
    tint.w = icon.colour.w * EDGE_ALPHA;
    draw.AddRect(at, bottom, ImGui::GetColorU32(tint), style.FrameRounding, style.FontScaleDpi);
    draw.PushClipRect(at, bottom, true);
    ImGui::PushStyleColor(ImGuiCol_Text, icon.colour);
    ImGui::RenderText({at.x + pad.x, at.y + pad.y}, icon.glyph);
    ImGui::PopStyleColor();
    ImGui::RenderTextWrapped({at.x + inset, at.y + pad.y}, begin, end, wrap);
    draw.PopClipRect();
}

void
modal_actions(std::initializer_list<const char*> labels) {
    ImGui::EndGroup();
    ImGui::EndGroup();
    float width = 0;
    const float gap = ImGui::GetStyle().ItemSpacing.x;
    for (const char* label : labels) {
        width += button_width(label) + gap;
    }
    const float left = ImGui::GetCursorScreenPos().x;
    constexpr float MIN_WIDTH = 18.0F;
    const float right = std::max(ImGui::GetItemRectMax().x, left + MIN_WIDTH * ImGui::GetFontSize());
    ImGui::Spacing();
    ImGui::SetCursorPosX(ImGui::GetCursorPosX() + std::max(0.0F, right - left - width + gap));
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

} // namespace loupe::ui
