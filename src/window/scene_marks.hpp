// The scene's origin and its objects without a mesh, drawn by ImGui over a
// view's picture and never into it: an icon each, and the selected one's shape.
#pragma once

#include <string>

#include "draw/depth_copy.hpp"
#include "engine/frames.hpp"
#include "window/editor.hpp"
#include "window/panels.hpp"

namespace loupe::window {

// The view they are drawn over: its camera, where its picture is, the scene
// camera it looks through (empty for none), and the picture's depth, without
// which no mark is behind anything.
struct MarkedView {
    ViewCamera camera;
    FrameRect frame;
    std::string through;
    const draw::PictureDepth* depth = nullptr;
};

// The object whose icon is under the mouse, with no mesh in front of it; empty for none.
std::string draw_marks(Editor& editor, const Frames& frames, const MarkedView& view);
// The buttons that show them in every view: all of them, and the lines through the origin.
void draw_marks_buttons(SceneMarks& marks);

} // namespace loupe::window
