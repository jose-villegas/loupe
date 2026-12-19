// The reference renderer on CPU: shadows, cutouts, indirect light and accumulation resets.
#include <array>
#include <cstdlib>

#include "checks.hpp"
#include "draw/denoise.hpp"
#include "draw/path_trace.hpp"
#include "mesh_squares.hpp"

namespace {

using namespace loupe;
using namespace loupe::test;

constexpr int WIDTH = 32;
constexpr int CENTRE = (WIDTH / 2 * WIDTH + WIDTH / 2) * 4;

void
denoise(Tally& check) {
    const draw::Guide wall{.normal = {0, 0, 1}, .depth = 2};
    const draw::Guide far{.normal = {0, 0, 1}, .depth = 4};
    const draw::Guide side{.normal = {1, 0, 0}, .depth = 2};
    const std::array guides{wall, wall, wall, far, side, draw::Guide{}};
    std::array<vec3f_t, guides.size()> input{}, output{};
    input[1].x = 1;
    input[3].y = input[4].z = input[5].x = 1;
    const draw::Denoise filter{.guides = guides,
                               .input = input,
                               .output = output,
                               .width = static_cast<int>(guides.size()),
                               .height = 1,
                               .horizontal = true,
                               .tolerance = 0.1F};
    filter.row(0);
    check(output[0].x > 0 && output[1].x < 0.5F && input[1].x == 1, "smooth noise without changing the film");
    check(output[2].y == 0 && output[2].z == 0 && output[5].x == 1, "respect depth, normal and sky edges");
}

ViewCamera
camera() {
    ViewCamera view = CAMERA;
    view.width = view.height = WIDTH;
    view.fx = view.fy = view.cx = view.cy = WIDTH / 2.0F;
    return view;
}

draw::SourcePicture
walls() {
    draw::SourcePicture picture;
    auto& mesh = picture.mesh;
    mesh.materials.resize(3);
    mesh.materials[1].cut_out = true;
    mesh.materials[1].colour[3] = 0;
    mesh.materials[2].colour = {1, 0, 0, 1};
    add(mesh, {.x0 = -4, .y0 = -4, .x1 = 4, .y1 = 4, .z = 2, .material = 0});
    // Blocks light arriving from the right without obscuring the centre pixel.
    add(mesh, {.x0 = 0.5F, .y0 = -1, .x1 = 1.5F, .y1 = 1, .z = 1, .material = 0});
    add(mesh, {.x0 = 0.5F, .y0 = -1, .x1 = 1.5F, .y1 = 1, .z = 1, .material = 1});
    // A red reflector behind the eye, facing the first wall.
    add(mesh, {.x0 = -100, .y0 = -100, .x1 = 100, .y1 = 100, .z = -1, .material = 2});
    add(mesh, {.x0 = -4, .y0 = -4, .x1 = 4, .y1 = 4, .z = 1000000, .material = 2});
    return picture;
}

void
contrast(Tally& check) {
    draw::SourcePicture picture;
    picture.mesh.materials.resize(2);
    picture.mesh.materials[1].colour = {0, 0, 0, 1};
    Square half{.x0 = -4, .y0 = -4, .x1 = 0, .y1 = 4, .z = 2, .material = 1};
    add(picture.mesh, half);
    half.x0 = 0;
    half.x1 = 4;
    half.material = 0;
    add(picture.mesh, half);
    draw::PathTrace trace(std::move(picture));
    trace.reset({{.first_object = 0, .objects = 2}}, {});
    project::Lighting sky;
    sky.sky = {.x = 1, .y = 1, .z = 1};
    const auto pixels = trace.sample(camera(), sky, {});
    check(pixels.at(CENTRE - 4) == 0 && pixels.at(CENTRE) == 255, "no dark fringe across black and white materials");
}

} // namespace

int
main(int argc, char** argv) {
    Tally check{.test = "path trace"};
    denoise(check);
    contrast(check);
    if (argc != 2) {
        return EXIT_FAILURE;
    }
    const auto bistro = project::read_lighting(argv[1]);
    check(!bistro.fallback && !bistro.lights.empty() && bistro.lights.front().object == "sun"
              && !bistro.lights.front().placed && bistro.lights.front().power.x > 1 && bistro.sky.z > bistro.sky.x,
          "the baked sun needs its live placement and the sky has its authored colour");
    draw::PathTrace trace(walls());
    project::Lighting rig;
    rig.indirect = 0; // Isolate direct visibility from light reflected by the blocker.
    rig.lights.push_back({.object = {}, .power = {1, 1, 1}, .toward = vec3f_normalize({1, 0, -1})});
    const draw::MeshPart wall{.first_object = 0, .objects = 1};
    const draw::MeshPart blocker{.first_object = 1, .objects = 1};
    const draw::MeshPart hole{.first_object = 2, .objects = 1};
    const draw::MeshPart red{.first_object = 3, .objects = 1};
    trace.reset({wall}, {});
    const auto lit = trace.sample(camera(), rig, {});
    check(lit.at(CENTRE) > 200 && trace.samples() == 1, "the world-space light reaches the wall");
    const draw::MeshPart distant{.first_object = 4, .objects = 1};
    trace.reset({distant, hole, wall, blocker}, {});
    check(trace.sample(camera(), rig, {}).at(CENTRE) == 0, "the blocker shadows the wall after reset");
    trace.reset({wall, hole}, {});
    check(trace.sample(camera(), rig, {}) == lit, "transparent cutouts pass primary and shadow rays");
    rig.lights.front().placed = false;
    trace.reset({wall}, {});
    check(trace.sample(camera(), rig, {}).at(CENTRE) == 0, "an unresolved sun emits no light");
    rig.lights.front().placed = true;
    rig.indirect = 1;
    rig.lights.front().toward = {.x = 0, .y = 0, .z = 1};
    trace.reset({wall, red}, {});
    std::vector<uint8_t> bounced;
    constexpr int PASSES = 8;
    for (int i = 0; i < PASSES; ++i) {
        bounced = trace.sample(camera(), rig, {});
    }
    check(bounced.at(CENTRE) > 0 && bounced.at(CENTRE + 1) == 0 && trace.samples() == PASSES,
          "the hidden red wall bounces colour onto the visible one");
    const std::stop_source stop;
    stop.request_stop();
    check(trace.sample(camera(), rig, stop.get_token()).empty() && trace.samples() == 0,
          "cancel discards partial film");
    return check.passed ? EXIT_SUCCESS : EXIT_FAILURE;
}
