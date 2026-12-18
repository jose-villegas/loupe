#include "source/align.hpp"

#include <algorithm>
#include <array>
#include <cstddef>
#include <format>
#include <iterator>
#include <map>
#include <vector>

#include <mbedtls/sha1.h>

namespace loupe::source {

namespace {

// Blender's limit on a name, and what it keeps of a longer one (import_fbx.py).
constexpr size_t NAME_BYTES = 63;
constexpr size_t KEPT_BYTES = 55;
constexpr size_t DIGEST_DIGITS = 7;
constexpr size_t SHA1_BYTES = 20;

// How far a matched box's corners may end from their own on average (root mean
// square), over the size of the whole, for the two to be one model.
constexpr double LINED_UP = 0.02;

// A point in double: a town's coordinates squared and summed keep no float digits.
struct Point {
    double x = 0.0, y = 0.0, z = 0.0;
};

// One corner of a matched box in both versions.
struct Pair {
    Point from, to;
};

Point
point(vec3f_t v) {
    return {.x = static_cast<double>(v.x), .y = static_cast<double>(v.y), .z = static_cast<double>(v.z)};
}

double
dot(const Point& a, const Point& b) {
    return (a.x * b.x) + (a.y * b.y) + (a.z * b.z);
}

// a + b * s.
Point
madd(const Point& a, const Point& b, double s) {
    return {.x = a.x + (b.x * s), .y = a.y + (b.y * s), .z = a.z + (b.z * s)};
}

using Names = std::map<std::string, const SourceObject*>;

// The objects by the name a .fbx import would give them; one named twice is left out.
Names
by_name(std::span<const SourceObject> objects) {
    Names out;
    for (const SourceObject& object : objects) {
        const auto [at, added] = out.try_emplace(short_name(object.name), &object);
        if (!added) {
            at->second = nullptr;
        }
    }
    std::erase_if(out, [](const auto& entry) { return entry.second == nullptr; });
    return out;
}

// The low and the high corner of every box both versions name, and how many
// names the one with fewer has.
struct Matched {
    std::vector<Pair> corners;
    size_t names = 0;
};

Matched
match(const Versions& versions) {
    const Names from = by_name(versions.from);
    const Names to = by_name(versions.to);
    Matched out{.corners = {}, .names = std::min(from.size(), to.size())};
    for (const auto& [name, object] : from) {
        const auto other = to.find(name);
        if (other != to.end()) {
            out.corners.push_back({.from = point(object->box.lo), .to = point(other->second->box.lo)});
            out.corners.push_back({.from = point(object->box.hi), .to = point(other->second->box.hi)});
        }
    }
    return out;
}

Point
mean(std::span<const Pair> pairs, Point Pair::* side) {
    Point sum;
    for (const Pair& pair : pairs) {
        sum = madd(sum, pair.*side, 1.0);
    }
    return madd({}, sum, 1.0 / static_cast<double>(pairs.size()));
}

} // namespace

std::string
short_name(std::string_view name) {
    if (name.size() <= NAME_BYTES) {
        return std::string(name);
    }
    std::array<unsigned char, SHA1_BYTES> digest{};
    // NOLINTNEXTLINE(cppcoreguidelines-pro-type-reinterpret-cast): Mbed TLS takes bytes as unsigned char.
    mbedtls_sha1(reinterpret_cast<const unsigned char*>(name.data()), name.size(), digest.data());
    std::string digits;
    for (const unsigned char byte : digest) {
        std::format_to(std::back_inserter(digits), "{:02x}", byte);
    }
    constexpr unsigned char CONTINUES = 0x80; // a UTF-8 byte inside a letter: 10xxxxxx
    constexpr unsigned char LEAD_BITS = 0xC0;
    size_t kept = KEPT_BYTES;
    while (kept > 0 && (static_cast<unsigned char>(name[kept]) & LEAD_BITS) == CONTINUES) {
        kept--; // never half a letter
    }
    return std::format("{}_{}", name.substr(0, kept), digits.substr(0, DIGEST_DIGITS));
}

std::optional<Alignment>
align_by_name(const Versions& versions, std::string* why) {
    const auto [pairs, names] = match(versions);
    const size_t matched = pairs.size() / 2;
    if (matched == 0 || matched * 2 < names) {
        *why = std::format("{} of {} object names are in both", matched, names);
        return std::nullopt;
    }
    const Point from_centre = mean(pairs, &Pair::from);
    const Point to_centre = mean(pairs, &Pair::to);
    double along = 0.0;
    double from_spread = 0.0;
    double to_spread = 0.0;
    for (const Pair& pair : pairs) {
        const Point a = madd(pair.from, from_centre, -1.0);
        const Point b = madd(pair.to, to_centre, -1.0);
        along += dot(a, b);
        from_spread += dot(a, a);
        to_spread += dot(b, b);
    }
    // What the best scale leaves over, squared and summed: to_spread - along^2 / from_spread.
    if (!(along > 0.0) || to_spread - (along * along / from_spread) > LINED_UP * LINED_UP * to_spread) {
        *why = std::format("the {} objects in both do not line up", matched);
        return std::nullopt;
    }
    const double scale = along / from_spread;
    const Point shift = madd(to_centre, from_centre, -scale);
    double worst = 0.0;
    for (const Pair& pair : pairs) {
        const Point off = madd(madd(shift, pair.from, scale), pair.to, -1.0);
        worst = std::max(worst, dot(off, off));
    }
    return Alignment{.scale = static_cast<float>(scale),
                     .shift = {static_cast<float>(shift.x), static_cast<float>(shift.y), static_cast<float>(shift.z)},
                     .matched = static_cast<int>(matched),
                     .worst_error = mathf_sqrt(static_cast<float>(worst))};
}

mat4f_t
to_matrix(const Alignment& alignment) {
    const float s = alignment.scale;
    return mat4f_from_trs(alignment.shift, quatf_identity(), {s, s, s});
}

} // namespace loupe::source
