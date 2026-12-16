// A source mesh on the GPU: every triangle given to it is drawn, by the GPU's
// own count; the nearest surface shows; a cut-out's hole shows what is behind;
// a pixel names its triangle's row in the file; and a tint, a highlight and a
// DirectX block texture colour the pixels they should.
#include <array>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <format>
#include <memory>
#include <optional>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "imgui.h"
#include "source/mesh_builder.hpp"
#include "source/texels.hpp"
#include "window/gpu.hpp"
#include "window/mesh_view.hpp"

using namespace loupe::source;
using namespace loupe::window;
using loupe::ViewCamera;
using loupe::draw::GpuDevice;
using loupe::draw::SourcePicture;
using loupe::test::Checks;

namespace {

// Whether every check held.
bool passed = true;

void
check(bool ok, const std::string& what) {
    passed &= Checks{"mesh view"}(ok, what);
}

constexpr int SIDE = 200;

// At the origin, looking down +z, a point one unit right of the middle at distance 1 lands at the picture's edge.
constexpr ViewCamera CAMERA = {.eye = {},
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

enum class Channel : uint8_t { Red, Green, Blue };

struct Square {
    float x0, y0, x1, y1, z;
    uint32_t material;
};

// Adds `square` facing the camera as an object of two rows.
void
add(SourceMesh& mesh, const Square& square) {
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
                                 .colour = WHITE});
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

// Draws one window tick with `view`'s picture at its corner, and reads it back.
std::optional<Picture>
tick(Gpu& gpu, MeshView& view, const ViewCamera& camera) {
    if (!gpu.begin_frame()) {
        return std::nullopt;
    }
    view.draw(camera);
    check(view.waiting(), "a draw waits for its frame");
    ImGui::GetForegroundDrawList()->AddImage(view.picture(), {0, 0},
                                             {static_cast<float>(camera.width), static_cast<float>(camera.height)});
    std::string why;
    std::optional<Picture> picture = gpu.end_frame_read_back(&why);
    check(picture.has_value() && !view.waiting(), "the window reads back, the draw done: " + why);
    return picture;
}

std::array<int, 3>
pixel(const Picture& picture, int x, int y) {
    const size_t at = ((static_cast<size_t>(y) * static_cast<size_t>(picture.width)) + static_cast<size_t>(x)) * 4;
    return {picture.rgba.at(at), picture.rgba.at(at + 1), picture.rgba.at(at + 2)};
}

// An image left half clear, right half solid: 8x8 in BC1 blocks, whose clear texels are black at no opacity.
Texels
half_clear() {
    // Two equal end colours in the one-bit-opacity order: index 3 is clear, index 0 the colour, here red.
    constexpr std::array<uint8_t, 8> CLEAR = {0x00, 0xF8, 0x00, 0xF8, 0xFF, 0xFF, 0xFF, 0xFF};
    constexpr std::array<uint8_t, 8> SOLID = {0x00, 0xF8, 0x00, 0xF8, 0x00, 0x00, 0x00, 0x00};
    Texels texels{.format = TexelFormat::Bc1, .width = 8, .height = 8, .mips = 1, .bytes = {}};
    for (const auto& block : {CLEAR, SOLID, CLEAR, SOLID}) {
        for (const uint8_t byte : block) {
            texels.bytes.push_back(std::byte{byte});
        }
    }
    return texels;
}

// A green wall, a red square before its left half, and a cut-out before its right half whose left side is a hole.
void
surfaces(Gpu& gpu, bool unpack) {
    SourcePicture source;
    source.mesh.materials = {{.name = "green", .colour = {0, 1, 0, 1}},
                             {.name = "red", .colour = {1, 0, 0, 1}},
                             {.name = "leaf", .base_colour = 0, .cut_out = true}};
    source.mesh.images.resize(1);
    source.images.emplace_back(unpack ? unpacked(half_clear()) : half_clear());
    add(source.mesh, {.x0 = -4, .y0 = -4, .x1 = 4, .y1 = 4, .z = 4, .material = 0});
    add(source.mesh, {.x0 = -1, .y0 = -1, .x1 = 0, .y1 = 1, .z = 2, .material = 1});
    add(source.mesh, {.x0 = 0, .y0 = -1, .x1 = 1, .y1 = 1, .z = 2, .material = 2});
    std::string why;
    const std::unique_ptr<MeshView> view = MeshView::make(gpu, source, &why);
    check(view != nullptr, "the mesh fits the GPU: " + why);
    if (view == nullptr) {
        return;
    }
    const std::optional<Picture> plain = tick(gpu, *view, CAMERA);
    if (!plain) {
        return;
    }
    // At distance 2, the red square ends at x 50..100, the cut-out's hole at 100..125, its leaf at 125..150.
    const auto is = [&](const Picture& picture, int x, Channel channel, const std::string& what) {
        const std::array<int, 3> colour = pixel(picture, x, SIDE / 2);
        const auto at = static_cast<size_t>(channel);
        check(colour.at(at) > 150 && colour.at((at + 1) % colour.size()) < 60,
              std::format("{}: {} {} {}", what, colour[0], colour[1], colour[2]));
    };
    is(*plain, 75, Channel::Red, "the nearer square hides the wall");
    is(*plain, 112, Channel::Green, "the wall shows through the hole");
    is(*plain, 137, Channel::Red, "the leaf is drawn");
    is(*plain, 20, Channel::Green, "the wall shows beside them");
    check(view->drawing().row_at(75, 60).value_or(99) / 2 == 1, "a pixel of the square names its rows");
    check(view->drawing().row_at(112, 60).value_or(99) / 2 == 0, "a pixel of the hole names the wall's rows");
    check(view->drawing().row_at(52, 148) != view->drawing().row_at(98, 52),
          "the square's two triangles have their own rows");
    check(!view->drawing().row_at(-1, 0) && !view->drawing().row_at(0, SIDE), "a pixel outside names none");

    constexpr uint32_t BLUE = 0xFFFF0000;
    constexpr uint32_t RED = 0xFF0000FF;
    const std::vector<uint32_t> rows = {BLUE, BLUE, BLUE, BLUE, RED, RED};
    view->drawing().tint(rows);
    if (const std::optional<Picture> tinted = tick(gpu, *view, CAMERA)) {
        is(*tinted, 20, Channel::Blue, "the wall takes its rows' tint");
        is(*tinted, 137, Channel::Red, "the leaf takes its own");
        is(*tinted, 112, Channel::Blue, "the hole stays a hole under a tint");
    }
    view->drawing().tint({});
    view->drawing().highlight(0);
    if (const std::optional<Picture> marked = tick(gpu, *view, CAMERA)) {
        check(pixel(*marked, 20, SIDE / 2)[0] > 120, "the highlighted wall turns orange");
        is(*marked, 75, Channel::Red, "the square before it does not change");
    }
    view->drawing().highlight(std::nullopt);
    mat4f_t aside = mat4f_identity();
    aside.m[0][3] = 100.0F;
    view->drawing().place(aside);
    if (tick(gpu, *view, CAMERA)) {
        check(!view->drawing().row_at(75, 60), "a mesh placed out of sight leaves the background");
    }
}

// OBJECTS strips of TRIANGLES each, more than 16-bit indices could name in all, counted by the GPU.
void
every_triangle(Gpu& gpu) {
    constexpr uint32_t OBJECTS = 48;
    constexpr uint32_t TRIANGLES = 45'000;
    SourcePicture source;
    source.mesh.materials = {{.name = "plain"}};
    for (uint32_t object = 0; object < OBJECTS; object++) {
        const auto first = static_cast<uint32_t>(source.mesh.vertices.size());
        const auto row = static_cast<uint32_t>(source.mesh.row_of.size());
        for (uint32_t i = 0; i < TRIANGLES + 2; i++) {
            const vec3f_t at = {.x = -2.0F + (4.0F * static_cast<float>(i) / static_cast<float>(TRIANGLES)),
                                .y = -1.0F + (static_cast<float>(object + (i % 2)) / 24.0F),
                                .z = 2.0F};
            source.mesh.vertices.push_back(
                {.position = at, .normal = {.x = 0, .y = 0, .z = -1}, .u = 0, .v = 0, .colour = WHITE});
        }
        source.mesh.ranges.push_back({.first_index = static_cast<uint32_t>(source.mesh.indices.size()),
                                      .index_count = TRIANGLES * 3,
                                      .object = object,
                                      .material = 0});
        for (uint32_t i = 0; i < TRIANGLES; i++) {
            source.mesh.indices.insert(source.mesh.indices.end(), {first + i, first + i + 1, first + i + 2});
            source.mesh.row_of.push_back(row + i);
        }
        source.mesh.objects.push_back({.name = "strip", .first_row = row, .rows = TRIANGLES});
    }
    std::string why;
    const std::unique_ptr<MeshView> view = MeshView::make(gpu, source, &why);
    check(view != nullptr, "2.16 million triangles fit the GPU: " + why);
    const GpuDevice& device = gpu.device();
    VkQueryPoolCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_QUERY_POOL_CREATE_INFO;
    info.queryType = VK_QUERY_TYPE_PIPELINE_STATISTICS;
    info.queryCount = 1;
    info.pipelineStatistics = VK_QUERY_PIPELINE_STATISTIC_INPUT_ASSEMBLY_PRIMITIVES_BIT;
    VkQueryPool counts = VK_NULL_HANDLE;
    if (view == nullptr || vkCreateQueryPool(device.device, &info, nullptr, &counts) != VK_SUCCESS) {
        check(false, "the GPU counts what it draws");
        return;
    }
    if (gpu.begin_frame()) {
        gpu.before_panels([counts](VkCommandBuffer commands) {
            vkCmdResetQueryPool(commands, counts, 0, 1);
            vkCmdBeginQuery(commands, counts, 0, 0);
        });
        view->draw(CAMERA);
        gpu.before_panels([counts](VkCommandBuffer commands) { vkCmdEndQuery(commands, counts, 0); });
        gpu.end_frame();
    }
    uint64_t drawn = 0;
    check(vkGetQueryPoolResults(device.device, counts, 0, 1, sizeof drawn, &drawn, sizeof drawn,
                                VK_QUERY_RESULT_64_BIT | VK_QUERY_RESULT_WAIT_BIT)
              == VK_SUCCESS,
          "the count is read");
    vkDestroyQueryPool(device.device, counts, nullptr);
    check(drawn == uint64_t{OBJECTS} * TRIANGLES, std::format("the GPU was given {} triangles", drawn));
    std::printf("mesh view: %llu triangles in %zu MB\n", static_cast<unsigned long long>(drawn),
                view->drawing().memory_bytes() >> 20U);
}

} // namespace

int
main() {
    std::string why;
    const std::unique_ptr<Gpu> gpu = Gpu::open("mesh view test", &why, 1.0F, true);
    if (gpu == nullptr) {
        std::fprintf(stderr, "mesh view: %s\n", why.c_str());
        return EXIT_FAILURE;
    }
    if (gpu->device().block_textures) {
        surfaces(*gpu, false);
    }
    surfaces(*gpu, true);
    every_triangle(*gpu);
    return passed ? EXIT_SUCCESS : EXIT_FAILURE;
}
