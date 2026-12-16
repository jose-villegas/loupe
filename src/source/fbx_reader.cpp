// .fbx through ufbx: its scene in metres, +Y up, as autana's importer asks for it.
#include <algorithm>
#include <format>
#include <map>
#include <memory>
#include <new>
#include <string>
#include <utility>
#include <vector>

#include <ufbx.h>

#include "paths.hpp"
#include "source/mesh_builder.hpp"

namespace fs = std::filesystem;

namespace loupe::source {

namespace {

constexpr size_t ERROR_TEXT_BYTES = 512;

struct SceneCloser {
    void
    operator()(ufbx_scene* scene) const {
        ufbx_free_scene(scene);
    }
};

using Scene = std::unique_ptr<ufbx_scene, SceneCloser>;

ufbx_progress_result
cancel_when_stopped(void* user, const ufbx_progress* /*progress*/) {
    return static_cast<const std::stop_token*>(user)->stop_requested() ? UFBX_PROGRESS_CANCEL : UFBX_PROGRESS_CONTINUE;
}

Scene
load(const fs::path& file, std::string* why, const std::stop_token& stop) {
    std::stop_token asked = stop;
    ufbx_load_opts options{};
    options.target_axes = ufbx_axes_right_handed_y_up;
    options.target_unit_meters = 1.0;
    options.ignore_animation = true;
    options.generate_missing_normals = true;
    options.progress_cb.fn = cancel_when_stopped;
    options.progress_cb.user = &asked;
    ufbx_error error;
    Scene scene(ufbx_load_file(utf8(file).c_str(), &options, &error));
    if (!scene) {
        std::string text(ERROR_TEXT_BYTES, '\0');
        text.resize(ufbx_format_error(text.data(), text.size(), &error));
        *why = error.type == UFBX_ERROR_CANCELLED ? CANCELLED : text;
    }
    return scene;
}

vec3f_t
vec(const ufbx_vec3& v) {
    return {static_cast<float>(v.x), static_cast<float>(v.y), static_cast<float>(v.z)};
}

// Where the image `texture` names is: beside `file` as it was saved, or
// wherever the author's own folder was when it names no relative place.
fs::path
image_path(const ufbx_texture& texture, const fs::path& file) {
    std::string named(texture.relative_filename.data, texture.relative_filename.length);
    if (named.empty()) {
        named.assign(texture.filename.data, texture.filename.length);
    }
    std::ranges::replace(named, '\\', '/');
    return (file.parent_path() / from_utf8(named)).lexically_normal();
}

// The scene's materials and the images they name, added to a builder.
class Materials {
  public:
    Materials(MeshBuilder& builder, const fs::path& file) : builder_(builder), file_(file) {}

    uint32_t
    of(const ufbx_material* material) {
        if (material == nullptr) {
            return builder_.plain_material();
        }
        const auto [at, added] = known_.try_emplace(material->typed_id, 0);
        if (added) {
            at->second = builder_.add_material(read(*material));
        }
        return at->second;
    }

  private:
    SourceMaterial
    read(const ufbx_material& material) {
        SourceMaterial out{.name = std::string(material.name.data, material.name.length)};
        const ufbx_material_map& base = material.pbr.base_color.has_value || material.pbr.base_color.texture != nullptr
                                            ? material.pbr.base_color
                                            : material.fbx.diffuse_color;
        out.base_colour = image(base.texture);
        out.opacity = image(material.pbr.opacity.texture);
        if (out.opacity == out.base_colour) {
            out.opacity = SourceMaterial::NO_IMAGE; // the base colour's own alpha
        }
        if (out.base_colour == SourceMaterial::NO_IMAGE && base.has_value) {
            out.colour = {static_cast<float>(base.value_vec3.x), static_cast<float>(base.value_vec3.y),
                          static_cast<float>(base.value_vec3.z), 1.0F};
        }
        out.cut_out = out.base_colour != SourceMaterial::NO_IMAGE || out.opacity != SourceMaterial::NO_IMAGE;
        return out;
    }

    int
    image(const ufbx_texture* texture) {
        if (texture == nullptr || texture->file_textures.count == 0) {
            return SourceMaterial::NO_IMAGE;
        }
        const ufbx_texture& first = *texture->file_textures.data[0];
        if (first.content.size == 0) {
            return builder_.add_image(image_path(first, file_));
        }
        const auto [at, added] = embedded_.try_emplace(first.file_index, 0);
        if (added) {
            const auto* const bytes = static_cast<const std::byte*>(first.content.data);
            at->second = builder_.add_image(std::vector<std::byte>(bytes, bytes + first.content.size));
        }
        return at->second;
    }

    MeshBuilder& builder_;
    const fs::path& file_;
    std::map<uint32_t, uint32_t> known_;
    std::map<uint32_t, int> embedded_;
};

// Adds one node's mesh, its polygons cut into triangles where it stands in the scene.
void
add_node(const ufbx_node& node, Materials& materials, MeshBuilder& builder) {
    const ufbx_mesh& mesh = *node.mesh;
    const ufbx_matrix normals = ufbx_matrix_for_normals(&node.geometry_to_world);
    const ufbx_material_list& owned = node.materials.count > 0 ? node.materials : mesh.materials;
    std::vector<uint32_t> cut(mesh.max_face_triangles * 3);
    const auto corner = [&](uint32_t at) {
        const ufbx_vec3 position = ufbx_get_vertex_vec3(&mesh.vertex_position, at);
        const ufbx_vec2 uv = mesh.vertex_uv.exists ? ufbx_get_vertex_vec2(&mesh.vertex_uv, at) : ufbx_vec2{};
        SourceVertex out{.position = vec(ufbx_transform_position(&node.geometry_to_world, position)),
                         .normal = {},
                         .u = static_cast<float>(uv.x),
                         .v = static_cast<float>(1.0 - uv.y),
                         .colour = WHITE};
        if (mesh.vertex_normal.exists) {
            const ufbx_vec3 normal = ufbx_get_vertex_vec3(&mesh.vertex_normal, at);
            out.normal = vec(ufbx_vec3_normalize(ufbx_transform_direction(&normals, normal)));
        }
        if (mesh.vertex_color.exists) {
            const ufbx_vec4 c = ufbx_get_vertex_vec4(&mesh.vertex_color, at);
            out.colour = packed_colour(std::array{static_cast<float>(c.x), static_cast<float>(c.y),
                                                  static_cast<float>(c.z), static_cast<float>(c.w)});
        }
        return out;
    };
    for (size_t face = 0; face < mesh.faces.count; face++) {
        const uint32_t slot = mesh.face_material.count > 0 ? mesh.face_material.data[face] : UFBX_NO_INDEX;
        const uint32_t material = materials.of(slot < owned.count ? owned.data[slot] : nullptr);
        const uint32_t triangles = ufbx_triangulate_face(cut.data(), cut.size(), &mesh, mesh.faces.data[face]);
        for (size_t at = 0; at < size_t{triangles} * 3; at += 3) {
            builder.triangle(material, {corner(cut[at]), corner(cut[at + 1]), corner(cut[at + 2])});
        }
    }
}

} // namespace

std::optional<SourceMesh>
read_fbx(const fs::path& file, std::string* why, const std::stop_token& stop) {
    const Scene scene = load(file, why, stop);
    if (!scene) {
        return std::nullopt;
    }
    MeshBuilder builder;
    Materials materials(builder, file);
    for (const ufbx_node* node : scene->nodes) {
        if (stop.stop_requested()) {
            *why = CANCELLED;
            return std::nullopt;
        }
        if (node->mesh == nullptr) {
            continue;
        }
        builder.begin_object(std::string(node->name.data, node->name.length));
        add_node(*node, materials, builder);
    }
    return builder.finish(why);
}

} // namespace loupe::source
