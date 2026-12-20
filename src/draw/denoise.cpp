#include "draw/denoise.hpp"

#include <algorithm>
#include <cmath>

namespace loupe::draw {
namespace {

float
similarity(const Guide& centre, const Guide& neighbour, float reach) {
    const float distance = std::abs(neighbour.depth - centre.depth);
    const float cosine = vec3f_dot(centre.normal, neighbour.normal);
    if (neighbour.depth == 0 || distance >= reach || cosine <= 0) {
        return 0;
    }
    const float alignment = cosine * cosine;
    return alignment * alignment * alignment * alignment * (1 - distance / reach);
}

} // namespace

void
Denoise::row(int y) const {
    constexpr int RADIUS = 2;
    const ptrdiff_t stride = horizontal ? 1 : width;
    const int last = (horizontal ? width : height) - 1;
    for (int x = 0; x < width; ++x) {
        const size_t i = static_cast<size_t>(y) * width + x;
        const Guide& centre = guides[i];
        if (centre.depth == 0) {
            output[i] = input[i];
            continue;
        }
        const int at = horizontal ? x : y;
        const float reach = centre.depth * tolerance;
        vec3f_t sum = input[i];
        float total = 1;
        for (int k = std::max(-RADIUS, -at); k <= std::min(RADIUS, last - at); ++k) {
            if (k == 0) {
                continue;
            }
            const auto j = static_cast<size_t>(static_cast<ptrdiff_t>(i) + k * stride);
            const float spatial = std::abs(k) == 1 ? 0.8F : 0.4F;
            const float weight = spatial * similarity(centre, guides[j], reach);
            sum = vec3f_add(sum, vec3f_scale(input[j], weight));
            total += weight;
        }
        output[i] = vec3f_scale(sum, 1 / total);
    }
}

} // namespace loupe::draw
