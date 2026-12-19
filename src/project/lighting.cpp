// Read the light rig alongside the source mesh references, off the window thread.
#include "project/lighting.hpp"

#include <cmath>
#include <numbers>

#include "project/toml_file.hpp"

namespace loupe::project {
namespace {

vec3f_t
power(const toml::table& light) {
    const auto channel = [&](size_t i) { return light["color"][i].value_or(1.0F); };
    return vec3f_scale({channel(0), channel(1), channel(2)}, light["intensity"].value_or(1.0F));
}

Light
read_light(const toml::node& object, const toml::table& light) {
    Light out;
    out.placed = false;
    out.object = object.at_path("name").value_or(std::string());
    out.power = power(light);
    const auto type = light["type"].value_or(std::string("directional"));
    if (type != "directional") {
        out.kind = type == "spot" ? Light::Kind::Spot : Light::Kind::Point;
        out.range = light["range"].value_or(0.0F);
        constexpr float RADIANS = std::numbers::pi_v<float> / 180;
        out.inner = std::cos(light["inner_angle"].value_or(0.0F) * RADIANS);
        out.outer = std::cos(light["outer_angle"].value_or(0.0F) * RADIANS);
    }
    return out;
}

} // namespace

Lighting
read_lighting(const std::filesystem::path& scene) {
    Lighting rig;
    std::string why;
    const auto table = parse_file(scene, &why);
    if (!table) {
        return rig;
    }
    const auto* sky = (*table)["sky"].as_table();
    const auto* ambient = (*table)["ambient"].as_table();
    if (sky) {
        rig.sky = power(*sky);
    }
    if (ambient) {
        rig.ambient = power(*ambient);
    }
    rig.white = (*table)["tonemap_white"].value_or(0.0F);
    rig.indirect = (*table)["indirect"]["intensity"].value_or(1.0F);
    if (const auto* objects = (*table)["objects"].as_array()) {
        for (const auto& object : *objects) {
            if (const auto* light = object.at_path("light").as_table()) {
                rig.lights.push_back(read_light(object, *light));
            }
        }
    }
    if (!sky && !ambient && rig.lights.empty()) {
        rig.fallback = true;
        rig.sky = {.x = 0.4F, .y = 0.45F, .z = 0.55F};
        rig.lights.push_back({.object = {}, .power = {1, 0.94F, 0.85F}, .toward = vec3f_normalize({-1, 2, -1})});
    }
    return rig;
}

} // namespace loupe::project
