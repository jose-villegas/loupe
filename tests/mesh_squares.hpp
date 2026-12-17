// What the mesh drawing's tests draw: a square camera at the origin looking
// down +z, and squares facing it.
#pragma once

#include <cstdint>

#include "engine/pose.hpp"
#include "source/mesh_builder.hpp"
#include "source/source_mesh.hpp"

namespace loupe::test {

constexpr int SIDE = 200;

// At the origin, looking down +z, a point one unit right of the middle at distance 1 lands at the picture's edge.
constexpr loupe::ViewCamera CAMERA = {.eye = {},
                                      .right = {.x = 1, .y = 0, .z = 0},
                                      .up = {.x = 0, .y = 1, .z = 0},
                                      .forward = {.x = 0, .y = 0, .z = 1},
                                      .fx = SIDE / 2.0F,
                                      .fy = SIDE / 2.0F,
                                      .cx = SIDE / 2.0F,
                                      .cy = SIDE / 2.0F,
                                      .near_z = 0.01F,
                                      .width = SIDE,
                                      .height = SIDE};

struct Square {
    float x0, y0, x1, y1, z;
    uint32_t material;
};

// Adds `square` facing the camera as an object of two rows.
inline void
add(loupe::source::SourceMesh& mesh, const Square& square) {
    const auto first = static_cast<uint32_t>(mesh.vertices.size());
    const auto object = static_cast<uint32_t>(mesh.objects.size());
    const auto row = static_cast<uint32_t>(mesh.row_of.size());
    const auto corner = [&](float u, float v) {
        mesh.vertices.push_back({.position = {.x = u == 0.0F ? square.x0 : square.x1,
                                              .y = v == 0.0F ? square.y1 : square.y0,
                                              .z = square.z},
                                 .normal = {.x = 0, .y = 0, .z = -1},
                                 .u = u,
                                 .v = v,
                                 .colour = loupe::source::WHITE});
    };
    corner(0, 0);
    corner(1, 0);
    corner(1, 1);
    corner(0, 1);
    mesh.ranges.push_back({.first_index = static_cast<uint32_t>(mesh.indices.size()),
                           .index_count = 6,
                           .object = object,
                           .material = square.material});
    for (const uint32_t at : {0U, 1U, 2U, 0U, 2U, 3U}) {
        mesh.indices.push_back(first + at);
    }
    mesh.row_of.insert(mesh.row_of.end(), {row, row + 1});
    mesh.objects.push_back({.name = "square", .first_row = row, .rows = 2});
}

} // namespace loupe::test
