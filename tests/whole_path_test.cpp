// A window's run covers the scene's longest director when --frames is not
// given, exactly --frames when it is, and the provider's own run when still (--dt 0).
#include <cstdint>
#include <cstdio>
#include <memory>
#include <optional>
#include <span>

#include "frames_fixture.hpp"

namespace {

constexpr const char TEST[] = "whole_path_test";
constexpr const char USAGE[] = "SCENE.apak out.bmp [CAMERA]";
// The arguments before CAMERA, the program's own name first.
constexpr size_t ARGS = 3;
// Any count shorter than the path and past the window's first seekable frame.
constexpr int GIVEN_FRAMES = loupe::Frames::FIRST_SEEKABLE + 3;

std::unique_ptr<loupe::Frames>
open_whole(const loupe::Options& options) {
    return loupe::test::open_or_report(TEST, options, &loupe::open_whole_path);
}

} // namespace

int
main(int argc, char** argv) {
    const std::span<char*> args(argv, static_cast<size_t>(argc));
    if (args.size() != ARGS && args.size() != ARGS + 1) {
        std::fprintf(stderr, "usage: %s %s\n", TEST, USAGE);
        return 2;
    }
    loupe::Options options;
    options.scene = args[1];
    options.out_bmp = args[2];
    options.render.camera = loupe::test::camera_after(args, ARGS);

    int own = 0;
    if (std::unique_ptr<loupe::Frames> plain = loupe::test::open_or_report(TEST, options)) {
        own = plain->count();
    } else {
        return 1;
    }

    std::unique_ptr<loupe::Frames> whole = open_whole(options);
    if (whole == nullptr) {
        return 1;
    }
    const std::optional<uint32_t> path_ms = whole->path_ms();
    if (!path_ms) {
        std::fprintf(stderr, "%s: %s has no camera path\n", TEST, args[1]);
        return 1;
    }
    // Sponza's tour outlasts the initially active camera, even in a standalone pack.
    constexpr uint32_t TOUR_MS = 45000;
    const int expected = loupe::frames_on_path(TOUR_MS, whole->dt_ms());
    if (whole->count() != expected || expected <= own) {
        std::fprintf(stderr, "%s: %d frames with a %u ms camera and a %u ms tour at %u ms, %d expected; default %d\n",
                     TEST, whole->count(), *path_ms, TOUR_MS, whole->dt_ms(), expected, own);
        return 1;
    }
    whole.reset();

    loupe::Options still = options;
    still.dt_ms = 0;
    if (const std::unique_ptr<loupe::Frames> frames = open_whole(still); frames == nullptr || frames->count() != own) {
        std::fprintf(stderr, "%s: --dt 0 did not keep the provider's own %d frames\n", TEST, own);
        return 1;
    }

    options.frames = GIVEN_FRAMES;
    const std::unique_ptr<loupe::Frames> given = open_whole(options);
    if (given == nullptr) {
        return 1;
    }
    if (given->count() != GIVEN_FRAMES) {
        std::fprintf(stderr, "%s: --frames %d gave %d frames\n", TEST, GIVEN_FRAMES, given->count());
        return 1;
    }
    return 0;
}
