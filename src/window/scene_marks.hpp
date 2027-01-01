// The scene's origin and its objects without a mesh, drawn by ImGui over a
// view's picture and never into it: an icon each, and the selected one's shape.
#pragma once

#include <array>
#include <optional>
#include <string>

#include "engine/frames.hpp"
#include "engine/picture_depth.hpp"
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
    const PictureDepth* depth = nullptr;
};

struct MarkCanvas {
    const MarkedView& view;
    ImDrawList& draw;
    float dpi;

    vec3f_t seen(vec3f_t point) const;
    std::array<float, 5> inside(vec3f_t at) const;
    ImVec2 screen(vec3f_t at) const;
    std::optional<ImVec2> project(vec3f_t point) const;
    float length_of(float pixels, vec3f_t point) const;
    bool hidden(vec3f_t point) const;
    ImU32 ink(ImU32 colour, vec3f_t point) const;
    void line(vec3f_t from, vec3f_t to, ImU32 colour, float width) const;
};

bool has_mesh(const editor::Object& object);

// The object whose icon is under the mouse, with no mesh in front of it; empty for none.
std::string draw_marks(Editor& editor, const Frames& frames, const MarkedView& view);
// The buttons that show them in every view: all of them, and the lines through the origin.
void draw_marks_buttons(SceneMarks& marks);

} // namespace loupe::window
