// A scene beside its source: each pixel the engine leaves sky, the reference
// leaves empty, at stops along a moving camera, whether drawn from the scene's
// own source or from another version laid over it by its objects' names, and
// again once an object is moved and turned in the editor.
//
//   compare_view_test SCENE.scene.toml SOURCE.obj STRANGER OUT.bmp
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <limits>
#include <memory>
#include <optional>
#include <span>
#include <sstream>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "editor/placement.hpp"
#include "frames_fixture.hpp"
#include "imgui.h"
#include "window/compare_view.hpp"
#include "window/gpu.hpp"

namespace {

namespace fs = std::filesystem;
using loupe::Frame;
using loupe::Frames;
using loupe::Options;
using loupe::window::CompareView;
using loupe::window::Gpu;
using loupe::window::Picture;
using loupe::window::ReferenceAsk;
using loupe::window::ReferenceRead;

constexpr loupe::test::Checks CHECK{"compare view"};
constexpr std::array STOPS = {2, 60, 120};
constexpr double AGREE = 0.99;
constexpr float ORIGINAL_SCALE = 40.0F;
// With less of either, the stop shows nothing a skyline could be wrong about.
constexpr double LEAST_SHARE = 0.1;

// Draws `view`'s reference as large as the frame at the window's corner, and reads the window back.
std::optional<Picture>
tick(Gpu& gpu, CompareView& view, const Frames& frames) {
    if (!gpu.begin_frame()) {
        return std::nullopt;
    }
    const Frame frame = frames.frame();
    loupe::window::draw_reference(view, frames, frame.width, frame.height);
    ImGui::GetForegroundDrawList()->AddImage(view.reference->picture(), {0, 0},
                                             {static_cast<float>(frame.width), static_cast<float>(frame.height)});
    std::string why;
    return gpu.end_frame_read_back(&why);
}

// `source` as its author might have kept it: the same names, forty times as large, and moved.
void
write_original(const fs::path& source, // NOLINT(bugprone-easily-swappable-parameters): from, then to
               const fs::path& original) {
    std::string text;
    for (const std::string& line : loupe::test::lines(loupe::test::read_file(source))) {
        std::istringstream words(line);
        std::string word;
        vec3f_t at{};
        if (words >> word >> at.x >> at.y >> at.z && word == "v") {
            text += std::format("v {} {} {}\n", (at.x * ORIGINAL_SCALE) + 7.0F, at.y * ORIGINAL_SCALE,
                                (at.z * ORIGINAL_SCALE) - 3.0F);
        } else {
            text += line + "\n";
        }
    }
    loupe::test::write_file(original, text);
}

// How much of the two pictures is sky in both or in neither, and how much of the frame is sky.
struct Skyline {
    double agree = 0.0;
    double sky = 0.0;
};

Skyline
skyline(const Frame& frame, const Picture& reference) {
    const auto width = static_cast<size_t>(frame.width);
    const auto height = static_cast<size_t>(frame.height);
    const auto across = static_cast<size_t>(reference.width);
    // The sky's colour is the upper left corner's in both, the frame's rows from the bottom up.
    const auto board = [&](size_t x, size_t y) {
        return std::ranges::equal(frame.bgr.subspan(((height - 1 - y) * frame.stride) + (x * 3), 3),
                                  frame.bgr.subspan((height - 1) * frame.stride, 3));
    };
    const std::span<const uint8_t> rgba(reference.rgba);
    const auto drawn = [&](size_t x, size_t y) {
        return std::ranges::equal(rgba.subspan(((y * across) + x) * Picture::CHANNELS, 3), rgba.first(3));
    };
    size_t agree = 0;
    size_t sky = 0;
    for (size_t y = 0; y < height; y++) {
        for (size_t x = 0; x < width; x++) {
            agree += board(x, y) == drawn(x, y) ? 1U : 0U;
            sky += board(x, y) ? 1U : 0U;
        }
    }
    const auto all = static_cast<double>(width * height);
    return {.agree = static_cast<double>(agree) / all, .sky = static_cast<double>(sky) / all};
}

// The reference `ask` names, both props in it, laid over the scene by `matched` names.
std::optional<CompareView>
reference(Gpu& gpu, const ReferenceAsk& ask, int matched) {
    ReferenceRead read = loupe::window::read_reference(ask, {});
    std::string why;
    std::optional<CompareView> view = loupe::window::open_compare(gpu, std::move(read), &why);
    const int names = view && view->alignment ? view->alignment->matched : 0;
    if (!CHECK(view && view->parts.size() == 2 && names == matched,
               std::format("both props have their reference, {} names shared {}", names, why))) {
        return std::nullopt;
    }
    return view;
}

bool
agrees(Gpu& gpu, CompareView& view, const Frames& frames) {
    const std::optional<Picture> picture = tick(gpu, view, frames);
    if (!picture) {
        return CHECK(false, "the window reads back");
    }
    const Skyline line = skyline(frames.frame(), *picture);
    return CHECK(line.agree >= AGREE && line.sky > LEAST_SHARE && line.sky < 1.0 - LEAST_SHARE,
                 std::format("{}, frame {}: {:.2f}% of the skyline agrees, {:.0f}% of the frame sky", view.name,
                             frames.index() - 1, 100.0 * line.agree, 100.0 * line.sky));
}

int
run(std::span<char*> args) {
    if (args.size() != 5) {
        std::fputs("usage: compare_view_test SCENE.scene.toml SOURCE.obj STRANGER OUT.bmp\n", stderr);
        return EXIT_FAILURE;
    }
    std::string why;
    const std::unique_ptr<Gpu> gpu = Gpu::open("compare view test", &why, 1.0F, true);
    if (gpu == nullptr) {
        std::fprintf(stderr, "compare view: %s\n", why.c_str());
        return EXIT_FAILURE;
    }
    Options options;
    options.scene = fs::absolute(args[1]);
    options.out_bmp = args[4];
    const std::unique_ptr<Frames> frames = loupe::test::open_or_report("compare view", options);
    if (frames == nullptr) {
        return EXIT_FAILURE;
    }
    frames->keep_checkpoints(std::numeric_limits<size_t>::max());
    const ReferenceAsk ask = {
        .scene = options.scene, .other = {}, .config = {}, .unpack = !gpu->device().block_textures};
    ReferenceAsk original = ask;
    original.other = fs::absolute(args[4]).replace_filename("original.obj");
    write_original(args[2], original.other);
    ReferenceAsk stranger = ask;
    stranger.other = fs::absolute(args[3]);
    const ReferenceRead refused = loupe::window::read_reference(stranger, {});
    bool ok = CHECK(!refused.picture && !refused.why.empty(), "a file that shares no names is refused: " + refused.why);
    std::optional<CompareView> own = reference(*gpu, ask, 0);
    std::optional<CompareView> other = reference(*gpu, original, 1);
    if (!own || !other) {
        return EXIT_FAILURE;
    }
    loupe::test::Straight unused;
    for (const int stop : STOPS) {
        ok &= loupe::test::step_straight(*frames, stop + 1, STOPS, &unused);
        ok &= agrees(*gpu, *own, *frames);
        ok &= agrees(*gpu, *other, *frames);
    }
    const loupe::editor::Placement moved = {
        .position = {0.5F, 0.2F, 1.5F}, .rotation_deg = {20.0F, 100.0F, -15.0F}, .scale = {1.0F, 1.0F, 1.0F}};
    ok &= CHECK(frames->place("near", loupe::editor::to_transform(moved)), "a prop is moved and turned");
    ok &= agrees(*gpu, *own, *frames);
    ok &= agrees(*gpu, *other, *frames);
    return ok ? EXIT_SUCCESS : EXIT_FAILURE;
}

} // namespace

int
main(int argc, char** argv) {
    return run(std::span(argv, static_cast<size_t>(argc)));
}
