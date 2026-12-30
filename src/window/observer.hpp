// The observer: the person's own camera on a frozen frame, which the view's
// second draw is seen from (Frames::observe). It is Loupe's, never the scene's:
// the frame's camera stays where its path put it.
#pragma once

#include "engine/frames.hpp"
#include "window/view_flight.hpp"

namespace loupe::window {

// A flight starts at the speed that crosses the scene's box, corner to corner,
// in this many seconds, whatever units the scene is in.
constexpr float OBSERVER_CROSSING_S = 20.0F;

// FLY_MOTION_TUNING_DEFAULT, which is a C compound literal, spelled as C++ can.
constexpr fly_motion_tuning_t OBSERVER_TUNING = {
    .speed_step = FLY_MOTION_SPEED_STEP,
    .speed_min_ratio = FLY_MOTION_SPEED_MIN_RATIO,
    .speed_max_ratio = FLY_MOTION_SPEED_MAX_RATIO,
    .radians_per_pixel = FLY_MOTION_RADIANS_PER_PIXEL,
    .pitch_limit = FLY_MOTION_PITCH_LIMIT,
};
// A field autana adds would start at zero here, unseen: fail the build instead (autana-73nya drops this copy).
static_assert(sizeof(fly_motion_tuning_t) == 5 * sizeof(float), "fly_motion_tuning_t changed: update OBSERVER_TUNING");

struct Observer {
    bool on = false;
    ViewFlight flight;
};

// OBSERVER_CROSSING_S over `scene` corner to corner, or FLY_MOTION_START_SPEED
// over an empty box.
float observer_start_speed(box3f_t scene);

// Steering for a right-button flight over the last image.
fly_motion_steer_t observer_steer();

// The observer's checkbox, flowed beside the items before it and shown only
// when the view can observe; turning it on
// starts a flight at Frames::observer_pose() and the scene's speed.
void draw_observer_toggle(const Frames& frames, Observer& observer);

} // namespace loupe::window
