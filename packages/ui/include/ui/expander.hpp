// A row, and a panel a row opens: the row is its header, with what it holds in
// a card under it.
#pragma once

#include <functional>
#include <string>

#include "imgui.h"

namespace loupe::ui {

struct RowText {
    std::string label;  // its ImGui label, cut where it does not fit
    std::string detail; // at the right
    std::string tip;
    ImU32 detail_colour = 0; // zero uses the disabled text colour
    std::string detail_tip = {};
};

// Greyed text over the last item, at its right.
void at_right(const std::string& text);
// True when the row was clicked. `mark` stands before its label.
bool draw_row(const RowText& text, bool picked, const std::string& mark = "");

// What was done to an expander this tick.
struct ExpanderAsk {
    bool clicked = false, worked_on = false;
};

// The panel, `content` drawn in it while `open`; `content` is true when it was worked on.
// Without content it is a heading without a triangle.
ExpanderAsk draw_expander(const RowText& header, bool open, bool picked, const std::function<bool()>& content);

} // namespace loupe::ui
