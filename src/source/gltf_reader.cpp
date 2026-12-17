// .glb and .gltf through cgltf: every node that holds a mesh, where it stands;
// a skinned one as authored, its bind pose, as autana's importer takes it.
#include <algorithm>
#include <array>
#include <cstddef>
#include <cstdlib>
#include <format>
#include <limits>
#include <memory>
#include <span>
#include <string>
#include <string_view>
#include <utility>
#include <vector>

#include <cgltf.h>
#include <ufbx.h>

#include "paths.hpp"
#include "source/mesh_builder.hpp"

namespace fs = std::filesystem;

namespace loupe::source {

namespace {

struct DataCloser {
    void
    operator()(cgltf_data* data) const {
        cgltf_free(data);
    }
};

using Data = std::unique_ptr<cgltf_data, DataCloser>;

std::string
reason_of(cgltf_result result) {
    switch (result) {
        case cgltf_result_file_not_found: return "it, or a .bin it names, cannot be opened";
        case cgltf_result_out_of_memory: return "not enough memory to read it";
        case cgltf_result_legacy_gltf: return "glTF 1.0; export it as glTF 2.0";
        case cgltf_result_data_too_short: return "its data is cut short";
        default: return "not a valid glTF file";
    }
}

// Whether the mesh's 32-bit indices can name every element an accessor counts.
// cgltf_validate() and floats() multiply the counts, so this comes before them.
bool
countable(const cgltf_data& data) {
    constexpr size_t MOST = std::numeric_limits<uint32_t>::max();
    return std::ranges::all_of(std::span(data.accessors, data.accessors_count), [](const cgltf_accessor& accessor) {
        return accessor.count <= MOST && accessor.sparse.count <= MOST;
    });
}

Data
load(const fs::path& file, std::string* why) {
    const std::string path = utf8(file);
    const cgltf_options options{};
    cgltf_data* raw = nullptr;
    cgltf_result result = cgltf_parse_file(&options, path.c_str(), &raw);
    Data data(raw);
    if (result == cgltf_result_success) {
        result = cgltf_load_buffers(&options, data.get(), path.c_str());
    }
    if (result == cgltf_result_success && !countable(*data)) {
        *why = std::format("one of its lists counts more than {}", std::numeric_limits<uint32_t>::max());
        return nullptr;
    }
    if (result == cgltf_result_success) {
        result = cgltf_validate(data.get());
    }
    if (result != cgltf_result_success) {
        *why = reason_of(result);
        return nullptr;
    }
    for (const char* const required : std::span(data->extensions_required, data->extensions_required_count)) {
        const std::string_view name = required;
        if (name == "KHR_draco_mesh_compression" || name == "EXT_meshopt_compression") {
            *why = std::format("its meshes are compressed ({}); export it without", name);
            return nullptr;
        }
    }
    return data;
}

// The bytes of a `data:` URI's base64; empty when they do not decode.
std::vector<std::byte>
data_uri_bytes(std::string_view uri) {
    constexpr size_t DIGITS = 4; // base64 writes three bytes as four digits, padded with =
    constexpr size_t BYTES = 3;
    const size_t comma = uri.find(',');
    if (comma == std::string_view::npos) {
        return {};
    }
    const std::string text(uri.substr(comma + 1));
    const size_t padding = text.size() - (text.find_last_not_of('=') + 1);
    const size_t size = text.size() / DIGITS * BYTES;
    if (size <= padding) {
        return {};
    }
    const cgltf_options options{};
    void* raw = nullptr;
    if (cgltf_load_buffer_base64(&options, size - padding, text.c_str(), &raw) != cgltf_result_success) {
        return {};
    }
    const std::unique_ptr<void, decltype(&std::free)> held(raw, &std::free);
    const auto* const bytes = static_cast<const std::byte*>(raw);
    return {bytes, bytes + (size - padding)};
}

int
add_image(const cgltf_image& image, const fs::path& file, MeshBuilder& builder) {
    if (image.buffer_view != nullptr) {
        const auto* const bytes = reinterpret_cast<const std::byte*>(cgltf_buffer_view_data(image.buffer_view));
        return builder.add_image(bytes == nullptr ? std::vector<std::byte>{}
                                                  : std::vector<std::byte>(bytes, bytes + image.buffer_view->size));
    }
    const std::string uri = image.uri != nullptr ? image.uri : "";
    if (uri.starts_with("data:")) {
        return builder.add_image(data_uri_bytes(uri));
    }
    std::string named = uri;
    named.resize(cgltf_decode_uri(named.data()));
    return builder.add_image(image_beside(file, std::move(named)));
}

// The image a texture shows: the plain one, or the KTX2 or WebP one that stands in for it.
const cgltf_image*
image_of(const cgltf_texture& texture) {
    if (texture.image != nullptr) {
        return texture.image;
    }
    return texture.basisu_image != nullptr ? texture.basisu_image : texture.webp_image;
}

// Which of a primitive's uv sets its material's image is laid out by.
int
uv_set(const cgltf_material* material) {
    return material != nullptr && material->has_pbr_metallic_roughness != 0
               ? material->pbr_metallic_roughness.base_color_texture.texcoord
               : 0;
}

SourceMaterial
read_material(const cgltf_data& data, const cgltf_material& material, size_t index, std::span<const int> images) {
    SourceMaterial out{.name = material.name != nullptr ? material.name : std::format("material_{}", index)};
    if (material.has_pbr_metallic_roughness != 0) {
        const cgltf_pbr_metallic_roughness& surface = material.pbr_metallic_roughness;
        std::ranges::copy(surface.base_color_factor, out.colour.begin());
        const cgltf_texture* const texture = surface.base_color_texture.texture;
        if (const cgltf_image* const image = texture == nullptr ? nullptr : image_of(*texture)) {
            out.base_colour = images[cgltf_image_index(&data, image)];
        }
    }
    out.cut_out = material.alpha_mode != cgltf_alpha_mode_opaque;
    return out;
}

// One attribute's values, `width` floats a vertex, and 1 for a value it does
// not hold; `count` vertices of `missing` when there is no `accessor`.
std::vector<float>
floats(const cgltf_accessor* accessor, size_t width, size_t count, float missing) {
    std::vector<float> out(count * width, missing);
    if (accessor == nullptr) {
        return out;
    }
    const size_t held = cgltf_num_components(accessor->type);
    std::vector<float> read(accessor->count * held);
    cgltf_accessor_unpack_floats(accessor, read.data(), read.size());
    for (size_t vertex = 0; vertex < std::min(count, size_t{accessor->count}); vertex++) {
        for (size_t i = 0; i < width; i++) {
            out[(vertex * width) + i] = i < held ? read[(vertex * held) + i] : 1.0F;
        }
    }
    return out;
}

// The corners of the primitive's triangle `row`: a list's, a strip's or a fan's.
std::array<size_t, 3>
triangle_corners(cgltf_primitive_type type, size_t row) {
    if (type == cgltf_primitive_type_triangle_strip) {
        const size_t odd = row % 2; // every other one is wound the other way
        return {row, row + 1 + odd, row + 2 - odd};
    }
    if (type == cgltf_primitive_type_triangle_fan) {
        return {0, row + 1, row + 2};
    }
    return {row * 3, (row * 3) + 1, (row * 3) + 2};
}

size_t
triangle_count(cgltf_primitive_type type, size_t corners) {
    switch (type) {
        case cgltf_primitive_type_triangles: return corners / 3;
        case cgltf_primitive_type_triangle_strip:
        case cgltf_primitive_type_triangle_fan: return corners < 3 ? 0 : corners - 2;
        default: return 0; // points and lines
    }
}

// Three floats of an attribute or a matrix as ufbx's.
ufbx_vec3
wide(const float* v) {
    ufbx_vec3 out{};
    out.x = static_cast<double>(v[0]);
    out.y = static_cast<double>(v[1]);
    out.z = static_cast<double>(v[2]);
    return out;
}

// A node's world matrix, or none for a skinned one, as ufbx's, which places points and normals.
ufbx_matrix
placement(const cgltf_node& node) {
    if (node.skin != nullptr) {
        return ufbx_identity_matrix;
    }
    constexpr size_t ROWS = 4;
    std::array<float, ROWS * ROWS> world{};
    cgltf_node_transform_world(&node, world.data());
    ufbx_matrix out{};
    for (size_t column = 0; column < ROWS; column++) {
        out.cols[column] = wide(&world[column * ROWS]);
    }
    return out;
}

vec3f_t
vec(const ufbx_vec3& v) {
    return {static_cast<float>(v.x), static_cast<float>(v.y), static_cast<float>(v.z)};
}

void
add_primitive(const cgltf_primitive& primitive, const ufbx_matrix& world, uint32_t material, MeshBuilder& builder) {
    const cgltf_accessor* const positions = cgltf_find_accessor(&primitive, cgltf_attribute_type_position, 0);
    if (positions == nullptr) {
        return;
    }
    constexpr size_t RGBA = 4;
    const size_t count = positions->count;
    const auto attribute = [&primitive](cgltf_attribute_type type, int set) {
        return cgltf_find_accessor(&primitive, type, set);
    };
    const std::vector<float> p = floats(positions, 3, count, 0.0F);
    const std::vector<float> n = floats(attribute(cgltf_attribute_type_normal, 0), 3, count, 0.0F);
    const std::vector<float> t =
        floats(attribute(cgltf_attribute_type_texcoord, uv_set(primitive.material)), 2, count, 0.0F);
    const std::vector<float> c = floats(attribute(cgltf_attribute_type_color, 0), RGBA, count, 1.0F);
    const ufbx_matrix normals = ufbx_matrix_for_normals(&world);
    const auto corner = [&](size_t at) {
        const size_t vertex = primitive.indices != nullptr ? cgltf_accessor_read_index(primitive.indices, at) : at;
        const ufbx_vec3 normal = ufbx_transform_direction(&normals, wide(&n[vertex * 3]));
        return SourceVertex{.position = vec(ufbx_transform_position(&world, wide(&p[vertex * 3]))),
                            .normal = vec(ufbx_vec3_normalize(normal)),
                            .u = t[vertex * 2],
                            .v = t[(vertex * 2) + 1],
                            .colour = packed_colour(std::span(c).subspan(vertex * RGBA).first<RGBA>())};
    };
    const size_t corners = primitive.indices != nullptr ? primitive.indices->count : count;
    for (size_t row = 0; row < triangle_count(primitive.type, corners); row++) {
        const auto [a, b, d] = triangle_corners(primitive.type, row);
        builder.triangle(material, {corner(a), corner(b), corner(d)});
    }
}

} // namespace

std::optional<SourceMesh>
read_gltf(const fs::path& file, std::string* why, const std::stop_token& stop) {
    const Data data = load(file, why);
    if (!data) {
        return std::nullopt;
    }
    MeshBuilder builder;
    std::vector<int> images;
    for (const cgltf_image& image : std::span(data->images, data->images_count)) {
        images.push_back(add_image(image, file, builder));
    }
    for (size_t i = 0; i < data->materials_count; i++) {
        builder.add_material(read_material(*data, data->materials[i], i, images));
    }
    for (size_t i = 0; i < data->nodes_count; i++) {
        const cgltf_node& node = data->nodes[i];
        if (node.mesh == nullptr) {
            continue;
        }
        if (stop.stop_requested()) {
            return std::nullopt;
        }
        const ufbx_matrix world = placement(node);
        builder.begin_object(node.name != nullptr ? node.name : std::format("node_{}", i),
                             ufbx_matrix_determinant(&world) < 0.0);
        for (const cgltf_primitive& primitive : std::span(node.mesh->primitives, node.mesh->primitives_count)) {
            const uint32_t material = primitive.material != nullptr
                                          ? static_cast<uint32_t>(cgltf_material_index(data.get(), primitive.material))
                                          : builder.plain_material();
            add_primitive(primitive, world, material, builder);
        }
    }
    return builder.finish(why);
}

} // namespace loupe::source
