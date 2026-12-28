// Rows of widgets that wrap at the panel's edge: each item after a row's first
// goes beside the last one when it fits, else starts the next line, so a row
// never runs past the panel, whatever its width or the labels' lengths.
#pragma once

#include <string>

namespace loupe::window {

// Puts the next item, `width` pixels wide, beside the last item when it fits
// before the panel's right edge, else on the next line.
void flow(float width);
// How wide ImGui draws a button labelled `label`.
float button_width(const char* label);
// How wide ImGui draws a checkbox or radio button labelled `label`.
float check_width(const char* label);
// How wide ImGui draws `text` as plain text.
float text_width(const char* text);
// `text`, its end cut for "..." when it is wider than `width`.
std::string cut_to(const std::string& text, float width);
// `text` from outside as a widget's label: ImGui takes what follows ## for an
// ID and hides it, so a folder "bundled##x" would read as "bundled".
std::string label_of(std::string text);
// `text` in the disabled colour, wrapped at the panel's edge.
void hint(const char* text);

} // namespace loupe::window
