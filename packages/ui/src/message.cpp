// Theme colours and backed message marks shared by the window's panels.
#include "ui/message.hpp"

#include <algorithm>

#include "imgui_internal.h"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/spinner.hpp"
#include "ui/theme.hpp"

namespace loupe::ui {

MessageStyle
message_style(MessageType type) {
    switch (type) {
        case MessageType::Warning: return {.glyph = icon::DIALOG_WARNING, .colour = WARNING_COLOUR};
        case MessageType::Error: return {.glyph = icon::DIALOG_ERROR, .colour = ERROR_COLOUR};
        case MessageType::Info: return {.glyph = icon::INFO, .colour = INFO_COLOUR};
    }
    return {.glyph = icon::INFO, .colour = INFO_COLOUR};
}

void
draw_message_mark(const MessageMark& mark, ImVec2 bottom_left, float max_width) {
    if (mark.text.empty() || max_width <= 0) {
        return;
    }
    const auto& layout = ImGui::GetStyle();
    const auto style = message_style(mark.type);
    const ImVec2 pad = layout.FramePadding;
    const float symbol = mark.spinner_ms ? spinner_width() : text_width(style.glyph);
    const float indent = symbol + layout.ItemInnerSpacing.x;
    const float words = text_width(mark.widest.empty() ? mark.text.c_str() : mark.widest.c_str());
    const float width = std::min(max_width, 2 * pad.x + indent + words);
    const float height = ImGui::GetFrameHeight();
    const ImVec2 at{bottom_left.x, bottom_left.y - height};
    const ImVec2 end{at.x + width, bottom_left.y};
    auto* draw = ImGui::GetWindowDrawList();
    draw->AddRectFilled(at, end, ImGui::GetColorU32(ImGuiCol_PopupBg), layout.FrameRounding);
    draw->PushClipRect(at, end, true);
    const ImVec2 text_at{at.x + pad.x, at.y + pad.y};
    const ImU32 ink = ImGui::GetColorU32(style.colour);
    if (mark.spinner_ms) {
        draw_spinner(*draw, *mark.spinner_ms, text_at, ink);
    } else {
        draw->AddText(text_at, ink, style.glyph);
    }
    const float right = end.x - pad.x;
    if (text_at.x + indent < right) {
        ImGui::RenderTextEllipsis(draw, {text_at.x + indent, text_at.y}, {right, end.y}, right, mark.text.c_str(),
                                  nullptr, nullptr);
    }
    draw->PopClipRect();
    if (!mark.tooltip.empty() && ImGui::IsWindowHovered() && ImGui::IsMouseHoveringRect(at, end)) {
        ImGui::SetTooltip("%s", mark.tooltip.c_str());
    }
}

} // namespace loupe::ui
