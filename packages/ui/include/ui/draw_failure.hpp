// A failure's first line and tooltip.
#pragma once

#include <string>

namespace loupe::ui {

// The first line, highlighted unless an icon carries the colour; the rest in its tooltip.
void draw_failure(const std::string& line, const std::string& more, bool highlight = true);

} // namespace loupe::ui
