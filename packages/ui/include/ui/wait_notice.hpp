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
// wait_notice() without the brief wait's grace: for a bar in the place of what
// the work brings, which would be empty until then.
WaitNotice wait_notice_at_once(std::string_view label, double elapsed_s, std::optional<float> fraction = {});
// What the bar is filled to; negative while unmeasured, the moving segment's
// place in its sweep as ImGui::ProgressBar takes it.
float bar_fraction(const WaitNotice& notice);
// The bar's size at the cursor: its words wrap inside it in a narrow panel.
ImVec2 wait_size(const WaitNotice& notice, bool cancel = false);
// True if Cancel was pressed. A fixed width keeps the bar one line tall, so a
// trace's camera stays put; words past its end are cut with an ellipsis.
bool draw_wait_notice(const WaitNotice& notice, bool cancel = false, float width = 0);
// `notice`'s bar after the last item, for a row of a list, never past the row:
// one line of text tall, its percentage beside it; where there is no room for
// both the percentage is in it, and it gets narrower. All its words are the
// tooltip. True if Cancel was pressed.
bool draw_row_wait(const WaitNotice& notice, bool cancel = false);
// The least room that takes after a row's last item, its gap included.
float row_wait_least(bool cancel);

} // namespace loupe::window
