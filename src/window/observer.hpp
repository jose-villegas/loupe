// The observer: the person's own camera on a frozen frame, which the view's
// second draw is seen from (Frames::observe). It is Loupe's, never the scene's:
// the frame's camera stays where its path put it.
#pragma once

#include "engine/frames.hpp"
#include "window/view_flight.hpp"

namespace loupe::window {

struct Observer {
    bool on = false;
    ViewFlight flight;
};

// Only views with a second camera can start a flight from Frames::observer_pose().
void draw_observer_toggle(const Frames& frames, Observer& observer);

} // namespace loupe::window
