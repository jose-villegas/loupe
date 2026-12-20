// CPU path tracing of the placed source triangles. A camera move only discards the film.
#pragma once

#include <stop_token>

#include "draw/mesh_drawing.hpp"
#include "project/lighting.hpp"

namespace loupe::draw {

class PathTrace {
  public:
    // Source textures must be unpacked to RGBA.
    explicit PathTrace(SourcePicture source);
    ~PathTrace();
    PathTrace(const PathTrace&) = delete;
    PathTrace& operator=(const PathTrace&) = delete;
    PathTrace(PathTrace&&) = delete;
    PathTrace& operator=(PathTrace&&) = delete;

    // Reuse the acceleration structure when only the camera or lights changed.
    void reset(std::vector<MeshPart> parts, const std::stop_token& stop);
    // Accumulate one sample per pixel, returning top-down sRGB RGBA8. Empty on cancellation.
    std::vector<uint8_t> sample(const ViewCamera& camera, const project::Lighting& rig, const std::stop_token& stop);
    int samples() const;

  private:
    struct State;
    std::unique_ptr<State> state_;
};

} // namespace loupe::draw
