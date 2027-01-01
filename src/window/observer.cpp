#include "window/observer.hpp"

#include "ui/flow.hpp"
#include "ui/theme.hpp"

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
    ui::flow(ui::check_width(OBSERVER));
    const bool was = observer.on;
    ui::checkbox(OBSERVER, &observer.on);
    if (observer.on && !was) {
        observer.flight = {};
        start_camera(observer.flight, frames.observer_pose().value_or(transformf_identity()), frames.scene_box());
    }
}

} // namespace loupe::window
