// The walk a recipe's click takes down a panel to a row its list draws only
// in sight. Pure, so a test steps it through a model panel with no window.
#pragma once

#include <algorithm>

namespace loupe::storyboard {

// How far a panel scrolls, and how far one step of the walk goes.
struct Reach {
    float foot = 0.0F; // the panel's largest scroll, a fractional pixel at some scales
    float page = 0.0F;
};

// Scrolls `panel` from its top down to its foot a page at a time, until
// `panel.found()` says the row is drawn. Each target rises a page past the
// last, whatever the panel's rounded scroll does, so the walk ends at the foot
// even where a step moves the panel less than a pixel. `panel` has found()
// and scroll_to(target).
template <typename Panel>
void
walk_down(Panel& panel, Reach reach) {
    const float step = std::max(reach.page, 1.0F);
    for (float target = 0.0F; !panel.found() && target < reach.foot;) {
        target = std::min(target + step, reach.foot);
        panel.scroll_to(target);
    }
}

} // namespace loupe::storyboard
