// The Move, Rotate and Scale handles dragged with a pointer over the engine's
// own frame, without a window: along the object's axes and the world's, each
// axis both ways, on tests/moved's objects. The object follows the pointer, the
// handle stays on it, and only the handle's own field changes. Run as
// `handles_test tests/moved OUT AUTANA/launcher/demo`.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdio>
#include <exception>
#include <filesystem>
#include <format>
#include <limits>
#include <memory>
#include <numbers>
#include <optional>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "editor/doc.hpp"
#include "editor/placement.hpp"
#include "editor/scene_tool.hpp"
#include "engine/engine_frame.hpp"
#include "frames_fixture.hpp"
#include "imgui.h"
#include "moved_scene.hpp"
#include "scratch.hpp"
#include "tools.hpp"
#include "window/editor.hpp"

namespace {

using loupe::editor::Placement;
using loupe::window::Handle;

constexpr const char TEST[] = "handles_test";
constexpr loupe::test::Checks check{TEST};
// Screen pixels an engine pixel takes.
constexpr float ZOOM = 3.0F;
// How far a handle is dragged, and over how many ticks.
constexpr float DRAG_PX = 36.0F, TURN_DEGREES = 24.0F;
constexpr int DRAG_TICKS = 6;
// What of the way the object may miss the pointer by: the pointer takes the handle beside the object's origin.
constexpr float SLACK = 0.25F;
constexpr float STRAIGHT = 0.02F, TURN_SLACK_DEGREES = 2.0F;
constexpr std::array<const char*, 3> AXES = {"x", "y", "z"};

vec3f_t
column(const mat4f_t& matrix, int c) {
    return {matrix.m[0][c], matrix.m[1][c], matrix.m[2][c]};
}

float
distance(ImVec2 a, ImVec2 b) {
    return std::hypot(a.x - b.x, a.y - b.y);
}

// Marks every texture ImGui asks for as made, as a renderer would.
void
take_textures() {
    for (ImTextureData* texture : *ImGui::GetDrawData()->Textures) {
        if (texture->Status != ImTextureStatus_OK) {
            texture->SetTexID(static_cast<ImTextureID>(texture->UniqueID));
            texture->SetStatus(texture->Status == ImTextureStatus_WantDestroy ? ImTextureStatus_Destroyed
                                                                              : ImTextureStatus_OK);
        }
    }
}

// The editor over the scene's frames, ticked with a pointer as the window ticks it.
struct Stage {
    loupe::Frames& frames;
    loupe::editor::Work work;
    loupe::window::Editor editor;
    loupe::ViewCamera camera;
    loupe::window::FrameRect rect;

    Stage(loupe::Frames& shown, const loupe::ViewCamera& view, loupe::editor::SceneDoc scene)
        : frames(shown), editor(loupe::window::editor_over(work, std::move(scene))), camera(view),
          rect{.min = {0.0F, 0.0F},
               .max = {static_cast<float>(camera.width) * ZOOM, static_cast<float>(camera.height) * ZOOM}} {
        ImGuiIO& io = ImGui::GetIO();
        io.IniFilename = nullptr;
        io.DisplaySize = rect.max;
        io.DeltaTime = 1.0F / 60.0F;
        io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    }

    // One tick with the pointer at `mouse`; the handle under it.
    ImGuizmo::MOVETYPE
    tick(ImVec2 mouse, bool down) {
        ImGui::GetIO().AddMousePosEvent(mouse.x, mouse.y);
        ImGui::GetIO().AddMouseButtonEvent(0, down);
        ImGui::NewFrame();
        ImGuizmo::BeginFrame();
        ImGui::SetNextWindowPos(rect.min);
        ImGui::SetNextWindowSize(rect.max);
        ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, ImVec2(0.0F, 0.0F));
        ImGui::Begin("Viewport", nullptr, ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoMove);
        loupe::window::draw_handles(editor, frames, rect);
        const ImGuizmo::MOVETYPE over = ImGuizmo::GetHoveredHandleType();
        ImGui::End();
        ImGui::PopStyleVar();
        ImGui::Render();
        take_textures();
        (void)loupe::window::sync(editor, [this](const std::string& object, const transformf_t& local,
                                                 const auto& driven) { return frames.place(object, local, driven); });
        return over;
    }

    // Where the engine's camera draws the world point `at`.
    ImVec2
    screen(vec3f_t at) const {
        const vec3f_t eye = vec3f_sub(at, camera.eye);
        const float depth = vec3f_dot(eye, camera.forward);
        return {(camera.cx + camera.fx * vec3f_dot(eye, camera.right) / depth) * ZOOM,
                (camera.cy - camera.fy * vec3f_dot(eye, camera.up) / depth) * ZOOM};
    }

    // Which way from `origin` the pointer at `mouse` is, on the plane through it that `normal` stands on. ImGui takes
    // the pointer in whole pixels.
    vec3f_t
    on_plane(ImVec2 mouse, vec3f_t origin, // NOLINT(bugprone-easily-swappable-parameters): the plane's point, then way
             vec3f_t normal) const {
        const float x = (std::floor(mouse.x) / ZOOM - camera.cx) / camera.fx;
        const float y = (camera.cy - std::floor(mouse.y) / ZOOM) / camera.fy;
        const vec3f_t ray = vec3f_madd(camera.right, x, vec3f_madd(camera.up, y, camera.forward));
        const vec3f_t eye = vec3f_sub(camera.eye, origin);
        return vec3f_normalize(vec3f_madd(ray, -vec3f_dot(eye, normal) / vec3f_dot(ray, normal), eye));
    }

    // World units a screen pixel spans at `at`.
    float
    pixel(vec3f_t at) const {
        return vec3f_dot(vec3f_sub(at, camera.eye), camera.forward) / (camera.fx * ZOOM);
    }

    mat4f_t
    world(const std::string& object) const {
        return frames.world(object).value_or(mat4f_identity());
    }

    const Placement&
    local(const std::string& object) const {
        return work.docs.scene.find(object)->local;
    }

    // Takes the handle at `from` along `way`, given how far, letting go at the end.
    template <class Way>
    void
    drag(ImVec2 from, const Way& way) {
        (void)tick(from, false);
        (void)tick(from, true);
        ImVec2 at = from;
        for (int i = 1; i <= DRAG_TICKS; i++) {
            at = way(static_cast<float>(i) / DRAG_TICKS);
            (void)tick(at, true);
        }
        (void)tick(at, false);
        (void)tick({-1.0F, -1.0F}, false);
    }
};

// The way handle axis `axis` points, in the engine's world: a file's z is the engine's turned about.
vec3f_t
axis_way(const mat4f_t& world, int axis, bool local) {
    const vec3f_t way = local ? vec3f_normalize(column(world, axis))
                              : vec3f_t{axis == 0 ? 1.0F : 0.0F, axis == 1 ? 1.0F : 0.0F, axis == 2 ? 1.0F : 0.0F};
    return axis == 2 ? vec3f_scale(way, -1.0F) : way;
}

// A pointer place over handle `want` along the line from the origin both ways, farthest first; none when it hides.
std::optional<ImVec2>
on_line(Stage& stage, ImVec2 origin, ImVec2 way, ImGuizmo::MOVETYPE want) {
    for (float px = 90.0F; px >= 14.0F; px -= 4.0F) {
        for (const float side : {1.0F, -1.0F}) {
            const ImVec2 at(origin.x + way.x * px * side, origin.y + way.y * px * side);
            (void)stage.tick(at, false);
            if (stage.tick(at, false) == want) {
                return at;
            }
        }
    }
    return std::nullopt;
}

// An axis of a handle on screen: where it starts, and which way it points.
struct Line {
    ImVec2 at, unit;
};

// The axis `way` from `origin`; none when it points at the eye.
std::optional<Line>
line_of(const Stage& stage, vec3f_t origin, vec3f_t way) {
    const ImVec2 at = stage.screen(origin);
    const ImVec2 along = stage.screen(vec3f_madd(way, 20.0F * stage.pixel(origin), origin));
    const float length = distance(at, along);
    return length < 6.0F
               ? std::nullopt
               : std::optional(Line{.at = at, .unit = {(along.x - at.x) / length, (along.y - at.y) / length}});
}

struct Pull {
    std::string object;
    int axis = 0;
    bool local = true;
    float side = 1.0F;

    std::string
    name(const char* handle) const {
        return std::format("{} {} {}{} by the {}", handle, object, side > 0 ? "+" : "-", AXES.at(axis),
                           local ? "object's axes" : "world's axes");
    }
};

// A pull's name, and where its object stands before it.
struct Start {
    std::string name;
    mat4f_t world;
    Placement before;
    vec3f_t origin;
};

Start
started(const Stage& stage, const Pull& pull, const char* handle) {
    const mat4f_t world = stage.world(pull.object);
    return {.name = pull.name(handle), .world = world, .before = stage.local(pull.object), .origin = column(world, 3)};
}

// Undo brings the placement and the engine's own pose back.
bool
undone(Stage& stage, const Pull& pull, const Placement& before, const mat4f_t& world, const std::string& name) {
    const bool ok = stage.work.undo();
    (void)stage.tick({-1.0F, -1.0F}, false);
    const mat4f_t back = stage.world(pull.object);
    return check(ok && stage.local(pull.object) == before && !stage.work.edits.can_undo()
                     && vec3f_length(vec3f_sub(column(back, 3), column(world, 3))) < 1e-4F,
                 name + ": one undo brings it back");
}

bool
move(Stage& stage, const Pull& pull) {
    const auto [name, world, before, origin] = started(stage, pull, "move");
    const vec3f_t way = axis_way(world, pull.axis, pull.local);
    const std::optional<Line> line = line_of(stage, origin, way);
    if (!line) {
        std::fprintf(stderr, "%s: %s points at the eye, skipped\n", TEST, name.c_str());
        return true;
    }
    const auto [at, unit] = *line;
    const auto want = static_cast<ImGuizmo::MOVETYPE>(ImGuizmo::MT_MOVE_X + pull.axis);
    const std::optional<ImVec2> from = on_line(stage, at, unit, want);
    if (!check(from.has_value(), name + ": the handle stands on the object, along its axis") || !from) {
        return false;
    }
    const ImVec2 held = *from;
    stage.drag(held, [&](float part) {
        return ImVec2(held.x + unit.x * DRAG_PX * part * pull.side, held.y + unit.y * DRAG_PX * part * pull.side);
    });
    const vec3f_t went = vec3f_sub(column(stage.world(pull.object), 3), origin);
    const ImVec2 now = stage.screen(column(stage.world(pull.object), 3));
    const float followed = ((now.x - at.x) * unit.x + (now.y - at.y) * unit.y) * pull.side;
    const float off = vec3f_length(vec3f_sub(went, vec3f_scale(way, vec3f_dot(went, way))));
    bool ok = check(std::fabs(followed - DRAG_PX) < DRAG_PX * SLACK,
                    std::format("{}: it follows the pointer, {:.1f} of {} px", name, followed, DRAG_PX));
    ok &= check(off < STRAIGHT * vec3f_length(went) + 1e-3F, name + ": straight along the axis");
    const Placement& after = stage.local(pull.object);
    ok &= check(after.rotation_deg == before.rotation_deg && after.scale == before.scale && after != before,
                name + ": only the position changes");
    return undone(stage, pull, before, world, name) && ok;
}

bool
scale(Stage& stage, const Pull& pull) {
    const auto [name, world, before, origin] = started(stage, pull, "scale");
    const vec3f_t way = axis_way(world, pull.axis, true);
    const std::optional<Line> line = line_of(stage, origin, way);
    if (!line) {
        std::fprintf(stderr, "%s: %s points at the eye, skipped\n", TEST, name.c_str());
        return true;
    }
    const auto [at, unit] = *line;
    const std::optional<ImVec2> from =
        on_line(stage, at, unit, static_cast<ImGuizmo::MOVETYPE>(ImGuizmo::MT_SCALE_X + pull.axis));
    if (!check(from.has_value(), name + ": the handle stands on the object, along its axis") || !from) {
        return false;
    }
    const ImVec2 held = *from;
    // Outward from the origin for a bigger object, back towards it for a smaller one.
    const float reach = distance(held, at) * 0.5F * pull.side;
    const ImVec2 out((held.x - at.x) / distance(held, at), (held.y - at.y) / distance(held, at));
    stage.drag(held, [&](float part) { return ImVec2(held.x + out.x * reach * part, held.y + out.y * reach * part); });
    const Placement& after = stage.local(pull.object);
    const auto axis = static_cast<size_t>(pull.axis);
    const float ratio = after.scale.at(axis) / before.scale.at(axis);
    bool ok = check(std::fabs(ratio - (1.0F + 0.5F * pull.side)) < SLACK,
                    std::format("{}: it follows the pointer, {:.2f} times", name, ratio));
    Placement only = before;
    only.scale.at(axis) = after.scale.at(axis);
    ok &= check(after == only,
                std::format("{}: only that axis changes, [{}, {}, {}] to [{}, {}, {}]", name, before.scale[0],
                            before.scale[1], before.scale[2], after.scale[0], after.scale[1], after.scale[2]));
    return undone(stage, pull, before, world, name) && ok;
}

// The world matrix's turn alone.
quatf_t
turn_of(const mat4f_t& world) {
    return quatf_from_basis(vec3f_normalize(column(world, 0)), vec3f_normalize(column(world, 1)),
                            vec3f_normalize(column(world, 2)));
}

bool
turn(Stage& stage, const Pull& pull) {
    const auto [name, world, before, origin] = started(stage, pull, "turn");
    const vec3f_t axis = axis_way(world, pull.axis, pull.local);
    const vec3f_t other = std::fabs(axis.y) < 0.9F ? vec3f_unit_y() : vec3f_unit_x();
    const vec3f_t u = vec3f_normalize(vec3f_cross(axis, other)), v = vec3f_cross(axis, u);
    const auto on_ring = [&](float radius, float degrees) {
        const float angle = degrees * std::numbers::pi_v<float> / 180.0F;
        return stage.screen(vec3f_add(
            origin, vec3f_scale(vec3f_add(vec3f_scale(u, std::cos(angle)), vec3f_scale(v, std::sin(angle))), radius)));
    };
    const auto want = static_cast<ImGuizmo::MOVETYPE>(ImGuizmo::MT_ROTATE_X + pull.axis);
    const float reach = TURN_DEGREES * pull.side;
    for (float px = 30.0F; px <= 90.0F; px += 5.0F) {
        const float radius = px * stage.pixel(origin);
        for (float degrees = 0.0F; degrees < 360.0F; degrees += 20.0F) {
            const ImVec2 from = on_ring(radius, degrees);
            (void)stage.tick(from, false);
            if (stage.tick(from, false) != want) {
                continue;
            }
            stage.drag(from, [&](float part) { return on_ring(radius, degrees + reach * part); });
            const quatf_t turned = quatf_mul(turn_of(stage.world(pull.object)), quatf_conjugate(turn_of(world)));
            const vec3f_t start = stage.on_plane(from, origin, axis);
            const vec3f_t end = stage.on_plane(on_ring(radius, degrees + reach), origin, axis);
            const quatf_t expected = quatf_from_axis_angle(
                axis, std::atan2(vec3f_dot(vec3f_cross(start, end), axis), vec3f_dot(start, end)));
            const float apart = std::fabs(turned.x * expected.x + turned.y * expected.y + turned.z * expected.z
                                          + turned.w * expected.w);
            const float degrees_off = 2.0F * std::acos(std::min(apart, 1.0F)) * 180.0F / std::numbers::pi_v<float>;
            bool ok = check(degrees_off < TURN_SLACK_DEGREES,
                            std::format("{}: it follows the pointer, {:.2f} degrees off", name, degrees_off));
            const Placement& after = stage.local(pull.object);
            ok &= check(after.position == before.position && after.scale == before.scale && after != before,
                        name + ": only the rotation changes");
            return undone(stage, pull, before, world, name) && ok;
        }
    }
    return check(false, name + ": the ring stands on the object");
}

// Every handle on every object, along both sets of axes and both ways.
bool
every_handle(Stage& stage) {
    bool ok = true;
    for (const char* object : {"prop", "uneven", "holder", "held", "capybara"}) {
        stage.editor.selected = object;
        for (int axis = 0; axis < 3; axis++) {
            for (const float side : {1.0F, -1.0F}) {
                for (const bool local : {true, false}) {
                    stage.editor.local_axes = local;
                    const Pull pull = {.object = object, .axis = axis, .local = local, .side = side};
                    stage.editor.handle = Handle::Move;
                    ok &= move(stage, pull);
                    stage.editor.handle = Handle::Rotate;
                    ok &= turn(stage, pull);
                    stage.editor.handle = Handle::Scale;
                    ok &= std::string(object) == "holder" || scale(stage, pull);
                }
            }
        }
    }
    return ok;
}

// A timeline drives where the ridden prop is: Move stands on it and moves nothing, Rotate turns it there.
bool
driven(Stage& stage) {
    stage.editor.selected = "ridden";
    const Placement before = stage.local("ridden");
    const mat4f_t world = stage.world("ridden");
    bool ok = true;
    for (int axis = 0; axis < 3; axis++) {
        const Pull pull = {.object = "ridden", .axis = axis, .local = false, .side = 1.0F};
        const Line line = line_of(stage, column(world, 3), axis_way(world, axis, false)).value_or(Line{});
        const ImVec2 from(line.at.x + line.unit.x * 50.0F, line.at.y + line.unit.y * 50.0F);
        stage.editor.handle = Handle::Move;
        stage.drag(from, [&](float part) {
            return ImVec2(from.x + line.unit.x * DRAG_PX * part, from.y + line.unit.y * DRAG_PX * part);
        });
        ok &= check(stage.local("ridden") == before && !stage.work.edits.can_undo(),
                    pull.name("move") + ": a driven place is not moved");
        stage.editor.local_axes = false;
        stage.editor.handle = Handle::Rotate;
        ok &= turn(stage, pull);
    }
    return ok;
}

bool
camera_handles(Stage& stage) {
    stage.editor.selected = "visitor";
    stage.editor.local_axes = false;
    const Pull pull = {.object = "visitor", .local = false};
    stage.editor.handle = Handle::Move;
    bool ok = move(stage, pull);
    stage.editor.handle = Handle::Rotate;
    ok &= turn(stage, pull);
    return ok;
}

bool
camera_path_fields(Stage& stage) {
    stage.editor.selected = "dolly";
    bool ok = true;
    for (const uint32_t t_ms : {40U, 200U}) {
        ok &= check(stage.frames.seek_director("dolly", t_ms), "the dolly's path is held");
        (void)stage.tick({-1.0F, -1.0F}, false);
        const auto& fields = stage.editor.driven.fields;
        if (!check(fields.contains("position") && fields.contains("rotation") && !fields.contains("scale"),
                   "the camera path drives position and rotation only")) {
            return false;
        }
        const Placement placement{.position = fields.at("position").value, .rotation_deg = fields.at("rotation").value};
        const mat4f_t shown = loupe::editor::to_matrix(placement), world = stage.world("dolly");
        bool matches = true;
        for (int c = 0; c < 4; c++) {
            matches &= vec3f_length(vec3f_sub(column(shown, c), column(world, c))) < 1e-4F;
        }
        ok &= check(matches, std::format("the camera fields show the path's pose at {} ms", t_ms));
    }
    ok &= check(stage.editor.driven.fields.at("rotation").value[2] == 0.0F, "the key's zero roll shows as zero");
    stage.editor.handle = Handle::Move;
    const Placement before = stage.local("dolly");
    const auto line = line_of(stage, column(stage.world("dolly"), 3), vec3f_unit_x());
    if (!check(line.has_value(), "the dolly's move axis projects on screen") || !line) {
        return false;
    }
    const ImVec2 from(line->at.x + line->unit.x * 50.0F, line->at.y + line->unit.y * 50.0F);
    stage.drag(from, [&](float part) {
        return ImVec2(from.x + line->unit.x * DRAG_PX * part, from.y + line->unit.y * DRAG_PX * part);
    });
    ok &= check(stage.local("dolly") == before && !stage.work.edits.can_undo(), "the dolly's move handle is disabled");
    stage.work.docs.paths.erase("dolly");
    (void)stage.tick({-1.0F, -1.0F}, false);
    ok &= check(stage.editor.driven.fields.contains("position") && stage.editor.driven.fields.contains("rotation"),
                "the path drives the pose even when its keys could not be read");
    return ok;
}

// A driven field shows what its timeline draws at each time. What is typed there waits, no edit of the scene, until
// the time moves or another object is selected.
bool
typed(Stage& stage) {
    const auto look = [&stage] { (void)stage.tick({-1.0F, -1.0F}, false); };
    const auto shown = [&stage]() -> loupe::window::DrivenField& { return stage.editor.driven.fields.at("position"); };
    stage.editor.selected = "ridden";
    bool ok = true;
    for (const uint32_t t_ms : {20U, 40U}) {
        ok &= check(stage.frames.seek_director("route", t_ms), "the route is held");
        look();
        const auto drawn =
            loupe::engine_frame(stage.frames.local_pose("ridden").value_or(transformf_identity())).position;
        const std::array<float, 3>& at = shown().value;
        ok &= check(vec3f_length(vec3f_sub(drawn, {at[0], at[1], at[2]})) < 1e-4F && !shown().typed,
                    std::format("the field shows the timeline at {} ms", t_ms));
        shown().typed = {1.0F, 2.0F, 3.0F};
        look();
        ok &= check(shown().typed.has_value() && !stage.work.docs.unsaved() && !stage.work.edits.can_undo(),
                    "what is typed waits and edits nothing");
    }
    stage.editor.selected = "prop";
    look();
    stage.editor.selected = "ridden";
    look();
    return check(!shown().typed, "another object selected drops what was typed") && ok;
}

// The Move handle pulled along one axis on the path's key 1: its picked point follows, the key's other values stay.
bool
pull_key(Stage& stage, loupe::editor::KeyPoint point, int axis, float side) {
    const bool eye = point == loupe::editor::KeyPoint::Eye;
    const auto picked = eye ? &loupe::editor::CameraKey::eye : &loupe::editor::CameraKey::look_at;
    const std::vector<loupe::editor::CameraKey>& keys = stage.work.docs.paths.at("dolly").keys;
    const std::string name =
        std::format("move a key's {} {}{}", eye ? "eye" : "look_at", side > 0 ? "+" : "-", AXES.at(axis));
    const loupe::editor::CameraKey before = keys.at(1);
    const auto world = [&] {
        const loupe::editor::Point& at = keys.at(1).*picked;
        return loupe::engine_frame(vec3f_t{at[0], at[1], at[2]});
    };
    const Line line = line_of(stage, world(), axis_way(mat4f_identity(), axis, false)).value_or(Line{});
    const std::optional<ImVec2> from =
        on_line(stage, line.at, line.unit, static_cast<ImGuizmo::MOVETYPE>(ImGuizmo::MT_MOVE_X + axis));
    if (!check(from.has_value(), name + ": the handle stands on the point") || !from) {
        return false;
    }
    const ImVec2 held = *from;
    const float pull = DRAG_PX * side;
    stage.drag(held, [&](float part) {
        return ImVec2(held.x + line.unit.x * pull * part, held.y + line.unit.y * pull * part);
    });
    const ImVec2 now = stage.screen(world());
    const float followed = ((now.x - line.at.x) * line.unit.x + (now.y - line.at.y) * line.unit.y) * side;
    bool ok = check(std::fabs(followed - DRAG_PX) < DRAG_PX * SLACK,
                    std::format("{}: it follows the pointer, {:.1f} of {} px", name, followed, DRAG_PX));
    loupe::editor::CameraKey only = before;
    (only.*picked).at(static_cast<size_t>(axis)) = (keys.at(1).*picked).at(static_cast<size_t>(axis));
    const auto key_is = [&](const loupe::editor::CameraKey& key) {
        return keys.at(1).eye == key.eye && keys.at(1).look_at == key.look_at && keys.at(1).t == key.t;
    };
    ok &= check(key_is(only), name + ": only that value changes");
    ok &= check(stage.work.undo() && key_is(before), name + ": one undo brings it back");
    (void)stage.tick({-1.0F, -1.0F}, false);
    return ok;
}

bool
path_key(Stage& stage) {
    using loupe::editor::KeyPoint;
    stage.editor.selected = "dolly";
    stage.editor.handle = Handle::Move;
    bool ok = true;
    for (const KeyPoint point : {KeyPoint::Eye, KeyPoint::LookAt}) {
        stage.editor.path.key = {
            .id = stage.work.docs.paths.at("dolly").keys.at(1).id, .point = point, .camera = "dolly"};
        for (int axis = 0; axis < 3; axis++) {
            ok &= pull_key(stage, point, axis, 1.0F);
            ok &= pull_key(stage, point, axis, -1.0F);
        }
    }
    stage.editor.path.key.reset();
    return ok;
}

int
run(char** argv) {
    loupe::Options options;
    options.scene = loupe::test::copy_moved(argv);
    options.out_bmp = (std::filesystem::path(argv[2]) / "out.bmp").string();
    const loupe::Scratch logs("handles_test-");
    const std::unique_ptr<loupe::Frames> frames = loupe::test::open_or_report(TEST, options);
    loupe::editor::SceneRead read =
        loupe::editor::read_all({.toml = options.scene, .tools = loupe::tool_checkout(), .folder = logs.path()});
    if (frames == nullptr || !check(read.scene.has_value(), "the scene opens") || !read.scene) {
        return 1;
    }
    frames->keep_checkpoints(std::numeric_limits<size_t>::max());
    if (!check(frames->step(frames->dt_ms()) && frames->step(frames->dt_ms()), "two frames are drawn")) {
        return 1;
    }
    const std::optional<loupe::ViewCamera> camera = frames->view_camera();
    if (!check(camera.has_value(), "a camera draws") || !camera) {
        return 1;
    }
    ImGui::CreateContext();
    bool ok = false;
    {
        Stage stage(*frames, *camera, std::move(*read.scene));
        for (auto& [name, path] : read.paths) {
            loupe::window::open_path(stage.editor, name, std::move(path));
        }
        loupe::window::open_timelines(stage.editor, std::move(read.timelines));
        ok = every_handle(stage);
        ok &= driven(stage);
        ok &= typed(stage);
        ok &= path_key(stage);
        ok &= camera_handles(stage);
        ok &= camera_path_fields(stage);
    }
    ImGui::DestroyContext();
    return frames->close() && ok ? 0 : 1;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 4) {
        std::fprintf(stderr, "usage: %s tests/moved OUT AUTANA/launcher/demo\n", TEST);
        return 2;
    }
    try {
        return run(argv);
    } catch (const std::exception& error) {
        std::fprintf(stderr, "%s: %s\n", TEST, error.what());
        return 1;
    }
}
