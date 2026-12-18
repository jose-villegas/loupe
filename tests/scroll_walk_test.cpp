// A recipe's walk down a panel to a row ends at the panel's foot, through a
// model of how ImGui scrolls: to the nearest whole pixel short of the foot, and
// not at all for a move under one. At 1.5x the foot can be a fractional pixel
// that rounds down, where a walk from the panel's own scroll never gets past.
#include <algorithm>
#include <cmath>
#include <cstdlib>
#include <format>

#include "checks.hpp"
#include "storyboard/scroll_walk.hpp"

using loupe::storyboard::Reach;
using loupe::storyboard::walk_down;
using loupe::test::Tally;

namespace {

Tally check{.test = "scroll walk"};

// Past this many steps the walk is taken to be stuck: far more than a panel of rows asks for.
constexpr int STEP_CAP = 1000;

// A panel as ImGui scrolls one (CalcNextScrollFromScrollTargetAndClamp): its
// target rounded, then held to the foot; and the test engine's ScrollTo
// ignores a move under a pixel.
struct ModelPanel {
    float max = 0.0F;
    float scroll = 0.0F;
    float row_at = -1.0F; // the scroll that draws the row sought; none below 0
    int steps = 0;

    bool
    found() const {
        return steps >= STEP_CAP || (row_at >= 0.0F && scroll >= row_at);
    }

    void
    scroll_to(float target) {
        steps++;
        if (std::fabs(target - scroll) >= 1.0F) {
            scroll = std::min(std::round(target), max);
        }
    }
};

// Walks down a panel as far as `reach`, to a row at `row_at` when it is 0 or more.
void
walks(Reach reach, float row_at, const char* what) {
    ModelPanel panel{.max = reach.foot, .row_at = row_at};
    walk_down(panel, reach);
    check(panel.steps < STEP_CAP, std::format("{}: ends, in {} steps", what, panel.steps));
    check(row_at < 0.0F || panel.found(), std::format("{}: reaches the row", what));
}

} // namespace

int
main() {
    constexpr float NO_ROW = -1.0F;
    walks({.foot = 100.25F, .page = 30.0F}, NO_ROW, "a foot at a fractional pixel that rounds down, as at 1.5x");
    walks({.foot = 100.5F, .page = 30.0F}, NO_ROW, "a foot at a fractional pixel that rounds up");
    walks({.foot = 100.0F, .page = 30.0F}, NO_ROW, "a foot at a whole pixel");
    walks({.foot = 100.25F, .page = 0.25F}, NO_ROW, "a page under a pixel");
    walks({.foot = 0.0F, .page = 30.0F}, NO_ROW, "a panel that does not scroll");
    walks({.foot = 500.5F, .page = 37.5F}, 400.0F, "a row half way down");
    return check.passed ? EXIT_SUCCESS : EXIT_FAILURE;
}
