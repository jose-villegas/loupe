// Laying one version of a source over another, such as the author's original
// over the copy a scene was made from, by the objects both name.
#pragma once

#include <optional>
#include <span>
#include <string>
#include <string_view>

#include "engine/pose.hpp"
#include "source/source_mesh.hpp"

namespace loupe::source {

// A point p of the one lies at p * scale + shift in the other.
struct Alignment {
    float scale = 1.0F;
    vec3f_t shift{};
    int matched = 0;          // the objects both name
    float worst_error = 0.0F; // the farthest a matched box's corner ends from its own, in the other's units
};

// `alignment` as a matrix: scale, then shift.
mat4f_t to_matrix(const Alignment& alignment);

// `name` as Blender's .fbx import shortens one over 63 bytes: its first 55, _
// and 7 digits of its SHA-1. Blender 4's io_scene_fbx, import_fbx.py.
std::string short_name(std::string_view name);

// The objects of two versions: `from` is laid over `to`.
struct Versions {
    std::span<const SourceObject> from;
    std::span<const SourceObject> to;
};

// The scale and shift that bring the boxes of the objects both versions name
// nearest, in the least squares. None, with `why` set, when they share fewer
// than half of the smaller one's names, or the boxes do not line up.
std::optional<Alignment> align_by_name(const Versions& versions, std::string* why);

} // namespace loupe::source
