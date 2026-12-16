#include "source/source_mesh.hpp"

#include <algorithm>
#include <cmath>
#include <format>
#include <fstream>
#include <limits>
#include <new>
#include <string_view>
#include <utility>

#include <ufbx.h>

#include "paths.hpp"
#include "source/mesh_builder.hpp"

namespace fs = std::filesystem;

namespace loupe::source {

namespace {

using Reader = std::optional<SourceMesh> (*)(const fs::path&, std::string*, const std::stop_token&);

struct Format {
    const char* suffix;
    Reader read;
};

constexpr std::array FORMATS{Format{.suffix = ".fbx", .read = read_fbx}, Format{.suffix = ".obj", .read = read_obj},
                             Format{.suffix = ".glb", .read = read_gltf}, Format{.suffix = ".gltf", .read = read_gltf}};

const Format*
format_of(const fs::path& file) {
    const std::string suffix = lowered(utf8(file.extension()));
    const auto* const found = std::ranges::find(FORMATS, suffix, &Format::suffix);
    return found == FORMATS.end() ? nullptr : found;
}

// Whether `file` is what Git LFS leaves in place of a file it has not fetched.
bool
lfs_pointer(const fs::path& file) {
    constexpr std::string_view POINTER = "version https://git-lfs.github.com/spec/";
    std::string head(POINTER.size(), '\0');
    std::ifstream(file, std::ios::binary).read(head.data(), static_cast<std::streamsize>(head.size()));
    return head == POINTER;
}

// A corner without a normal of its own takes the face's; a face without area, up.
void
fill_normals(std::array<SourceVertex, 3>& corners) {
    const vec3f_t across = vec3f_sub(corners[1].position, corners[0].position);
    const vec3f_t along = vec3f_sub(corners[2].position, corners[0].position);
    const vec3f_t face = vec3f_cross(across, along);
    const bool flat = vec3f_dot(face, face) > 0.0F;
    for (SourceVertex& corner : corners) {
        if (!(vec3f_dot(corner.normal, corner.normal) > 0.0F)) {
            corner.normal = flat ? vec3f_normalize(face) : vec3f_t{0.0F, 1.0F, 0.0F};
        }
    }
}

} // namespace

uint32_t
packed_colour(std::span<const float, 4> rgba) {
    constexpr float LEVELS = 255.0F;
    constexpr int BITS = 8;
    uint32_t packed = 0;
    for (size_t i = 0; i < rgba.size(); i++) {
        const auto level = static_cast<uint32_t>(std::lround(std::clamp(rgba[i], 0.0F, 1.0F) * LEVELS));
        packed |= level << (BITS * i);
    }
    return packed;
}

fs::path
image_beside(const fs::path& file, std::string named) {
    std::ranges::replace(named, '\\', '/');
    return (file.parent_path() / from_utf8(named)).lexically_normal();
}

void
MeshBuilder::begin_object(std::string name, bool mirrored) {
    end_object();
    name_ = std::move(name);
    mirrored_ = mirrored;
}

void
MeshBuilder::triangle(uint32_t material, std::array<SourceVertex, 3> corners) {
    if (mirrored_) {
        std::swap(corners[1], corners[2]);
    }
    fill_normals(corners);
    corners_.insert(corners_.end(), corners.begin(), corners.end());
    row_materials_.push_back(material);
}

int
MeshBuilder::add_image(const fs::path& file) {
    const auto [at, added] = images_.try_emplace(file, static_cast<int>(mesh_.images.size()));
    if (added) {
        mesh_.images.push_back({.file = file, .bytes = {}});
    }
    return at->second;
}

int
MeshBuilder::add_image(std::vector<std::byte> bytes) {
    mesh_.images.push_back({.file = {}, .bytes = std::move(bytes)});
    return static_cast<int>(mesh_.images.size()) - 1;
}

uint32_t
MeshBuilder::add_material(SourceMaterial material) {
    mesh_.materials.push_back(std::move(material));
    return static_cast<uint32_t>(mesh_.materials.size()) - 1;
}

uint32_t
MeshBuilder::plain_material() {
    if (!plain_material_) {
        plain_material_ = add_material({.name = "default"});
    }
    return *plain_material_;
}

void
MeshBuilder::end_object() {
    if (row_materials_.empty()) {
        return;
    }
    const auto rows = static_cast<uint32_t>(row_materials_.size());
    if (mesh_.indices.size() + corners_.size() > std::numeric_limits<uint32_t>::max()) {
        too_large_ = true;
        corners_.clear();
        row_materials_.clear();
        return;
    }
    const auto object = static_cast<uint32_t>(mesh_.objects.size());
    const auto first_row = static_cast<uint32_t>(mesh_.row_of.size());
    SourceObject made{.name = std::move(name_), .first_row = first_row, .rows = rows};
    for (const SourceVertex& corner : corners_) {
        made.box = box3f_extend(made.box, corner.position);
    }
    mesh_.objects.push_back(std::move(made));

    // Equal corners become one vertex: ufbx packs them to the front of corners_.
    std::vector<uint32_t> welded(corners_.size());
    const ufbx_vertex_stream stream{
        .data = corners_.data(), .vertex_count = corners_.size(), .vertex_size = sizeof(SourceVertex)};
    ufbx_error error;
    const size_t kept = ufbx_generate_indices(&stream, 1, welded.data(), welded.size(), nullptr, &error);
    if (kept == 0) {
        throw std::bad_alloc(); // the one way it fails on a filled stream
    }
    const auto first_vertex = static_cast<uint32_t>(mesh_.vertices.size());
    mesh_.vertices.insert(mesh_.vertices.end(), corners_.begin(), corners_.begin() + static_cast<ptrdiff_t>(kept));

    // The rows by material, in file order within each: one range a material.
    std::vector<uint32_t> order(rows);
    for (uint32_t row = 0; row < rows; row++) {
        order[row] = row;
    }
    std::ranges::stable_sort(order, {}, [this](uint32_t row) { return row_materials_[row]; });
    for (const uint32_t row : order) {
        const uint32_t material = row_materials_[row];
        if (mesh_.ranges.empty() || mesh_.ranges.back().object != object || mesh_.ranges.back().material != material) {
            mesh_.ranges.push_back({.first_index = static_cast<uint32_t>(mesh_.indices.size()),
                                    .index_count = 0,
                                    .object = object,
                                    .material = material});
        }
        mesh_.ranges.back().index_count += 3;
        mesh_.row_of.push_back(first_row + row);
        for (size_t corner = 0; corner < 3; corner++) {
            mesh_.indices.push_back(first_vertex + welded[(size_t{row} * 3) + corner]);
        }
    }
    corners_.clear();
    row_materials_.clear();
}

std::optional<SourceMesh>
MeshBuilder::finish(std::string* why) {
    end_object();
    SourceMesh mesh = std::exchange(mesh_, {});
    images_.clear();
    plain_material_.reset();
    if (std::exchange(too_large_, false)) {
        *why = std::format("more than {} triangles", std::numeric_limits<uint32_t>::max() / 3);
        return std::nullopt;
    }
    if (mesh.ranges.empty()) {
        *why = "no triangles in it";
        return std::nullopt;
    }
    for (const SourceImage& image : mesh.images) {
        std::error_code unread;
        if (image.bytes.empty() && !fs::is_regular_file(image.file, unread)) {
            mesh.images_missing++;
        }
    }
    return mesh;
}

bool
reads(const fs::path& file) {
    return format_of(file) != nullptr;
}

std::optional<SourceMesh>
read_source(const fs::path& file, std::string* why, const std::stop_token& stop) {
    const Format* const format = format_of(file);
    if (format == nullptr) {
        *why = std::format("{}: not a .fbx, .obj, .glb or .gltf", utf8(file.filename()));
        return std::nullopt;
    }
    if (lfs_pointer(file)) {
        *why = std::format("{}: only its Git LFS pointer is here; git lfs pull fetches it", utf8(file.filename()));
        return std::nullopt;
    }
    std::string reason;
    std::optional<SourceMesh> mesh;
    try {
        mesh = format->read(file, &reason, stop);
    } catch (const std::bad_alloc&) {
        reason = "not enough memory to read it";
    }
    if (stop.stop_requested()) {
        mesh.reset();
        reason = "cancelled";
    }
    if (!mesh) {
        *why = std::format("{}: {}", utf8(file.filename()), reason);
    }
    return mesh;
}

} // namespace loupe::source
