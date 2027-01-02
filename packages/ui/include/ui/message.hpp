// Theme styles and compact, backed marks for information, warnings and errors.
#pragma once

#include <cstdint>
#include <optional>
#include <string>

#include "imgui.h"

namespace loupe::ui {

enum class MessageType : uint8_t { Info, Warning, Error };

struct MessageStyle {
    const char* glyph = nullptr;
    ImVec4 colour = {};
};

MessageStyle message_style(MessageType type);

struct MessageMark {
    MessageType type;
    std::string text;
    std::string widest = {};
    std::string tooltip = {};
    std::optional<int64_t> spinner_ms = {};
};

// Draws a backed mark just above `bottom_left`, without moving its window's layout.
void draw_message_mark(const MessageMark& mark, ImVec2 bottom_left, float max_width);

} // namespace loupe::ui
