// What every Frames test does: open a scene, step it straight while keeping
// frames' bytes, then seek and compare.
#pragma once

#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <functional>
#include <limits>
#include <map>
#include <memory>
#include <span>
#include <string>
#include <vector>

#include "engine/frames.hpp"

namespace loupe::test {

// Frame index to the bytes stepping straight to it drew.
using Straight = std::map<int, std::vector<uint8_t>>;

// The run `options` asks for, opened by `open`; null, said on stderr under
// `test`'s name, when it cannot open.
inline std::unique_ptr<Frames>
open_or_report(const char* test, const Options& options,
               std::unique_ptr<Frames> (*open)(const Options&, std::string*) = &Frames::open) {
    std::string why;
    std::unique_ptr<Frames> frames = open(options, &why);
    if (frames == nullptr) {
        std::fprintf(stderr, "%s: %s\n", test, why.c_str());
    }
    return frames;
}

// The camera a test looks through: its last argument past the `expected`
// ones, or the scene's first camera without one.
inline std::string
camera_after(std::span<char*> args, size_t expected) {
    return args.size() > expected ? args.back() : "";
}

// For a test run as `TEST SCENE.apak out.bmp ... [CAMERA]` with `expected`
// arguments before CAMERA: the scene, writing its BMP there, keeping every
// checkpoint. Null, said on stderr with `usage`, for another count or a scene
// that does not open.
inline std::unique_ptr<Frames>
open_test(const char* test, std::span<char*> args, size_t expected, const char* usage) {
    if (args.size() != expected && args.size() != expected + 1) {
        std::fprintf(stderr, "usage: %s %s [CAMERA]\n", test, usage);
        return nullptr;
    }
    Options options;
    options.scene = args[1];
    options.out_bmp = args[2];
    options.render.camera = camera_after(args, expected);
    std::unique_ptr<Frames> frames = open_or_report(test, options);
    if (frames != nullptr) {
        frames->keep_checkpoints(std::numeric_limits<size_t>::max());
    }
    return frames;
}

inline std::vector<uint8_t>
pixels(const Frames& frames) {
    const Frame frame = frames.frame();
    return {frame.bgr.begin(), frame.bgr.end()};
}

// Steps until frame `to` - 1 is shown, keeping the bytes of each frame in
// `keep` (every frame when empty) and judging each step with `each`, given the
// shown frame; false when a step or a judgement failed.
inline bool
step_straight(Frames& frames, int to, std::span<const int> keep, Straight* straight,
              const std::function<bool(int shown)>& each = {}) {
    bool ok = true;
    while (frames.index() < to) {
        ok &= frames.step(frames.dt_ms());
        const int shown = frames.index() - 1;
        if (keep.empty() || std::ranges::find(keep, shown) != keep.end()) {
            (*straight)[shown] = pixels(frames);
        }
        ok &= !each || each(shown);
    }
    return ok;
}

// open_test for `TEST SCENE.apak out.bmp`, then step_straight until frame
// `to` - 1 is shown, every frame kept in `straight`; `*ok` is the steps'
// verdict. Null when the scene did not open.
inline std::unique_ptr<Frames>
open_stepped(const char* test, std::span<char*> args, int to, Straight* straight, bool* ok) {
    std::unique_ptr<Frames> frames = open_test(test, args, 3, "SCENE.apak out.bmp");
    if (frames != nullptr) {
        *ok = step_straight(*frames, to, {}, straight);
    }
    return frames;
}

// Where two frames' bytes, bottom-up rows `stride` bytes long, differ, said on stderr.
inline void
say_differs(const char* test, std::span<const uint8_t> was, std::span<const uint8_t> now, size_t stride) {
    if (was.size() != now.size() || stride == 0) {
        std::fprintf(stderr, "%s:   %zu bytes then %zu, %zu a row\n", test, was.size(), now.size(), stride);
        return;
    }
    size_t bytes = 0;
    size_t low = SIZE_MAX, high = 0, left = SIZE_MAX, right = 0; // rows from the bottom, columns in bytes
    for (size_t at = 0; at < was.size(); at++) {
        if (was[at] != now[at]) {
            bytes++;
            low = std::min(low, at / stride);
            high = std::max(high, at / stride);
            left = std::min(left, at % stride);
            right = std::max(right, at % stride);
        }
    }
    if (bytes > 0) {
        std::fprintf(stderr, "%s:   %zu bytes differ, rows %zu-%zu from the bottom, x %zu-%zu\n", test, bytes, low,
                     high, left / 3, right / 3);
    }
}

// Seeks to frame `index` and compares its bytes with `expected`, said on stderr.
inline bool
same(const char* test, Frames& frames, int index, const std::vector<uint8_t>& expected, const char* what) {
    const bool sought = frames.seek(index);
    const std::vector<uint8_t> now = sought ? pixels(frames) : std::vector<uint8_t>{};
    const bool ok = sought && now == expected;
    std::fprintf(stderr, "%s: %s frame %d %s\n", test, what, index, ok ? "same" : sought ? "DIFFERS" : "NOT SOUGHT");
    if (sought && !ok) {
        say_differs(test, expected, now, frames.frame().stride);
    }
    return ok;
}

// same() for every frame of `targets`, in order, against `straight`.
inline bool
same_each(const char* test, Frames& frames, std::span<const int> targets, const Straight& straight, const char* what) {
    bool ok = true;
    for (const int target : targets) {
        const auto kept = straight.find(target);
        ok &= kept != straight.end() && same(test, frames, target, kept->second, what);
    }
    return ok;
}

} // namespace loupe::test
