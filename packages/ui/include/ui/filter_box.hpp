// A filter field across the panel.
#pragma once

struct ImGuiTextFilter;

namespace loupe::ui {

// Labelled Filter or with an inline hint: "a,b" keeps lines holding either and "-a" drops those holding a.
void filter_box(ImGuiTextFilter& filter, const char* hint = nullptr);

} // namespace loupe::ui
