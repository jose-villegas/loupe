#include "window/observer.hpp"

#include "window/flow.hpp"
#include "window/theme.hpp"

namespace loupe::window {

namespace {

// The observer checkbox's label.
constexpr const char OBSERVER[] = "observer";

} // namespace

void
draw_observer_toggle(const Frames& frames, Observer& observer) {
    if (!frames.can_observe()) {
        return;
    }
    flow(check_width(OBSERVER));
    const bool was = observer.on;
    checkbox(OBSERVER, &observer.on);
    if (observer.on && !was) {
        observer.flight = {};
        start_camera(observer.flight, frames.observer_pose().value_or(transformf_identity()), frames.scene_box());
    }
}

} // namespace loupe::window
