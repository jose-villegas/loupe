// Shared navigation for each picture in Loupe.
#pragma once

#include <optional>

#include "window/mesh_view.hpp"
#include "window/panels.hpp"

namespace loupe::window {

struct ViewFlight {
    fly_motion_t fly{};
    float diagonal = 0.0F;
    float distance = 0.0F; // eye to orbit pivot
    bool flying = false;
    bool frame_selected = false;
    bool changed = false;
    ViewCamera camera;
};

// Start at the scale of the framed object, keeping the user's wheel adjustment.
void start_flight(ViewFlight& flight, transformf_t pose, box3f_t box, float distance);
void start_camera(ViewFlight& flight, transformf_t pose, box3f_t scene);
fly_motion_steer_t flight_steer();
// Called just after the picture, so only gestures starting over it are used.
void navigate(ViewFlight& flight, bool focused, bool look = false);

struct Pixel {
    int x, y;
};

// Keep the heading and fit the box to the available picture.
void frame_box(ViewFlight& flight, box3f_t box);
// Draw in the remaining room and navigate from the picture.
std::optional<FrameRect> draw_flight_picture(ViewFlight& flight, MeshView& view, bool look = false);
// Draw in the remaining room and return the pixel clicked, if any.
std::optional<Pixel> draw_flight(ViewFlight& flight, MeshView& view);

} // namespace loupe::window
