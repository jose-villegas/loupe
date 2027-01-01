// The depth of a drawn picture and the camera that drew it.
#pragma once

#include <cstddef>
#include <cstdint>
#include <span>
#include <variant>

#include "engine/pose.hpp"

namespace loupe {

// Borrowed rows, top first. Samples are near_value / distance ahead, with zero for empty.
struct PictureDepth {
    ViewCamera camera;
    std::variant<std::span<const float>, std::span<const uint16_t>> values;
    size_t stride = 0; // in samples
    float near_value = 0;

    bool hides(vec3f_t point) const;
};

} // namespace loupe
