// Clipboard capture shared by Free view and Scene.
#pragma once

#include <string>

#include "engine/frames.hpp"

namespace loupe::window {

class MeshView;

struct ShotVersions {
    std::string hash;
    bool built = false;
    std::string checkout; // empty for the bundled renderer and tools
    bool dirty = false;
};

ShotVersions shot_versions(const Frames::BuiltPack& pack, bool built, const std::filesystem::path& checkout,
                           const std::stop_token& stop);

struct Shot {
    ShotVersions versions;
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
