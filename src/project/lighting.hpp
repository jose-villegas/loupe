// Scene lighting for the source reference. The live object transforms place the lights.
#pragma once

#include <cstdint>
#include <filesystem>
#include <string>
#include <vector>

#include "engine/pose.hpp"

namespace loupe::project {

struct Light {
    enum class Kind : uint8_t { Sun, Point, Spot };
    std::string object;
    Kind kind = Kind::Sun;
    vec3f_t power{}, position{}, toward{};
    float range = 0, inner = 0, outer = 0;
    bool placed = true;
};

struct Lighting {
    std::vector<Light> lights;
    vec3f_t sky{}, ambient{};
    float indirect = 1, white = 0;
    bool fallback = false;
};

Lighting read_lighting(const std::filesystem::path& scene);

} // namespace loupe::project
