// Clipboard capture shared by Free view and Scene.
#pragma once

#include <string>

#include "engine/frames.hpp"

namespace loupe::window {

class MeshView;

struct Shot {
    std::string pose;
    std::string status;
};

// For Scene, the texture and camera before this tick's navigation and redraw.
struct ScenePicture {
    MeshView& mesh;
    const ViewCamera& camera;
    int frame;
};

void draw_shot(Shot& last, const Frames& frames, const ScenePicture* scene = nullptr);

} // namespace loupe::window
