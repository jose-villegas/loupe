// What the selected camera sees, in the Viewport's lower right corner.
#pragma once

#include <chrono>
#include <cstdint>
#include <memory>
#include <string>
#include <tuple>

#include "engine/frames.hpp"
#include "engine/second_view.hpp"
#include "imgui_internal.h"
#include "options.hpp"
#include "window/editor.hpp"
#include "window/frame_texture.hpp"
#include "window/gpu.hpp"

namespace loupe::window {

struct CameraView {
    explicit CameraView(Gpu& of) : gpu(of) {}

    Gpu& gpu;
    std::string camera; // the one the corner shows this tick; empty for none

    // A moment as told apart from another: the edits counted, the time and the camera.
    using Told = std::tuple<uint64_t, uint32_t, std::string>;
    Told asked, drawn;
    std::string failed;    // the camera no picture came of, not asked for again
    int64_t main_seen = 0; // the main view's engine frames (Frames::drawn()) when last asked
    std::chrono::steady_clock::time_point current_at;
    double draw_ms = 0;
    bool shown = false; // whether the corner had room for it this tick
    std::unique_ptr<FrameTexture> texture;
    std::unique_ptr<SecondView> view; // last: its thread ends first
};

// The selected camera when the corner should show it: with the marks shown, not looked through already.
std::string corner_camera(const Editor& editor, const Frames& frames);
// Asks for what `frames` shows through view.camera when that changed, and takes the picture that came.
void step_camera_view(CameraView& view, const Frames& frames, const Options& options);
// Draws the picture in the lower right of `panel` where it has room; true when it was clicked.
bool draw_camera_view(CameraView& view, const ImRect& panel);

} // namespace loupe::window
