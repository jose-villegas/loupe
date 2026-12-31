#include "window/scene_marks.hpp"

#include <algorithm>
#include <array>
#include <cmath>
#include <optional>
#include <utility>
#include <vector>

#include "imgui.h"
#include "imgui_internal.h"
#include "window/flow.hpp"
#include "window/icons.hpp"
#include "window/path_editor.hpp"
#include "window/theme.hpp"

namespace loupe::window {

namespace {

// How far a frustum and a sun's arrow reach, as a share of the scene's corner-to-corner length.
constexpr float REACH = 0.07F;
// The selected object's lines, and the thinner ones through the origin.
constexpr float LINE_PX = 1.75F, ORIGIN_PX = 0.75F;
// The selected icon's em and the others', in font sizes, and a disc's radius, in ems.
constexpr float SELECTED_ICON = 1.1F, ICON = 0.75F, DISC = 0.72F;
constexpr float AXIS_PX = 56.0F;
// How bright what lies behind the picture's surfaces is, as a share of its own colour.
constexpr float BEHIND = 0.5F;
// How opaque a camera's outline is while its path shows, which it must not cover.
constexpr float BESIDE_PATH = 0.6F;
// How often along a line the picture's depth is asked, in pixels.
constexpr float DEPTH_STEP_PX = 3.0F;

ImU32
toned(ImU32 colour, bool behind) {
    const float share = behind ? BEHIND : 1.0F;
    const ImVec4 value = ImGui::ColorConvertU32ToFloat4(colour);
    return ImGui::ColorConvertFloat4ToU32({value.x * share, value.y * share, value.z * share, value.w});
}

vec3f_t
along(vec3f_t from, vec3f_t direction, float distance) {
    return vec3f_add(from, vec3f_scale(direction, distance));
}

// A view's picture, drawn over in world space.
struct Canvas {
    const MarkedView& view;
    ImDrawList& draw;
    float dpi;

    // A point as the camera sees it: right, up and ahead.
    vec3f_t
    seen(vec3f_t point) const {
        const ViewCamera& camera = view.camera;
        const vec3f_t to = vec3f_sub(point, camera.eye);
        return {vec3f_dot(to, camera.right), vec3f_dot(to, camera.up), vec3f_dot(to, camera.forward)};
    }

    // How far inside the near plane and the picture's four edges a seen point is, each zero on it.
    std::array<float, 5>
    inside(vec3f_t at) const {
        const ViewCamera& camera = view.camera;
        const float x = camera.fx * at.x, y = camera.fy * at.y;
        return {at.z - camera.near_z, (camera.cx * at.z) + x,
                ((static_cast<float>(camera.width) - camera.cx) * at.z) - x, (camera.cy * at.z) - y,
                ((static_cast<float>(camera.height) - camera.cy) * at.z) + y};
    }

    // Where a seen point ahead of the eye is on the screen.
    ImVec2
    screen(vec3f_t at) const {
        const ViewCamera& camera = view.camera;
        const ImVec2 min = view.frame.min, max = view.frame.max;
        const float x = (camera.cx + (camera.fx * at.x / at.z)) / static_cast<float>(camera.width);
        const float y = (camera.cy - (camera.fy * at.y / at.z)) / static_cast<float>(camera.height);
        return {min.x + (x * (max.x - min.x)), min.y + (y * (max.y - min.y))};
    }

    // How long `pixels` of the screen are in the world where `point` stands; 0 behind the eye.
    float
    length_of(float pixels, vec3f_t point) const {
        const ViewCamera& camera = view.camera;
        const float zoom = (view.frame.max.y - view.frame.min.y) / static_cast<float>(camera.height);
        return pixels * std::max(seen(point).z, 0.0F) / (camera.fy * zoom);
    }

    bool
    hidden(vec3f_t point) const {
        return view.depth != nullptr && view.depth->hides(point);
    }

    // The part of a line in the view, cut before it is projected so that
    // nothing behind the eye is; its stretches behind what the picture shows are darker.
    void
    line(vec3f_t from, vec3f_t to, ImU32 colour, float width = LINE_PX) const {
        const std::array<float, 5> a = inside(seen(from)), b = inside(seen(to));
        float first = 0, last = 1;
        for (size_t i = 0; i < a.size(); ++i) {
            if (a.at(i) < 0 && b.at(i) < 0) {
                return;
            }
            if (a.at(i) < 0) {
                first = std::max(first, a.at(i) / (a.at(i) - b.at(i)));
            } else if (b.at(i) < 0) {
                last = std::min(last, a.at(i) / (a.at(i) - b.at(i)));
            }
        }
        if (first >= last) {
            return;
        }
        const vec3f_t whole = vec3f_sub(to, from);
        const vec3f_t start = along(from, whole, first), end = along(from, whole, last);
        const float near = seen(start).z, far = seen(end).z;
        const ImVec2 p = screen(seen(start)), q = screen(seen(end));
        const auto on_screen = [&](float share) {
            return ImVec2(p.x + ((q.x - p.x) * share), p.y + ((q.y - p.y) * share));
        };
        // An even step on the screen is an uneven one in the world.
        const auto in_world = [&](float share) {
            const float t = share * near / (((1 - share) * far) + (share * near));
            return along(start, vec3f_sub(end, start), t);
        };
        const float length = std::hypot(q.x - p.x, q.y - p.y);
        const int steps = view.depth == nullptr ? 1 : std::max(1, static_cast<int>(length / (DEPTH_STEP_PX * dpi)));
        const auto share = [steps](int i) { return static_cast<float>(i) / static_cast<float>(steps); };
        int run = 0;
        bool behind = hidden(in_world(share(1) / 2));
        for (int i = 1; i <= steps; ++i) {
            const bool next = i < steps && hidden(in_world((share(i) + share(i + 1)) / 2));
            if (i == steps || next != behind) {
                draw.AddLine(on_screen(share(run)), on_screen(share(i)), toned(colour, behind), width * dpi);
                run = i;
                behind = next;
            }
        }
    }
};

struct Pen {
    ImU32 colour;
    float width;
};

// What `camera` sees, from its eye through its near plane to `reach`, with a
// triangle on the far rectangle's upper edge.
void
draw_frustum(const Canvas& canvas, const ViewCamera& camera, float reach, const Pen& pen) {
    const auto width = static_cast<float>(camera.width), height = static_cast<float>(camera.height);
    // The point `ahead` of the eye that lands on the picture's pixel (x, y).
    const auto at = [&camera](float x, float y, float ahead) {
        const vec3f_t middle = along(camera.eye, camera.forward, ahead);
        return along(along(middle, camera.right, (x - camera.cx) / camera.fx * ahead), camera.up,
                     (camera.cy - y) / camera.fy * ahead);
    };
    const float far = std::max(reach, 2 * camera.near_z);
    const std::array<ImVec2, 4> corners = {{{0, 0}, {width, 0}, {width, height}, {0, height}}};
    for (size_t i = 0; i < corners.size(); ++i) {
        const ImVec2 corner = corners.at(i), next = corners.at((i + 1) % corners.size());
        canvas.line(camera.eye, at(corner.x, corner.y, far), pen.colour, pen.width);
        for (const float ahead : {camera.near_z, far}) {
            canvas.line(at(corner.x, corner.y, ahead), at(next.x, next.y, ahead), pen.colour, pen.width);
        }
    }
    constexpr float LEFT = 0.3F, GAP = 0.05F, TIP = 0.28F;
    const float side = std::min(width, height);
    const vec3f_t left = at(width * LEFT, -side * GAP, far), right = at(width * (1 - LEFT), -side * GAP, far);
    const vec3f_t tip = at(width / 2, -side * TIP, far);
    canvas.line(left, right, pen.colour, pen.width);
    canvas.line(left, tip, pen.colour, pen.width);
    canvas.line(right, tip, pen.colour, pen.width);
}

float
icon_size(bool selected) {
    return std::round(ImGui::GetFontSize() * (selected ? SELECTED_ICON : ICON));
}

// An arrow the way a sun's rays go, from the sky to its icon's edge, its head turned to the viewer.
void
draw_rays(const Canvas& canvas, const mat4f_t& world, float reach) {
    // A light shines down its own y axis.
    const vec3f_t rays = vec3f_normalize({-world.m[0][1], -world.m[1][1], -world.m[2][1]});
    const vec3f_t stands = mat4f_apply(&world, {});
    const vec3f_t tip = along(stands, rays, -canvas.length_of(icon_size(true) * DISC, stands));
    const vec3f_t across = vec3f_cross(rays, vec3f_sub(canvas.view.camera.eye, tip));
    canvas.line(along(tip, rays, -reach), tip, SELECTED_MARK);
    if (vec3f_length(across) > 0) {
        constexpr float HEAD = 0.16F, HALF_WIDTH = 0.08F;
        const vec3f_t back = along(tip, rays, -reach * HEAD), side = vec3f_normalize(across);
        canvas.line(tip, along(back, side, reach * HALF_WIDTH), SELECTED_MARK);
        canvas.line(tip, along(back, side, -reach * HALF_WIDTH), SELECTED_MARK);
    }
}

// The colours of the move handles' axes.
ImU32
axis_colour(int axis) {
    return ImGui::ColorConvertFloat4ToU32(ImGuizmo::GetStyle().Colors[ImGuizmo::DIRECTION_X + axis]);
}

// The world's axes, through its origin and as far each way as the scene is large.
void
draw_origin(const Canvas& canvas, float size) {
    const std::array<vec3f_t, 3> axes = {
        {{.x = size, .y = 0, .z = 0}, {.x = 0, .y = size, .z = 0}, {.x = 0, .y = 0, .z = size}}};
    for (int i = 0; i < 3; ++i) {
        const vec3f_t end = axes.at(static_cast<size_t>(i));
        canvas.line(vec3f_scale(end, -1), end, axis_colour(i), ORIGIN_PX);
    }
}

// An object's own axes, as long on the screen at any distance.
void
draw_axes(const Canvas& canvas, const mat4f_t& world) {
    const vec3f_t from = mat4f_apply(&world, {});
    const float length = canvas.length_of(AXIS_PX * canvas.dpi, from);
    for (int i = 0; i < 3; ++i) {
        const vec3f_t axis{world.m[0][i], world.m[1][i], world.m[2][i]};
        if (vec3f_length(axis) > 0) {
            canvas.line(from, along(from, vec3f_normalize(axis), length), axis_colour(i));
        }
    }
}

// What the selected object adds to its icon: a camera its frustum, a sun its
// arrow, and one that is neither camera nor light its axes.
void
draw_shape(const Canvas& canvas, const editor::Object& object, const mat4f_t& world,
           const std::optional<ViewCamera>& camera, float reach, bool path) {
    if (camera) {
        const Pen quiet{.colour = ImGui::GetColorU32(SELECTED_MARK, BESIDE_PATH), .width = ORIGIN_PX};
        draw_frustum(canvas, *camera, reach, path ? quiet : Pen{.colour = SELECTED_MARK, .width = LINE_PX});
    } else if (object.sun) {
        draw_rays(canvas, world, reach);
    } else if (!icon::primary(object.components).primary) {
        draw_axes(canvas, world);
    }
}

struct Icon {
    const editor::Object* object;
    vec3f_t stands;
    ImVec2 at;
    float ahead;
    bool behind;
};

void
draw_icon(const Canvas& canvas, const Icon& icon, bool selected) {
    const float size = icon_size(selected);
    const char* const text = icon::primary(icon.object->components).glyph;
    unsigned code = 0;
    ImTextCharFromUtf8(&code, text, nullptr);
    const ImFontGlyph& glyph = *ImGui::GetFont()->GetFontBaked(size)->FindGlyph(static_cast<ImWchar>(code));
    // Lucide's drawing fills its em square, which stands on the glyph box's lower left.
    const float half = glyph.AdvanceX / 2;
    const ImU32 ink = toned(selected ? SELECTED_MARK : MARK, icon.behind);
    canvas.draw.AddCircleFilled(icon.at, size * DISC, MARK_DISC);
    if (selected) {
        canvas.draw.AddCircle(icon.at, size * DISC, ink, 0, LINE_PX * canvas.dpi);
    }
    canvas.draw.AddText(ImGui::GetFont(), size,
                        {std::round(icon.at.x - glyph.X0 - half), std::round(icon.at.y - glyph.Y1 + half)}, ink, text);
}

bool
has_mesh(const editor::Object& object) {
    return std::ranges::any_of(object.components, [](const std::string& component) {
        return component == "mesh_renderer" || component == "skinned_renderer";
    });
}

// Where `object`'s icon goes, beside those of `icons` that stand where it does; none out of the view.
std::optional<Icon>
place_icon(const Canvas& canvas, const editor::Object& object, vec3f_t stands, const std::vector<Icon>& icons) {
    const vec3f_t seen = canvas.seen(stands);
    if (std::ranges::any_of(canvas.inside(seen), [](float distance) { return distance <= 0; })) {
        return std::nullopt;
    }
    const auto here = std::ranges::count_if(icons, [&](const Icon& icon) { return vec3f_equal(icon.stands, stands); });
    ImVec2 at = canvas.screen(seen);
    at.x += static_cast<float>(here) * icon_size(true) * DISC * 2;
    return Icon{.object = &object, .stands = stands, .at = at, .ahead = seen.z, .behind = canvas.hidden(stands)};
}

// The scene's corner-to-corner length, read once.
float
scene_size(SceneMarks& marks, const Frames& frames) {
    if (marks.scene_size == 0) {
        const box3f_t box = frames.scene_box();
        marks.scene_size = box3f_is_empty(box) ? 0 : vec3f_length(vec3f_sub(box.hi, box.lo));
    }
    return marks.scene_size > 0 ? marks.scene_size : 1.0F;
}

// Draws `icons`, the nearest last and so over the others, and names the object of the one under the mouse.
std::string
draw_icons(const Canvas& canvas, std::vector<Icon> icons, const std::string& selected) {
    std::ranges::stable_sort(icons, std::ranges::greater{}, &Icon::ahead);
    std::string under;
    const ImVec2 mouse = ImGui::GetIO().MousePos;
    for (const Icon& icon : icons) {
        draw_icon(canvas, icon, icon.object->path == selected);
        if (!icon.behind && std::hypot(mouse.x - icon.at.x, mouse.y - icon.at.y) <= icon_size(true) * DISC) {
            under = icon.object->path;
        }
    }
    return under;
}

} // namespace

std::string
draw_marks(Editor& editor, const Frames& frames, const MarkedView& view) {
    if (!editor.marks.shown || view.camera.width <= 0) {
        return {};
    }
    ImDrawList& draw = *ImGui::GetWindowDrawList();
    const Canvas canvas{.view = view, .draw = draw, .dpi = ImGui::GetStyle().FontScaleDpi};
    const float size = scene_size(editor.marks, frames);
    draw.PushClipRect(view.frame.min, view.frame.max, true);
    if (editor.marks.origin) {
        draw_origin(canvas, size);
    }
    std::vector<Icon> icons;
    for (const editor::Object& object : editor.work.docs.scene.objects) {
        const auto world = has_mesh(object) || object.path == view.through ? std::nullopt : frames.world(object.path);
        if (!world) {
            continue;
        }
        if (object.path == editor.selected) {
            draw_shape(canvas, object, *world, frames.camera(object.path), size * REACH,
                       selected_path(editor) != nullptr);
        }
        if (auto icon = place_icon(canvas, object, mat4f_apply(&*world, {}), icons)) {
            icons.push_back(*icon);
        }
    }
    std::string under = draw_icons(canvas, std::move(icons), editor.selected);
    draw.PopClipRect();
    return under;
}

void
draw_marks_buttons(SceneMarks& marks) {
    flow(ImGui::GetFrameHeight());
    if (tool_button("Marks", icon::MARKS, marks.shown, "Marks: show cameras, lights and groups over the picture")) {
        marks.shown = !marks.shown;
        marks.changed = true;
    }
    flow(ImGui::GetFrameHeight());
    ImGui::BeginDisabled(!marks.shown);
    if (tool_button("Show origin", icon::ORIGIN, marks.origin, "Show origin: draw the world's X, Y and Z axes")) {
        marks.origin = !marks.origin;
        marks.changed = true;
    }
    ImGui::EndDisabled();
}

} // namespace loupe::window
