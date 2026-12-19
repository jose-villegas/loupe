// The camera Loupe flies over a source file or a scene's placed sources.
#pragma once

#include <cstdint>
#include <optional>

#include "window/mesh_view.hpp"

namespace loupe::window {

struct ViewFlight {
    fly_motion_t fly{};
    float diagonal = 0.0F;
    float distance = 0.0F; // eye to orbit pivot
    bool flying = false;
    bool frame_selected = false;
    bool changed = true;
    ViewCamera camera;
};

// Start at the scale of the framed object, keeping the user's wheel adjustment.
void start_flight(ViewFlight& flight, transformf_t pose, box3f_t box, float distance);
// Called just after the picture, so only gestures starting over it are used.
void navigate(ViewFlight& flight, bool focused);

struct Pixel {
    int x, y;
};

// Keep the heading and fit the box to the available picture.
void frame_box(ViewFlight& flight, box3f_t box);
enum class Navigation : std::uint8_t { Source, Scene };
// Draw in the remaining room and return the pixel clicked, if any.
std::optional<Pixel> draw_flight(ViewFlight& flight, MeshView& view, Navigation navigation);

} // namespace loupe::window
