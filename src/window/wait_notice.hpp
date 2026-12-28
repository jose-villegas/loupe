// A wait as a bar with its words inside: filled to a known fraction, else with
// a segment moving through it. Both have one size and one place for the words,
// so a wait that becomes measurable changes in place.
#pragma once

#include <optional>
#include <string>
#include <string_view>

#include "imgui.h"

namespace loupe::window {

struct WaitNotice {
    std::string text;
    // The label with the longest percentage and seconds, which the bar keeps room for.
    std::string widest;
    std::optional<float> fraction;
    double elapsed_s = 0;
};

// An idle job (zero elapsed) and a brief wait draw nothing. Only measured
// work gets a percentage.
WaitNotice wait_notice(std::string_view label, double elapsed_s, std::optional<float> fraction = {});
// What the bar is filled to; negative while unmeasured, the moving segment's
// place in its sweep as ImGui::ProgressBar takes it.
float bar_fraction(const WaitNotice& notice);
// The bar's size at the cursor: its words wrap inside it in a narrow panel.
ImVec2 wait_size(const WaitNotice& notice, bool cancel = false);
// True if Cancel was pressed. A fixed width keeps the bar one line tall, so a
// trace's camera stays put; words past its end are cut with an ellipsis.
bool draw_wait_notice(const WaitNotice& notice, bool cancel = false, float width = 0);
// `notice`'s bar after the last item, for a row of a list: one line of text
// tall, its percentage beside it, or in it where the row has no room, all its
// words the tooltip. True if Cancel was pressed.
bool draw_row_wait(const WaitNotice& notice, bool cancel = false);

} // namespace loupe::window
