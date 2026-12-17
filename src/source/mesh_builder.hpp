// What the file readers share: an object's triangles in file order, corner by
// corner, made into a SourceMesh's vertices, indices, ranges and rows.
#pragma once

#include <array>
#include <cstdint>
#include <filesystem>
#include <map>
#include <optional>
#include <span>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "source/source_mesh.hpp"

namespace loupe::source {

constexpr uint32_t WHITE = 0xFFFFFFFFU;

class MeshBuilder {
  public:
    // The triangles after this, up to the next begin_object(), are `name`'s;
    // `mirrored` turns their corners' order round, which its placement reversed.
    void begin_object(std::string_view name, bool mirrored = false);
    // One triangle; a corner whose normal has no length takes the face's.
    void triangle(uint32_t material, std::array<SourceVertex, 3> corners);
    // `image`'s index, the same for the same file.
    int add_image(const std::filesystem::path& file);
    int add_image(std::vector<std::byte> bytes);
    uint32_t add_material(SourceMaterial material);
    // The white material of triangles the file gives none, added when first asked for.
    uint32_t plain_material();
    // The mesh; none, with `why` set, when it holds no triangle or is too large.
    // Leaves the builder empty.
    std::optional<SourceMesh> finish(std::string* why);

  private:
    void end_object();

    SourceMesh mesh_;
    std::string name_;
    bool mirrored_ = false;
    std::vector<SourceVertex> corners_;   // the open object's, three a triangle
    std::vector<uint32_t> row_materials_; // and each triangle's material
    std::map<std::filesystem::path, int> images_;
    std::optional<uint32_t> plain_material_;
    bool too_large_ = false;
};

// An RGBA in 0..1 as SourceVertex::colour holds it.
uint32_t packed_colour(std::span<const float, 4> rgba);

// `name` from a source file, whose encoding no format states for sure: its
// UTF-8 as it is, and each byte that is none read as the Latin-1 letter.
std::string as_utf8(std::string_view name);

// The image a source `file` names: beside it, unless `named` is a whole path.
std::filesystem::path image_beside(const std::filesystem::path& file, std::string named);

// The readers, one per library; read_source() picks by extension, and says why
// when `stop` is what ended one.
std::optional<SourceMesh> read_fbx(const std::filesystem::path& file, std::string* why, const std::stop_token& stop);
std::optional<SourceMesh> read_obj(const std::filesystem::path& file, std::string* why, const std::stop_token& stop);
std::optional<SourceMesh> read_gltf(const std::filesystem::path& file, std::string* why, const std::stop_token& stop);

} // namespace loupe::source
