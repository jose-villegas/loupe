// A source mesh as its author saved it, read whole: every object, triangle and
// material of a .fbx, .obj, .glb or .gltf. No GPU and no engine.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "engine/pose.hpp"

namespace loupe::source {

// Position first, so a ray tracer can read it in place. v grows down the image.
// `colour` is 8-bit RGBA, red lowest, linear; white where the file paints none.
struct SourceVertex {
    vec3f_t position;
    vec3f_t normal;
    float u, v;
    uint32_t colour;
};

// One object's triangles of one material: one draw, and one ray-tracing geometry.
struct SourceRange {
    uint32_t first_index = 0;
    uint32_t index_count = 0;
    uint32_t object = 0;
    uint32_t material = 0;
};

// An object and its triangles, rows [first_row, first_row + rows) of the file.
struct SourceObject {
    std::string name;
    uint32_t first_row = 0;
    uint32_t rows = 0;
    box3f_t box = box3f_empty();
};

// An image the materials name: a file, or the bytes one embeds.
struct SourceImage {
    std::filesystem::path file;
    std::vector<std::byte> bytes;
};

// `colour` is linear and multiplies the base colour image's texel. `opacity` is
// a second image whose red is the opacity. `cut_out`: texels under half opacity
// are holes.
struct SourceMaterial {
    static constexpr int NO_IMAGE = -1;
    std::string name;
    std::array<float, 4> colour{1.0F, 1.0F, 1.0F, 1.0F};
    int base_colour = NO_IMAGE; // in SourceMesh::images
    int opacity = NO_IMAGE;
    bool cut_out = false;
};

struct SourceMesh {
    std::vector<SourceVertex> vertices;
    // Three a triangle, counter-clockwise seen from the side it faces, in a mirrored object too.
    std::vector<uint32_t> indices;
    // Each drawn triangle's row in the file: its place among the file's
    // triangles, a polygon's fan in order, as autana's importer counts them.
    std::vector<uint32_t> row_of;
    std::vector<SourceRange> ranges;
    std::vector<SourceObject> objects;
    std::vector<SourceMaterial> materials;
    std::vector<SourceImage> images;
    int images_missing = 0; // images that are neither embedded nor on disk
};

// The extensions read_source() reads, each with its dot.
std::vector<std::string_view> suffixes();
// Whether read_source() reads files named as `file` is, by its extension.
bool reads(const std::filesystem::path& file);
// Frees `mesh`'s vertices, indices and image bytes, keeping what names its
// rows, objects and materials: for when a GPU holds the rest.
void drop_geometry(SourceMesh& mesh);

// `from` behind `to`: its indices, rows, objects, materials and images moved
// past those already there.
void append(SourceMesh& to, SourceMesh from);

// `file` in its own units (a .fbx in metres), right-handed, +Y up. None, with
// `why` set, when it does not read, holds no triangle, or `stop` was asked.
std::optional<SourceMesh> read_source(const std::filesystem::path& file, std::string* why,
                                      const std::stop_token& stop = {});

} // namespace loupe::source
