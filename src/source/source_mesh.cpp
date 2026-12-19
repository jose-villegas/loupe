#include "source/source_mesh.hpp"

#include <algorithm>
#include <array>
#include <bit>
#include <cmath>
#include <exception>
#include <format>
#include <fstream>
#include <iterator>
#include <limits>
#include <new>
#include <string_view>
#include <utility>

#include <ufbx.h>

#include "paths.hpp"
#include "project/demos.hpp"
#include "source/mesh_builder.hpp"
#include "tools.hpp"
#include "update/sha256.hpp"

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

// A bundled demo is a copy without Git. Its source may already be in the
// checkout this build uses. Keep the pointer intact for demo refreshes.
fs::path
demo_source(const fs::path& file, std::string* why, const std::stop_token& stop) {
    const fs::path folder = project::demos_around(file);
    if (folder.empty()) {
        *why = std::format("{0}: only its Git LFS pointer is here; git lfs pull -I \"**/{0}\" -X \"\" fetches it",
                           utf8(file.filename()));
        return {};
    }
    const fs::path checkout = autana_dir();
    const fs::path relative = fs::absolute(file).lexically_normal().lexically_relative(folder);
    *why = std::format(
        "{}: this demo contains only a Git LFS pointer. Open the source in a checkout with the art fetched.",
        utf8(file.filename()));
    if (checkout.empty() || !relative.generic_string().starts_with("launcher/demo/")) {
        return {};
    }
    fs::path candidate = checkout / relative;
    std::ifstream pointer(file);
    std::string version, oid;
    std::getline(pointer, version);
    std::getline(pointer, oid);
    const std::string hash = update::sha256_file(candidate, stop);
    if (stop.stop_requested()) {
        *why = "cancelled";
        return {};
    }
    if (hash.empty() || oid != "oid sha256:" + hash) {
        return {};
    }
    why->clear();
    return candidate;
}

// How many bytes the UTF-8 letter `text` starts with takes; 0 when it starts with none.
size_t
letter_bytes(std::string_view text) {
    // The least letter that needs so many bytes, and the last; the surrogates between are none.
    constexpr std::array<uint32_t, 5> LEAST{0, 0, 0x80, 0x800, 0x10000};
    constexpr uint32_t LAST = 0x10FFFF;
    constexpr uint32_t SURROGATES = 0xD800;
    constexpr uint32_t PAST_SURROGATES = 0xE000;
    const auto lead = static_cast<uint8_t>(text.front());
    const auto bytes = static_cast<size_t>(std::countl_one(lead)); // the lead's high ones count them
    if (bytes == 0) {
        return 1;
    }
    if (bytes == 1 || bytes >= LEAST.size() || bytes > text.size()) {
        return 0;
    }
    uint32_t letter = lead & (0x7FU >> bytes);
    for (const char next : text.substr(1, bytes - 1)) {
        if (std::countl_one(static_cast<uint8_t>(next)) != 1) {
            return 0;
        }
        letter = (letter << 6U) | (static_cast<uint8_t>(next) & 0x3FU);
    }
    const bool surrogate = letter >= SURROGATES && letter < PAST_SURROGATES;
    return letter < LEAST.at(bytes) || letter > LAST || surrogate ? 0 : bytes;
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

std::string
as_utf8(std::string_view name) {
    std::string out;
    while (!name.empty()) {
        const size_t bytes = letter_bytes(name);
        if (bytes > 0) {
            out += name.substr(0, bytes);
        } else {
            const auto letter = static_cast<unsigned char>(name.front()); // 0x80 to 0xFF: two bytes in UTF-8
            out += static_cast<char>(0xC0U | (letter >> 6U));
            out += static_cast<char>(0x80U | (letter & 0x3FU));
        }
        name.remove_prefix(std::max<size_t>(bytes, 1));
    }
    return out;
}

fs::path
image_beside(const fs::path& file, std::string named) {
    std::ranges::replace(named, '\\', '/');
    return (file.parent_path() / from_utf8(as_utf8(named))).lexically_normal();
}

void
MeshBuilder::begin_object(std::string_view name, bool mirrored) {
    end_object();
    name_ = as_utf8(name);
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
    material.name = as_utf8(material.name);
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

std::vector<std::string_view>
suffixes() {
    std::vector<std::string_view> read;
    std::ranges::transform(FORMATS, std::back_inserter(read), &Format::suffix);
    return read;
}

bool
reads(const fs::path& file) {
    return format_of(file) != nullptr;
}

void
drop_geometry(SourceMesh& mesh) {
    // Assigning `{}` would keep each vector's memory; a swap with an empty one frees it.
    std::vector<SourceVertex>().swap(mesh.vertices);
    std::vector<uint32_t>().swap(mesh.indices);
    for (SourceImage& image : mesh.images) {
        std::vector<std::byte>().swap(image.bytes);
    }
}

void
append(SourceMesh& to, SourceMesh from) {
    const auto vertices = static_cast<uint32_t>(to.vertices.size());
    const auto indices = static_cast<uint32_t>(to.indices.size());
    const auto rows = static_cast<uint32_t>(to.row_of.size());
    const auto objects = static_cast<uint32_t>(to.objects.size());
    const auto materials = static_cast<uint32_t>(to.materials.size());
    const auto images = static_cast<int>(to.images.size());
    std::ranges::for_each(from.indices, [vertices](uint32_t& index) { index += vertices; });
    std::ranges::for_each(from.row_of, [rows](uint32_t& row) { row += rows; });
    for (SourceRange& range : from.ranges) {
        range.first_index += indices;
        range.object += objects;
        range.material += materials;
    }
    for (SourceObject& object : from.objects) {
        object.first_row += rows;
    }
    for (SourceMaterial& material : from.materials) {
        for (int* const image : {&material.base_colour, &material.opacity}) {
            *image += *image == SourceMaterial::NO_IMAGE ? 0 : images;
        }
    }
    const auto move_behind = [](auto& all, auto& more) {
        all.insert(all.end(), std::make_move_iterator(more.begin()), std::make_move_iterator(more.end()));
    };
    move_behind(to.vertices, from.vertices);
    move_behind(to.indices, from.indices);
    move_behind(to.row_of, from.row_of);
    move_behind(to.ranges, from.ranges);
    move_behind(to.objects, from.objects);
    move_behind(to.materials, from.materials);
    move_behind(to.images, from.images);
    to.images_missing += from.images_missing;
}

std::optional<SourceMesh>
read_source(const fs::path& file, std::string* why, const std::stop_token& stop) {
    const Format* const format = format_of(file);
    if (format == nullptr) {
        *why = std::format("{}: not a .fbx, .obj, .glb or .gltf", utf8(file.filename()));
        return std::nullopt;
    }
    std::string reason;
    std::optional<SourceMesh> mesh;
    try {
        const fs::path source = lfs_pointer(file) ? demo_source(file, why, stop) : file;
        if (source.empty()) {
            return std::nullopt;
        }
        mesh = format->read(source, &reason, stop);
    } catch (const std::bad_alloc&) {
        reason = "not enough memory to read it";
    } catch (const std::exception& failed) {
        reason = failed.what();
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
