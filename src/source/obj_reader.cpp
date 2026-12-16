// .obj and its .mtl through fast_obj: the same triangles, in the same rows and
// objects, as autana's importer reads. Faces before the first usemtl take the
// .mtl's first material, where autana gives them none: fast_obj says 0 for both.
#include <algorithm>
#include <array>
#include <cmath>
#include <fstream>
#include <ios>
#include <memory>
#include <set>
#include <span>
#include <string>
#include <vector>

#include <fast_obj.h>

#include "paths.hpp"
#include "source/mesh_builder.hpp"

namespace fs = std::filesystem;

namespace loupe::source {

namespace {

struct MeshCloser {
    void
    operator()(fastObjMesh* mesh) const {
        fast_obj_destroy(mesh);
    }
};

using Mesh = std::unique_ptr<fastObjMesh, MeshCloser>;

// fast_obj's files: the mesh's and its .mtl's, at their end once a stop is asked.
void*
open_file(const char* path, void* /*stop*/) {
    auto file = std::make_unique<std::ifstream>(from_utf8(as_utf8(path)), std::ios::binary);
    return *file ? file.release() : nullptr;
}

void
close_file(void* file, void* /*stop*/) {
    const std::unique_ptr<std::ifstream> closed(static_cast<std::ifstream*>(file));
}

size_t
read_file(void* file, void* to, size_t bytes, // NOLINT(bugprone-easily-swappable-parameters): fast_obj's signature
          void* stop) {
    if (static_cast<const std::stop_token*>(stop)->stop_requested()) {
        return 0;
    }
    auto& in = *static_cast<std::ifstream*>(file);
    in.read(static_cast<char*>(to), static_cast<std::streamsize>(bytes));
    return static_cast<size_t>(in.gcount());
}

unsigned long
file_size(void* file, void* /*stop*/) {
    auto& in = *static_cast<std::ifstream*>(file);
    in.seekg(0, std::ios::end);
    const std::streamoff size = in.tellg();
    in.seekg(0);
    return size < 0 ? 0 : static_cast<unsigned long>(size);
}

// fast_obj checks no index: whether every face's corners are in the file.
bool
whole(const fastObjMesh& mesh) {
    size_t corners = 0;
    for (const unsigned int count : std::span(mesh.face_vertices, mesh.face_count)) {
        corners += count;
    }
    return corners == mesh.index_count
           && std::ranges::all_of(std::span(mesh.indices, mesh.index_count), [&mesh](const fastObjIndex& at) {
                  return at.p > 0 && at.p < mesh.position_count && at.t < mesh.texcoord_count
                         && at.n < mesh.normal_count;
              });
}

int
image(const fastObjMesh& mesh, unsigned int texture, const fs::path& file, MeshBuilder& builder) {
    if (texture == 0 || mesh.textures[texture].name == nullptr) {
        return SourceMaterial::NO_IMAGE;
    }
    return builder.add_image(image_beside(file, mesh.textures[texture].name));
}

// A .mtl's Kd is the colour as a screen shows it, sRGB, as autana's importer
// and most tools that write one take it.
float
linear(float srgb) {
    return srgb <= 0.04045F ? srgb / 12.92F : std::pow((srgb + 0.055F) / 1.055F, 2.4F);
}

SourceMaterial
read_material(const fastObjMesh& mesh, const fastObjMaterial& material, const fs::path& file, MeshBuilder& builder) {
    SourceMaterial out{.name = material.name != nullptr ? material.name : ""};
    out.base_colour = image(mesh, material.map_Kd, file, builder);
    out.opacity = image(mesh, material.map_d, file, builder);
    if (out.opacity == out.base_colour) {
        out.opacity = SourceMaterial::NO_IMAGE; // the base colour's own alpha
    }
    if (out.base_colour == SourceMaterial::NO_IMAGE) {
        out.colour = {linear(material.Kd[0]), linear(material.Kd[1]), linear(material.Kd[2]), 1.0F};
    }
    out.cut_out = out.base_colour != SourceMaterial::NO_IMAGE || out.opacity != SourceMaterial::NO_IMAGE;
    return out;
}

// The group or object of `groups` that holds `face`; they are in file order.
const fastObjGroup*
owner(std::span<const fastObjGroup> groups, unsigned int face) {
    const auto after = std::ranges::upper_bound(groups, face, {}, &fastObjGroup::face_offset);
    return after == groups.begin() ? nullptr : &*std::prev(after);
}

// The name of the object starting at `face`: both an `o` and a `g` line start
// one, and the later line names it; `stem` before either.
std::string
object_name(const fastObjMesh& mesh, unsigned int face, const std::string& stem) {
    const fastObjGroup* const object = owner({mesh.objects, mesh.object_count}, face);
    const fastObjGroup* const group = owner({mesh.groups, mesh.group_count}, face);
    const bool named_object = object != nullptr && object->name != nullptr;
    const bool named_group = group != nullptr && group->name != nullptr;
    if (named_group && (!named_object || group->face_offset >= object->face_offset)) {
        return group->name;
    }
    return named_object ? object->name : stem;
}

SourceVertex
corner(const fastObjMesh& mesh, const fastObjIndex& at) {
    const float* const p = &mesh.positions[size_t{at.p} * 3];
    const float* const n = &mesh.normals[size_t{at.n} * 3]; // entry 0 is fast_obj's "none"
    const float* const t = &mesh.texcoords[size_t{at.t} * 2];
    const bool has_normal = at.n > 0;
    uint32_t colour = WHITE;
    if (at.p < mesh.color_count) {
        const float* const c = &mesh.colors[size_t{at.p} * 3];
        colour = packed_colour(std::array{c[0], c[1], c[2], 1.0F});
    }
    return {.position = {p[0], p[1], p[2]},
            .normal = has_normal ? vec3f_t{n[0], n[1], n[2]} : vec3f_t{},
            .u = t[0],
            .v = 1.0F - t[1],
            .colour = colour};
}

} // namespace

std::optional<SourceMesh>
read_obj(const fs::path& file, std::string* why, const std::stop_token& stop) {
    constexpr fastObjCallbacks FILES{
        .file_open = open_file, .file_close = close_file, .file_read = read_file, .file_size = file_size};
    std::stop_token asked = stop;
    const Mesh mesh(fast_obj_read_with_callbacks(utf8(file).c_str(), &FILES, &asked));
    if (!mesh) {
        *why = "cannot be opened";
        return std::nullopt;
    }
    if (!whole(*mesh)) {
        *why = "a face is not one it can read, or names a corner the file does not hold";
        return std::nullopt;
    }
    MeshBuilder builder;
    std::vector<uint32_t> materials;
    for (const fastObjMaterial& material : std::span(mesh->materials, mesh->material_count)) {
        materials.push_back(builder.add_material(read_material(*mesh, material, file, builder)));
    }
    std::set<unsigned int> starts{0};
    for (const fastObjGroup& group : std::span(mesh->objects, mesh->object_count)) {
        starts.insert(group.face_offset);
    }
    for (const fastObjGroup& group : std::span(mesh->groups, mesh->group_count)) {
        starts.insert(group.face_offset);
    }
    const std::string stem = utf8(file.stem());
    const fastObjIndex* at = mesh->indices;
    for (unsigned int face = 0; face < mesh->face_count; face++) {
        if (starts.contains(face)) {
            if (stop.stop_requested()) {
                return std::nullopt;
            }
            builder.begin_object(object_name(*mesh, face, stem));
        }
        const unsigned int named = mesh->face_materials[face];
        const uint32_t material = named < materials.size() ? materials[named] : builder.plain_material();
        const unsigned int corners = mesh->face_vertices[face];
        for (unsigned int i = 1; i + 1 < corners; i++) {
            builder.triangle(material, {corner(*mesh, at[0]), corner(*mesh, at[i]), corner(*mesh, at[i + 1])});
        }
        at += corners;
    }
    return builder.finish(why);
}

} // namespace loupe::source
