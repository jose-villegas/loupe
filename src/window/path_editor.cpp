#include "window/path_editor.hpp"

#include <algorithm>
#include <cmath>
#include <cstddef>
#include <format>
#include <memory>
#include <span>
#include <string>
#include <utility>

#include "editor/doc.hpp"
#include "editor/placement.hpp"
#include "engine/engine_frame.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "window/editor.hpp"
#include "window/scene_marks.hpp"

namespace loupe::window {

namespace {

using editor::CameraKey;
using editor::KeyPoint;

// Points along the drawn curve: enough that a 45 s tour reads as a curve.
constexpr int CURVE_SAMPLES = 256;
constexpr float EYE_RADIUS_PX = 5.0F, LOOK_RADIUS_PX = 3.0F, MARKER_RADIUS_PX = 6.0F, LINE_PX = 2.0F;
// Inspector drag speeds per pixel: seconds, scene units.
constexpr float TIME_SPEED = 0.01F, POINT_SPEED = 0.05F;

// Whether two key lists are the same path: a key's id is not part of it.
bool
same_path(const std::vector<CameraKey>& a, const std::vector<CameraKey>& b) {
    return std::ranges::equal(a, b, [](const CameraKey& x, const CameraKey& y) {
        return x.t == y.t && x.eye == y.eye && x.look_at == y.look_at;
    });
}

// Pushes `after` as `camera`'s keys in one SetKeys.
void
set_keys(Editor& editor, const std::string& camera, std::vector<CameraKey> after) {
    editor.path_refused = {};
    editor.work.push(
        std::make_unique<editor::SetKeys>(camera, editor.work.docs.paths.at(camera).keys, std::move(after)));
}

editor::Point&
point_of(CameraKey& key, KeyPoint point) {
    return point == KeyPoint::Eye ? key.eye : key.look_at;
}

const editor::Point&
point_of(const CameraKey& key, KeyPoint point) {
    return point == KeyPoint::Eye ? key.eye : key.look_at;
}

// The world matrix standing at `point`, in the keys' frame under `parent`; unmirrored, as the object handles take it.
mat4f_t
at_point(const mat4f_t& parent, const editor::Point& point) {
    const vec3f_t engine = engine_frame(vec3f_t{point[0], point[1], point[2]});
    mat4f_t local = mat4f_identity();
    local.m[0][3] = engine.x;
    local.m[1][3] = engine.y;
    local.m[2][3] = engine.z;
    return mat4f_mul(parent, local);
}

// Where path points land over the frame.
struct PathView {
    const mat4f_t& parent;
    const MarkCanvas& canvas;

    vec3f_t
    world(const editor::Point& point) const {
        return mat4f_apply(&parent, engine_frame(vec3f_t{point[0], point[1], point[2]}));
    }
};

editor::Point
point(const vec3f_t& value) {
    return {value.x, value.y, value.z};
}

void
draw_curve(const PathView& view, const std::vector<CameraKey>& keys) {
    const PathCurve curve = editor::path_curve(keys);
    const float end = editor::path_end(keys);
    const auto at = [&](int sample) {
        const vec3f_t p = pose_on(curve, end * static_cast<float>(sample) / CURVE_SAMPLES).position;
        return view.world(point(p));
    };
    vec3f_t last = at(0);
    for (int i = 1; i <= CURVE_SAMPLES; i++) {
        const vec3f_t next = at(i);
        view.canvas.line(last, next, ui::CURVE_COLOUR, LINE_PX / view.canvas.dpi);
        last = next;
    }
}

void
draw_keys(const PathView& view, const std::vector<CameraKey>& keys, std::optional<size_t> picked) {
    const auto& canvas = view.canvas;
    for (size_t i = 0; i < keys.size(); i++) {
        const ImU32 colour = picked == i ? ui::PICKED_KEY_COLOUR : ui::KEY_COLOUR;
        const vec3f_t eye = view.world(keys[i].eye), look = view.world(keys[i].look_at);
        canvas.line(eye, look, colour, 1.0F / canvas.dpi);
        if (const auto at = canvas.project(eye)) {
            canvas.draw.AddCircleFilled(*at, EYE_RADIUS_PX, canvas.ink(colour, eye));
        }
        if (const auto at = canvas.project(look)) {
            canvas.draw.AddCircle(*at, LOOK_RADIUS_PX, canvas.ink(colour, look));
        }
    }
}

// The key point nearest `mouse` on screen, within PICK_RADIUS_PX.
std::optional<KeyPick>
nearest_point(const PathView& view, const std::vector<CameraKey>& keys, const std::string& camera, ImVec2 mouse) {
    float nearest = PICK_RADIUS_PX * PICK_RADIUS_PX;
    std::optional<KeyPick> found;
    for (size_t i = 0; i < keys.size(); i++) {
        for (const KeyPoint which : {KeyPoint::Eye, KeyPoint::LookAt}) {
            const vec3f_t point = view.world(point_of(keys[i], which));
            if (view.canvas.hidden(point)) {
                continue;
            }
            if (const auto at = view.canvas.project(point)) {
                const float dx = at->x - mouse.x, dy = at->y - mouse.y;
                if (dx * dx + dy * dy < nearest) {
                    nearest = dx * dx + dy * dy;
                    found = KeyPick{.id = keys[i].id, .point = which, .camera = camera};
                }
            }
        }
    }
    return found;
}

// The move handle on key `index`'s picked `held_point`; a drag moves it, letting go ends the drag in one SetKeys.
void
point_handle(Editor& editor, size_t index, KeyPoint held_point, const std::vector<CameraKey>& keys,
             const mat4f_t& parent, const editor::GizmoMatrix& view, const editor::GizmoMatrix& projection) {
    editor::GizmoMatrix moved = editor::gizmo(engine_frame(at_point(parent, point_of(keys[index], held_point))));
    if (ImGuizmo::Manipulate(view.data(), projection.data(), ImGuizmo::TRANSLATE, ImGuizmo::WORLD, moved.data())) {
        const mat4f_t local = mat4f_mul(mat4f_invert_affine(parent), engine_frame(editor::from_gizmo(moved)));
        // The mirror is its own inverse: the engine's point back in the keys' frame.
        const vec3f_t keys_frame = engine_frame(vec3f_t{local.m[0][3], local.m[1][3], local.m[2][3]});
        CameraKey key = keys[index];
        point_of(key, held_point) = {editor::rounded(keys_frame.x, editor::UNIT_STEP),
                                     editor::rounded(keys_frame.y, editor::UNIT_STEP),
                                     editor::rounded(keys_frame.z, editor::UNIT_STEP)};
        editor.path_refused = {};
        editor.path.drag.set(editor.work, editor.selected, editor::with_key(keys, index, key));
    }
    const bool held = ImGuizmo::IsUsing();
    if (editor.path.handles_held && !held) {
        editor.path.drag.end(editor.work);
    }
    editor.path.handles_held = held;
}

// Key `index`'s time and points as fields, and which point the handle moves. A change drags; letting go ends it.
// Either picks the key; true when one did.
bool
key_fields(Editor& editor, size_t index, const std::vector<CameraKey>& keys, std::string_view refusal,
           std::optional<editor::PathField> fault_field) {
    const float column = field_column(KEY_FIELD_LABELS);
    CameraKey key = keys[index];
    bool changed = false;
    bool ended = false;
    ImGui::BeginDisabled(index == 0);
    if (field_row(KEY_FIELD_LABELS[0], column, std::span(&key.t, 1), TIME_SPEED, "%.3f")) {
        key.t = editor::clamp_time(keys, index, key.t);
        changed = true;
    }
    ended = ImGui::IsItemDeactivatedAfterEdit();
    ImGui::EndDisabled();
    if (fault_field == editor::PathField::Time) {
        ui::message_box(ui::DialogType::Error, refusal);
    }
    changed |= field_row(KEY_FIELD_LABELS[1], 0, key.eye, POINT_SPEED, "%.4g");
    ended |= ImGui::IsItemDeactivatedAfterEdit();
    if (fault_field == editor::PathField::Eye) {
        ui::message_box(ui::DialogType::Error, refusal);
    }
    changed |= field_row(KEY_FIELD_LABELS[2], 0, key.look_at, POINT_SPEED, "%.4g");
    ended |= ImGui::IsItemDeactivatedAfterEdit();
    if (fault_field == editor::PathField::LookAt) {
        ui::message_box(ui::DialogType::Error, refusal);
    }
    if (changed) {
        editor.path_refused = {};
        editor.path.drag.set(editor.work, editor.selected, editor::with_key(keys, index, key));
    }
    if (ended) {
        editor.path.drag.end(editor.work);
    }
    const bool picked = picked_key(editor.path, editor.selected, keys) == index;
    KeyPoint point = editor.path.key ? editor.path.key->point : KeyPoint::Eye;
    int handle_on = picked ? static_cast<int>(point) : -1;
    ImGui::TextUnformatted("Handle on");
    ui::flow(ui::check_width("eye"));
    bool chosen = ui::radio_button("eye##handle", &handle_on, static_cast<int>(KeyPoint::Eye));
    ui::flow(ui::check_width("look_at"));
    chosen |= ui::radio_button("look_at##handle", &handle_on, static_cast<int>(KeyPoint::LookAt));
    if (chosen) {
        point = static_cast<KeyPoint>(handle_on);
    }
    if (chosen || changed) {
        pick_key(editor.path, {.id = key.id, .point = point, .camera = editor.selected});
    }
    return chosen || changed;
}

// Flies or lands `camera` to match its shown keys; true when nothing is left to do.
bool
sync_path(Editor& editor, const std::string& camera, const FlyFn& fly, const LandFn& land) {
    PathEdit& edit = editor.path;
    const std::vector<CameraKey>& keys = editor.path.drag.shown(editor.work, camera);
    const auto flown = edit.flown.find(camera);
    if (same_path(keys, edit.packed[camera])) {
        if (flown == edit.flown.end()) {
            return true;
        }
        if (!land(camera)) {
            return false;
        }
        edit.flown.erase(flown);
        return true;
    }
    if (editor::path_fault(keys) || (flown != edit.flown.end() && same_path(flown->second, keys))) {
        return true;
    }
    const PathCurve curve = editor::path_curve(keys);
    // A failed fly may still have taken the camera: no keys stands for that, so the next sync flies or lands it.
    edit.flown[camera] = {};
    if (!fly(camera,
             [curve, keys](uint32_t t_ms) { return engine_frame(pose_on(curve, editor::clip_seconds(keys, t_ms))); })) {
        return false;
    }
    edit.flown[camera] = keys;
    return true;
}

} // namespace

void
open_path(Editor& editor, const std::string& camera, editor::CameraPath path) {
    editor.path.packed[camera] = path.keys;
    editor.work.docs.paths[camera] = std::move(path);
}

const editor::CameraPath*
selected_path(const Editor& editor) {
    const auto found = editor.work.docs.paths.find(editor.selected);
    return found == editor.work.docs.paths.end() ? nullptr : &found->second;
}

void
pick_key(PathEdit& edit, KeyPick pick) {
    edit.open_keys.insert(pick.id);
    edit.key = std::move(pick);
}

std::optional<size_t>
picked_key(const PathEdit& edit, const std::string& camera, const std::vector<CameraKey>& keys) {
    if (!edit.key || edit.key->camera != camera) {
        return std::nullopt;
    }
    const auto at = std::ranges::find(keys, edit.key->id, &CameraKey::id);
    return at == keys.end() ? std::nullopt : std::optional(static_cast<size_t>(at - keys.begin()));
}

void
follow_frame(PathEdit& edit, const Frames& frames) {
    edit.shown_frame = frames.index() - 1;
    edit.shown_ms = frames.index() > 0 ? frames.time_ms(edit.shown_frame) : 0;
    edit.frame_ms = frames.dt_ms();
}

float
shown_seconds(const Editor& editor, const std::string& camera) {
    const PathEdit& edit = editor.path;
    const std::vector<CameraKey>& keys = edit.drag.shown(editor.work, camera);
    const bool past = edit.past && edit.past->camera == camera && edit.past->frame == edit.shown_frame
                      && edit.past->seconds > editor::path_end(keys);
    return past ? edit.past->seconds : editor::clip_seconds(keys, edit.shown_ms);
}

std::optional<size_t>
key_at(const std::vector<CameraKey>& keys, float seconds, float frame_s) {
    const auto off = [seconds](const CameraKey& key) { return std::abs(key.t - seconds); };
    const auto nearest = std::ranges::min_element(keys, {}, off);
    if (nearest == keys.end()) {
        return std::nullopt;
    }
    const float slack = editor::TIME_STEP_S / 2;
    const float first_s = (static_cast<float>(Frames::FIRST_SEEKABLE + 1) * frame_s) + slack;
    const bool start = nearest == keys.begin() && seconds <= first_s;
    const bool end = nearest + 1 == keys.end() && seconds <= nearest->t && off(*nearest) <= frame_s + slack;
    if (start || end || off(*nearest) <= frame_s / 2) {
        return static_cast<size_t>(nearest - keys.begin());
    }
    return std::nullopt;
}

namespace {

float
frame_seconds(const PathEdit& edit) {
    return static_cast<float>(edit.frame_ms) / editor::MS_PER_S;
}

// The selected object when it is a camera.
const editor::Object*
selected_camera(const Editor& editor) {
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    const bool camera =
        object != nullptr && std::ranges::find(object->components, "camera") != object->components.end();
    return camera ? object : nullptr;
}

// Why the selection has no path to key; empty when it has.
std::string
no_path(const Editor& editor) {
    const editor::Object* camera = selected_camera(editor);
    if (camera == nullptr) {
        return "select the camera whose path takes it";
    }
    if (!camera->path_source) {
        return camera->path + " has no path";
    }
    if (camera->path_source->keys.empty()) {
        return camera->path + "'s path is a clip from a .glb, which is not edited here";
    }
    return selected_path(editor) == nullptr ? camera->path + "'s keys file did not read" : "";
}

// `camera`, seen in the world, in the keys' frame under `parent`.
editor::PathView
in_keys(const ViewCamera& camera, const mat4f_t& parent) {
    const mat4f_t local = mat4f_invert_affine(parent);
    const vec3f_t ahead = vec3f_add(camera.eye, camera.forward);
    const vec3f_t eye = engine_frame(mat4f_apply(&local, camera.eye));
    const vec3f_t forward = vec3f_normalize(vec3f_sub(engine_frame(mat4f_apply(&local, ahead)), eye));
    return {.eye = point(eye), .forward = point(forward)};
}

} // namespace

std::optional<ViewKeyed>
view_keyed(const Editor& editor, const Frames& frames, std::string* why) {
    *why = no_path(editor);
    if (!why->empty()) {
        return std::nullopt;
    }
    const std::optional<ViewCamera> camera = frames.view_camera();
    const std::optional<mat4f_t> parent = frames.parent_world(editor.selected);
    if (!camera || !parent) {
        *why = "No camera draws this view.";
        return std::nullopt;
    }
    const std::vector<CameraKey>& keys = editor.path.drag.shown(editor.work, editor.selected);
    const float seconds = shown_seconds(editor, editor.selected);
    ViewKeyed keyed;
    std::optional<std::vector<CameraKey>> with = editor::with_view(
        keys, in_keys(*camera, *parent), seconds, key_at(keys, seconds, frame_seconds(editor.path)), &keyed.index, why);
    if (!with) {
        return std::nullopt;
    }
    keyed.added = with->size() > keys.size();
    keyed.keys = std::move(*with);
    return keyed;
}

void
step_key_view(Editor& editor, const Frames& frames) {
    if (!std::exchange(editor.path.key_asked, false)) {
        return;
    }
    editor.path.drag.end(editor.work);
    std::string why;
    std::optional<ViewKeyed> keyed = view_keyed(editor, frames, &why);
    if (!keyed) {
        const editor::Object* camera = selected_camera(editor);
        if (selected_path(editor) != nullptr) {
            editor.path_refused = {.object = editor.selected, .why = why};
        } else if (camera != nullptr && camera->path_source) {
            // The component already says why it is read-only.
            return;
        } else {
            editor.status = "View not keyed: " + why;
        }
        return;
    }
    const uint32_t id = keyed->keys[keyed->index].id;
    set_keys(editor, editor.selected, std::move(keyed->keys));
    pick_key(editor.path, {.id = id, .point = KeyPoint::Eye, .camera = editor.selected});
}

void
draw_key_view(Editor& editor, const Frames& frames) {
    if (selected_camera(editor) == nullptr) {
        return;
    }
    std::string why;
    const std::optional<ViewKeyed> keyed = view_keyed(editor, frames, &why);
    std::string tip = "Cannot key this view: " + why;
    if (keyed) {
        tip = keyed->added ? std::format("Key this view (K): a new key at {:.2f} s", keyed->keys[keyed->index].t)
                           : std::format("Key this view (K): key {} takes it", keyed->index);
    }
    const std::string label = std::format("{} Key", ui::icon::KEY_VIEW);
    const float width = ui::button_width(label.c_str());
    ui::flow(width);
    ImGui::BeginDisabled(!keyed);
    editor.path.key_asked |= ui::tool_button("Key this view", label.c_str(), false, tip.c_str(), width);
    ImGui::EndDisabled();
}

void
key_view_key(Editor& editor) {
    editor.path.key_asked |= !ImGui::GetIO().WantTextInput && ImGui::IsKeyPressed(ImGuiKey_K, false)
                             && ImGui::IsWindowFocused(ImGuiFocusedFlags_RootAndChildWindows);
}

bool
add_key(Editor& editor, float seconds) {
    const editor::CameraPath* path = selected_path(editor);
    if (path == nullptr) {
        return false;
    }
    size_t added = 0;
    std::optional<std::vector<CameraKey>> keys = editor::with_key_added(path->keys, seconds, &added);
    if (!keys) {
        return false;
    }
    const uint32_t id = (*keys)[added].id;
    set_keys(editor, editor.selected, std::move(*keys));
    pick_key(editor.path, {.id = id, .point = KeyPoint::Eye, .camera = editor.selected});
    return true;
}

bool
delete_key(Editor& editor, std::string* why) {
    const editor::CameraPath* path = selected_path(editor);
    const std::optional<size_t> pick =
        path != nullptr ? picked_key(editor.path, editor.selected, path->keys) : std::nullopt;
    if (!pick) {
        *why = "no key is picked";
        return false;
    }
    if (const std::optional<std::string> refusal = editor::delete_refusal(path->keys, *pick)) {
        *why = *refusal;
        return false;
    }
    std::vector<CameraKey> keys = path->keys;
    keys.erase(keys.begin() + static_cast<std::ptrdiff_t>(*pick));
    set_keys(editor, editor.selected, std::move(keys));
    editor.path.key.reset();
    return true;
}

bool
sync_paths(Editor& editor, const FlyFn& fly, const LandFn& land) {
    bool ok = true;
    for (const auto& entry : editor.work.docs.paths) {
        ok &= sync_path(editor, entry.first, fly, land);
    }
    return ok;
}

int
frame_at(float seconds, Play play) {
    const auto duration_ms = std::lround(static_cast<double>(play.duration_s) * editor::MS_PER_S);
    if (play.dt_ms == 0 || duration_ms <= 0) {
        return Frames::FIRST_SEEKABLE;
    }
    const auto end_ms = static_cast<double>(duration_ms);
    auto lap_ms = static_cast<double>(play.shown_ms - play.shown_ms % static_cast<uint32_t>(duration_ms));
    const double offset_ms = std::round(static_cast<double>(seconds) * editor::MS_PER_S);
    const auto dt = static_cast<double>(play.dt_ms);
    if (play.frames > 0 && lap_ms > 0 && lap_ms + offset_ms > play.frames * dt) {
        lap_ms -= end_ms;
    }
    // Frame i is drawn at (i + 1) dts. Keep both ends inside this lap, even between frames.
    const int first = static_cast<int>(std::ceil(lap_ms / dt)) - 1;
    const int last = static_cast<int>(std::ceil((lap_ms + end_ms) / dt)) - 2;
    const int frame = std::clamp(static_cast<int>(std::lround((lap_ms + offset_ms) / dt)) - 1, first, last);
    return std::max(frame, Frames::FIRST_SEEKABLE);
}

namespace {

// The marker at where the camera stands on `keys`' curve at `shown_ms` of play.
void
draw_marker(const PathView& view, const std::vector<CameraKey>& keys, uint32_t shown_ms) {
    const vec3f_t p = pose_on(editor::path_curve(keys), editor::clip_seconds(keys, shown_ms)).position;
    const vec3f_t world = view.world(point(p));
    if (const auto marker = view.canvas.project(world)) {
        view.canvas.draw.AddCircle(*marker, MARKER_RADIUS_PX, view.canvas.ink(ui::MARKER_RIM, world), 0, LINE_PX * 2);
        view.canvas.draw.AddCircle(*marker, MARKER_RADIUS_PX, view.canvas.ink(ui::NOW_COLOUR, world), 0, LINE_PX);
    }
}

// A click on the frame, off the handle, near one of `keys`' points picks it; true when one did.
bool
click_picks(Editor& editor, const PathView& on_frame, const std::vector<CameraKey>& keys) {
    if (!pick_click(editor, on_frame.canvas.view.frame) || (editor.handle != Handle::Look && ImGuizmo::IsOver())) {
        return false;
    }
    const std::optional<KeyPick> near = nearest_point(on_frame, keys, editor.selected, ImGui::GetIO().MousePos);
    if (near) {
        pick_key(editor.path, *near);
    }
    return near.has_value();
}

} // namespace

PathHandles
draw_path(Editor& editor, const Frames& frames, const MarkCanvas& canvas, const mat4f_t& view,
          const mat4f_t& projection) {
    const editor::CameraPath* path = selected_path(editor);
    const std::optional<mat4f_t> parent = path != nullptr ? frames.parent_world(editor.selected) : std::nullopt;
    if (!parent) {
        return {};
    }
    const std::vector<CameraKey>& keys = editor.path.drag.shown(editor.work, editor.selected);
    const PathView on_frame{.parent = *parent, .canvas = canvas};
    const FrameRect& frame = canvas.view.frame;
    // Past the frame's edges the projection shows nothing the frame does.
    canvas.draw.PushClipRect(frame.min, frame.max, true);
    const bool builds = !editor::path_fault(keys);
    if (builds) {
        draw_curve(on_frame, keys);
    }
    const std::optional<size_t> pick = picked_key(editor.path, editor.selected, keys);
    draw_keys(on_frame, keys, pick);
    if (builds) {
        draw_marker(on_frame, keys, editor.path.shown_ms);
    }
    canvas.draw.PopClipRect();
    bool over_handle = false;
    if (pick && editor.path.key && editor.handle != Handle::Look) {
        point_handle(editor, *pick, editor.path.key->point, keys, *parent, editor::gizmo(view),
                     editor::gizmo(projection));
        over_handle = ImGuizmo::IsOver() || editor.path.handles_held;
    } else if (editor.path.handles_held) {
        editor.path.drag.end(editor.work);
        editor.path.handles_held = false;
    }
    if (!editor.path.handles_held && click_picks(editor, on_frame, keys)) {
        return {.stands_in = true, .took_click = true};
    }
    return {.stands_in = pick.has_value(), .took_click = over_handle};
}

namespace {

// What + does at the shown time: when it adds a key, or why it does not.
struct AddAt {
    float seconds = 0;
    std::string refusal;
};

AddAt
add_at(const Editor& editor, const std::vector<CameraKey>& keys) {
    const float shown = shown_seconds(editor, editor.selected);
    const std::optional<size_t> at = key_at(keys, shown, frame_seconds(editor.path));
    if (at && *at + 1 == keys.size()) {
        return {.seconds = std::max(shown, keys.back().t), .refusal = {}};
    }
    return {.seconds = shown, .refusal = at ? std::format("Key {} is at this time", *at) : ""};
}

// A click on key `index`'s row: open it closes, its pick with it; closed it opens and is picked.
void
toggle_key(Editor& editor, size_t index, const std::vector<CameraKey>& keys) {
    PathEdit& edit = editor.path;
    const uint32_t id = keys[index].id;
    const bool picked = picked_key(edit, editor.selected, keys) == index;
    if (edit.open_keys.erase(id) == 0) {
        const KeyPoint point = edit.key ? edit.key->point : KeyPoint::Eye;
        pick_key(edit, {.id = id, .point = point, .camera = editor.selected});
    } else if (picked) {
        edit.key.reset();
    }
}

} // namespace

void
draw_path_rows(Editor& editor, ui::FoldedLists& folded, std::string_view refusal,
               std::optional<editor::PathFaultAt> fault_at) {
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    if (object == nullptr || !object->path_source) {
        return;
    }
    if (object->path_source->keys.empty() || selected_path(editor) == nullptr) {
        const bool clip = object->path_source->keys.empty();
        ui::message_box(clip ? ui::DialogType::Warning : ui::DialogType::Error,
                        clip ? "This clip is read-only." : "Could not read the keys file.");
        return;
    }
    // A copy: a field let go of ends the drag these may belong to.
    const std::vector<CameraKey> keys = editor.path.drag.shown(editor.work, editor.selected);
    const std::optional<size_t> pick = picked_key(editor.path, editor.selected, keys);
    const AddAt add = add_at(editor, keys);
    bool showed_refusal = false;
    const ui::ListAsk ask = ui::draw_list(
        folded,
        {.name = "Path keys",
         .count = keys.size(),
         .entry =
             [&keys](size_t i) {
                 return ui::ListEntry{.label = std::format("Key {}###key{}", i, i),
                                      .detail = std::format("{:.3f} s", keys[i].t),
                                      .tip = {}};
             },
         .picked = pick,
         .fields =
             [&](size_t i) {
                 const bool here = fault_at && fault_at->index == i;
                 showed_refusal |= here;
                 return key_fields(editor, i, keys, refusal, here ? std::optional(fault_at->field) : std::nullopt);
             },
         .open = [&](size_t i) { return editor.path.open_keys.contains(keys[i].id); },
         .add = ui::ListButton{.label = "Add key",
                               .tip = add.seconds < keys.back().t
                                          ? std::format("Add a key on the curve at {:.2f} s", add.seconds)
                                          : "Add a key after the last",
                               .refusal = add.refusal},
         .remove =
             ui::ListButton{.label = "Delete key",
                            .tip = "Delete the picked key",
                            .refusal = pick ? editor::delete_refusal(keys, *pick).value_or("") : "pick a key first"}});
    if (!showed_refusal) {
        ui::message_box(ui::DialogType::Error, refusal);
    }
    if (ask.clicked) {
        toggle_key(editor, *ask.clicked, keys);
    }
    if (ask.add) {
        (void)add_key(editor, add.seconds);
    }
    if (ask.remove) {
        std::string why;
        (void)delete_key(editor, &why);
    }
}

} // namespace loupe::window
