// Diffuse-light filter. Direct shadows and texture colour stay out of the blur.
#pragma once

#include <span>

#include "engine/pose.hpp"

namespace loupe::draw {

struct Guide {
    vec3f_t normal{};
    float depth = 0;
};

// One separable five-tap pass on linear indirect illumination. Missing or
// mixed surface guides have zero depth and keep their original sample.
struct Denoise {
    std::span<const Guide> guides;
    std::span<const vec3f_t> input;
    std::span<vec3f_t> output;
    int width = 0, height = 0;
    bool horizontal = false;
    float tolerance = 0;

    void row(int y) const;
};

} // namespace loupe::draw
