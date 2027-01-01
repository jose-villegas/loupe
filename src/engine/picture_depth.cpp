// World-space occlusion against a borrowed depth image.
#include "engine/picture_depth.hpp"

namespace loupe {

bool
PictureDepth::hides(vec3f_t point) const {
    if (camera.width == 0) {
        return false;
    }
    const vec3f_t to = vec3f_sub(point, camera.eye);
    const float ahead = vec3f_dot(to, camera.forward);
    if (ahead <= camera.near_z) {
        return false;
    }
    const float x = camera.cx + (camera.fx * vec3f_dot(to, camera.right) / ahead);
    const float y = camera.cy - (camera.fy * vec3f_dot(to, camera.up) / ahead);
    if (!(x >= 0 && y >= 0 && x < static_cast<float>(camera.width) && y < static_cast<float>(camera.height))) {
        return false;
    }
    const size_t at = (static_cast<size_t>(y) * stride) + static_cast<size_t>(x);
    const float sample = std::visit([at](auto rows) { return static_cast<float>(rows[at]); }, values);
    // Let points on the surface show at full brightness.
    constexpr float SLACK = 1.01F;
    return sample > near_value / ahead * SLACK;
}

} // namespace loupe
