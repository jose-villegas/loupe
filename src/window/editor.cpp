#include "window/editor.hpp"

#include <algorithm>
#include <array>
#include <cfloat>
#include <chrono>
#include <format>
#include <memory>
#include <string>
#include <utility>
#include <vector>

#include "editor/file_edit.hpp"
#include "editor/placement.hpp"
#include "engine/engine_frame.hpp"
#include "log/log.hpp"
#include "paths.hpp"
#include "window/flow.hpp"
#include "window/wait_notice.hpp"

namespace loupe::window {

namespace {

constexpr char SCENE_SUFFIX[] = ".scene.toml";
constexpr const char NO_SCRATCH[] = "cannot make a scratch folder for the scene tool's logs";
// Where the handles' depth range ends, in near planes: past any scene's far wall.
constexpr float FAR_IN_NEARS = 1e6F;
// The view cube's side and its inset from the frame's top right, in screen pixels.
constexpr float CUBE_PX = 96.0F;
constexpr float CUBE_INSET_PX = 8.0F;
constexpr float CUBE_DISTANCE = 8.0F;
constexpr ImU32 CUBE_BACKGROUND = IM_COL32(0, 0, 0, 0);
// Inspector drag speeds per pixel for editor::PLACEMENT_FIELDS in order: scene units, degrees, scale.
constexpr std::array<float, 3> FIELD_SPEEDS = {0.01F, 0.5F, 0.005F};
constexpr ImVec4 BAKED_COLOUR = {0.95F, 0.75F, 0.3F, 1.0F};
// The handle bar's choices and its axes toggle.
constexpr const char MOVE[] = "Move (W)";
constexpr const char ROTATE[] = "Rotate (E)";
constexpr const char SCALE[] = "Scale (R)";
constexpr const char LOCAL_AXES[] = "Local axes";

using editor::from_gizmo;
using editor::gizmo;
using editor::GizmoMatrix;

bool
is_scene_file(const std::filesystem::path& scene) {
    return utf8(scene.filename()).ends_with(SCENE_SUFFIX);
}

// What the selected object shows now: the drag's placement while it lasts.
editor::Placement
shown_placement(const Editor& editor, const editor::Object& object) {
    return editor.drag && editor.drag->object == object.path ? editor.drag->now : object.local;
}

// Moves the drag on `object` to `now`, starting it from the object's placement.
void
drag_to(Editor& editor, const editor::Object& object, const editor::Placement& now) {
    if (!editor.drag || editor.drag->object != object.path) {
        editor.drag = Drag{.object = object.path, .before = object.local, .now = now};
    } else {
        editor.drag->now = now;
    }
}

// Ends the drag as one Place edit, or as nothing when it came back to where it began.
void
end_drag(Editor& editor) {
    if (editor.drag && editor.drag->now != editor.drag->before) {
        editor.work.push(std::make_unique<editor::Place>(
            editor.drag->object, editor::Move{.before = editor.drag->before, .after = editor.drag->now}));
    }
    editor.drag.reset();
}

// `drag.before` with the handle's own part taken from `drag.after`, rounded; the other parts stay exact.
editor::Placement
handle_result(Handle handle, const editor::Move& drag) {
    editor::Placement out = drag.before;
    const editor::Placement& moved = drag.after;
    const auto round = [](const std::array<float, 3>& values, float step) {
        return std::array<float, 3>{editor::rounded(values[0], step), editor::rounded(values[1], step),
                                    editor::rounded(values[2], step)};
    };
    switch (handle) {
        case Handle::Move: out.position = round(moved.position, editor::UNIT_STEP); break;
        case Handle::Rotate: out.rotation_deg = round(moved.rotation_deg, editor::DEGREE_STEP); break;
        case Handle::Scale: out.scale = round(moved.scale, editor::UNIT_STEP); break;
    }
    return out;
}

ImGuizmo::OPERATION
operation(Handle handle) {
    switch (handle) {
        case Handle::Rotate: return ImGuizmo::ROTATE;
        case Handle::Scale: return ImGuizmo::SCALE;
        case Handle::Move: break;
    }
    return ImGuizmo::TRANSLATE;
}

// Selects the object whose origin lands nearest the click at `mouse`, within PICK_RADIUS_PX.
void
pick(Editor& editor, const Frames& frames, const mat4f_t& clip_from_world, const FrameRect& frame, ImVec2 mouse) {
    float nearest = PICK_RADIUS_PX * PICK_RADIUS_PX;
    for (const editor::Object& object : editor.work.docs.scene.objects) {
        const std::optional<mat4f_t> parent = frames.parent_world(object.path);
        if (!parent) {
            continue;
        }
        const mat4f_t world = mat4f_mul(*parent, editor::to_matrix(shown_placement(editor, object)));
        if (const std::optional<ImVec2> at = screen_origin(world, clip_from_world, frame)) {
            const float dx = at->x - mouse.x, dy = at->y - mouse.y;
            if (dx * dx + dy * dy < nearest) {
                nearest = dx * dx + dy * dy;
                editor.selected = object.path;
            }
        }
    }
}

// One inspector row per placement field, its values `column` along, dragged or typed. A change moves the drag;
// letting go ends it.
void
placement_rows(Editor& editor, const editor::Object& object, float column) {
    for (size_t i = 0; i < editor::PLACEMENT_FIELDS.size(); i++) {
        const editor::PlacementField& field = editor::PLACEMENT_FIELDS[i];
        editor::Placement placement = shown_placement(editor, object);
        if (field_row(field.name, column, placement.*field.values, FIELD_SPEEDS[i], "%.4g")) {
            drag_to(editor, object, placement);
        }
        if (ImGui::IsItemDeactivatedAfterEdit()) {
            end_drag(editor);
        }
    }
}

// The last item as the row of `object`: its clicks, its menu and, after it, its kind.
void
outliner_row(Editor& editor, OutlinerMenu& menu, const editor::Object& object) {
    if (ImGui::IsItemClicked() && !ImGui::IsItemToggledOpen()) {
        editor.selected = object.path;
        if (ImGui::IsMouseDoubleClicked(ImGuiMouseButton_Left)) {
            editor.frame_object = object.path;
        }
    }
    object_menu(menu, object.path);
    const std::string kind = object.kind + (object.baked ? ", baked" : "");
    flow(text_width(kind.c_str()));
    hint(kind.c_str());
}

void
outliner_node(Editor& editor, OutlinerMenu& menu, size_t index) {
    const editor::Object& object = editor.work.docs.scene.objects[index];
    const std::vector<size_t>& children = editor.children[index];
    ImGuiTreeNodeFlags flags =
        ImGuiTreeNodeFlags_OpenOnArrow | ImGuiTreeNodeFlags_DefaultOpen | ImGuiTreeNodeFlags_SpanAvailWidth;
    if (children.empty()) {
        flags |= ImGuiTreeNodeFlags_Leaf;
    }
    if (editor.selected == object.path) {
        flags |= ImGuiTreeNodeFlags_Selected;
    }
    const bool edited = menu.renaming == object.path;
    if (edited) {
        flags &= ~ImGuiTreeNodeFlags_SpanAvailWidth; // the field has the rest of the row
    }
    // manual: data, the scene's objects
    const bool open = ImGui::TreeNodeEx(object.path.c_str(), flags, "%s", edited ? "" : object.path.c_str());
    if (edited) {
        ImGui::SameLine(0.0F, 0.0F);
        draw_object_name(menu);
    } else {
        outliner_row(editor, menu, object);
    }
    if (open) {
        for (const size_t child : children) {
            outliner_node(editor, menu, child);
        }
        ImGui::TreePop();
    }
}

// The bake check's result, once it is in.
void
collect_check(Editor& editor) {
    if (std::optional<editor::Rebuild> got = editor.checking.take()) {
        editor.checked = std::move(got);
    }
}

// What the last save's bake check found, or that it is still asking.
void
draw_bake_check(const Editor& editor) {
    if (editor.checking.running()) {
        draw_wait_notice(wait_notice("Checking which bakes changed", editor.checking.elapsed_s()));
    } else if (editor.checked) {
        if (!editor.checked->ok) {
            draw_failure("Bake check failed: " + editor.checked->why);
        } else if (editor.checked->rebake_rows.empty()) {
            ImGui::TextWrapped("Re-keys no bakes");
        } else {
            ImGui::TextWrapped("Re-keys %zu bakes:", editor.checked->rebake_rows.size());
            for (const std::string& row : editor.checked->rebake_rows) {
                ImGui::Bullet();
                ImGui::TextWrapped("%s", row.c_str());
            }
        }
    }
}

// The selected `object`'s handles under `parent`: a drag moves it, and letting
// go ends the drag in one edit. True while the mouse is over them.
bool
object_handles(Editor& editor, const editor::Object& object, const mat4f_t& parent, const GizmoMatrix& view,
               const GizmoMatrix& projection) {
    const editor::Placement now = shown_placement(editor, object);
    GizmoMatrix moved = gizmo(engine_frame(mat4f_mul(parent, editor::to_matrix(now))));
    const ImGuizmo::MODE mode = editor.local_axes ? ImGuizmo::LOCAL : ImGuizmo::WORLD;
    if (ImGuizmo::Manipulate(view.data(), projection.data(), operation(editor.handle), mode, moved.data())) {
        const mat4f_t local = mat4f_mul(mat4f_invert_affine(parent), engine_frame(from_gizmo(moved)));
        // A turn about the world's axes under an unevenly scaled parent can shear; a placement cannot hold that.
        if (const std::optional<editor::Placement> placed = editor::to_placement(local)) {
            drag_to(editor, object, handle_result(editor.handle, {.before = now, .after = *placed}));
        }
    }
    const bool held = ImGuizmo::IsUsing();
    if (editor.handles_held && !held) {
        end_drag(editor);
    }
    editor.handles_held = held;
    return ImGuizmo::IsOver();
}

} // namespace

Editor
editor_over(editor::Work& work, editor::SceneDoc doc) {
    Editor editor(work);
    editor.work.docs.scene = std::move(doc);
    const std::vector<editor::Object>& objects = editor.work.docs.scene.objects;
    editor.children.resize(objects.size());
    for (size_t i = 0; i < objects.size(); i++) {
        const auto parent = std::ranges::find(objects, objects[i].parent, &editor::Object::path);
        if (parent == objects.end()) {
            editor.roots.push_back(i);
        } else {
            editor.children[static_cast<size_t>(parent - objects.begin())].push_back(i);
        }
        editor.sent[objects[i].path] = objects[i].local;
    }
    return editor;
}

editor::SceneRead
read_for_editor(const std::filesystem::path& scene, const std::filesystem::path& tools, const std::stop_token& stop) {
    editor::SceneRead read;
    if (!is_scene_file(scene)) {
        read.why = "a pack has no scene file to edit; open its .scene.toml to place objects";
        return read;
    }
    const Scratch scratch("loupe-scene-read-");
    if (scratch.path().empty()) {
        read.why = NO_SCRATCH;
        return read;
    }
    return editor::read_all({.toml = scene, .tools = tools, .folder = scratch.path()}, stop);
}

std::optional<Editor>
open_editor(editor::SceneRead read, editor::Work& work, std::string* why) {
    if (!read.scene) {
        *why = std::move(read.why);
        return std::nullopt;
    }
    auto scratch = std::make_unique<Scratch>("loupe-editor-");
    if (scratch->path().empty()) {
        *why = NO_SCRATCH;
        return std::nullopt;
    }
    Editor editor = editor_over(work, std::move(*read.scene));
    open_timelines(editor, std::move(read.timelines));
    for (auto& [camera, path] : read.paths) {
        open_path(editor, camera, std::move(path));
    }
    if (!read.unread.empty()) {
        editor.status = "Keys files not read: " + read.unread;
        log::error(editor.status);
    }
    editor.scratch = std::move(scratch);
    return editor;
}

EditAsk
edit_keys(Editor& editor, bool letters) {
    EditAsk ask;
    ask.save = ImGui::IsKeyChordPressed(ImGuiMod_Ctrl | ImGuiKey_S);
    if (ImGui::IsKeyPressed(ImGuiKey_Escape, false) && !ImGui::GetIO().WantTextInput && !dragging(editor)) {
        editor.selected.clear();
        editor.path.key.reset();
    }
    if (letters && !ImGui::GetIO().WantTextInput) {
        if (ImGui::IsKeyPressed(ImGuiKey_W, false)) {
            editor.handle = Handle::Move;
        } else if (ImGui::IsKeyPressed(ImGuiKey_E, false)) {
            editor.handle = Handle::Rotate;
        } else if (ImGui::IsKeyPressed(ImGuiKey_R, false)) {
            editor.handle = Handle::Scale;
        }
    }
    return ask;
}

bool
undo_redo(editor::Work& work, const Editor* editor, bool undo, bool redo) {
    if (editor != nullptr && dragging(*editor)) {
        return false;
    }
    const bool undone = undo && work.undo();
    const bool redone = redo && work.redo();
    return undone || redone;
}

// Saves each camera path and timeline changed, its logs in `folder`: what was not saved and why, empty for nothing.
std::string
save_keys(editor::Docs& docs, const std::filesystem::path& folder) {
    std::string left;
    std::string why;
    if (!editor::save_each(docs.paths, editor::save_path, folder, &why)) {
        left = "a camera path not saved: " + why;
    }
    if (!editor::save_each(docs.timelines, editor::save_timeline, folder, &why)) {
        left += (left.empty() ? "" : "; ") + ("a timeline not saved: " + why);
    }
    return left;
}

// keep_saves(), the last of them having left the scene's text at `to`.
static void
keep_saves(Editor& editor, const std::string& to) {
    const std::optional<std::string> from = std::exchange(editor.saved_from, std::nullopt);
    if (from && *from != to) {
        editor.work.push(std::make_unique<editor::SetFileText>(editor.work.docs.scene.toml, *from, to));
    }
}

void
keep_saves(Editor& editor) {
    keep_saves(editor, read_text(editor.work.docs.scene.toml));
}

void
apply(Editor& editor, const EditAsk& ask) {
    // A drag in progress ends first.
    if (dragging(editor) || !ask.save || editor.scratch == nullptr) {
        return;
    }
    // A running check reads the file the save writes, and writes the log the next check opens. So does a build of
    // edited tracks, with their keys file and the save's own log; sync_timelines() starts it again.
    editor.checking.stop();
    editor.timeline.building.stop();
    std::string why;
    const std::filesystem::path folder = editor.scratch->path();
    const std::filesystem::path& toml = editor.work.docs.scene.toml;
    // Before the scene when that is a step: one over keys that cannot be saved would hide the steps that made them.
    const bool as_step = ask.as_step || editor.reopens;
    std::string left = as_step ? save_keys(editor.work.docs, folder) : std::string();
    if (!left.empty()) {
        editor.status = "Not saved: " + left;
        log::error(editor.status);
        return;
    }
    const std::string before = read_text(toml);
    if (!editor::save_scene(editor.work.docs.scene, folder, &why)) {
        editor.status = "Not saved: " + why;
        log::error(editor.status);
        return;
    }
    const std::string after = read_text(toml);
    if (!as_step) {
        if (!editor.work.edits.saved(toml, before, after) && !editor.saved_from) {
            editor.saved_from = before;
        }
    } else if (after != before) {
        keep_saves(editor, before);
        editor.work.push(std::make_unique<editor::SetFileText>(toml, before, after));
    }
    editor.status = "Saved " + utf8(toml.filename());
    // The scene is written: its bake check runs, and the keys left unsaved say why.
    if (left = save_keys(editor.work.docs, folder); !left.empty()) {
        editor.status += "; " + left;
        log::error(editor.status);
    }
    editor.checked.reset();
    editor.checking.start([toml, folder](const std::stop_token& stop) { return editor::rebuild(toml, folder, stop); });
}

void
draw_outliner(Editor& editor, OutlinerMenu& menu) {
    for (const size_t root : editor.roots) {
        outliner_node(editor, menu, root);
    }
    outliner_background(menu, editor.selected,
                        std::ranges::any_of(editor.work.docs.scene.objects, [](const editor::Object& object) {
                            return object.baked || object.kind.find("skinned_renderer") != std::string::npos;
                        }));
}

void
draw_inspector(Editor& editor) {
    collect_check(editor);
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    if (object == nullptr) {
        hint("Select an object in the outliner or the viewport");
    } else {
        // The kind on its own line: the path may have wrapped.
        ImGui::TextWrapped("%s", object->path.c_str());
        hint(object->kind.c_str());
        if (object->baked) {
            ImGui::TextColored(BAKED_COLOUR, "Baked: locked");
        }
        if (!editor::placeable(*object)) {
            hint(object->locked.c_str());
        }
        // One label column for every field row the inspector shows, so all their values start at one x.
        std::array<const char*, editor::PLACEMENT_FIELDS.size() + KEY_FIELD_LABELS.size()> labels = {};
        for (size_t i = 0; i < editor::PLACEMENT_FIELDS.size(); i++) {
            labels[i] = editor::PLACEMENT_FIELDS[i].name;
        }
        std::ranges::copy(KEY_FIELD_LABELS, labels.begin() + editor::PLACEMENT_FIELDS.size());
        const float column = field_column(labels);
        ImGui::BeginDisabled(!editor::placeable(*object));
        placement_rows(editor, *object, column);
        ImGui::EndDisabled();
        draw_path_rows(editor, column);
    }
    ImGui::Separator();
    hint(unsaved(editor) ? "Unsaved changes (Ctrl+S saves)" : "No unsaved changes");
    if (!editor.status.empty()) {
        ImGui::TextWrapped("%s", editor.status.c_str());
    }
    draw_bake_check(editor);
}

void
draw_handle_bar(Editor& editor) {
    int handle = static_cast<int>(editor.handle);
    ImGui::RadioButton(MOVE, &handle, static_cast<int>(Handle::Move));
    flow(check_width(ROTATE));
    ImGui::RadioButton(ROTATE, &handle, static_cast<int>(Handle::Rotate));
    flow(check_width(SCALE));
    ImGui::RadioButton(SCALE, &handle, static_cast<int>(Handle::Scale));
    editor.handle = static_cast<Handle>(handle);
    flow(check_width(LOCAL_AXES));
    ImGui::Checkbox(LOCAL_AXES, &editor.local_axes);
}

void
draw_handles(Editor& editor, const Frames& frames, const FrameRect& frame) {
    const std::optional<ViewCamera> camera = frames.view_camera();
    if (!camera) {
        return;
    }
    const mat4f_t view = editor::view_matrix(*camera);
    const mat4f_t projection = editor::projection_matrix(*camera, camera->near_z * FAR_IN_NEARS);
    const GizmoMatrix gizmo_view = gizmo(view), gizmo_projection = gizmo(projection);
    const ImVec2 min = frame.min, max = frame.max;
    ImDrawList* draw = ImGui::GetWindowDrawList();
    const int first_command = draw->CmdBuffer.Size - 1;
    ImGuizmo::SetDrawlist(draw);
    ImGuizmo::SetOrthographic(false);
    ImGuizmo::SetRect(min.x, min.y, max.x - min.x, max.y - min.y);
    // A picked key's handle stands in for its camera's own.
    const PathHandles on_path = draw_path(editor, frames, frame, view, projection);
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    const std::optional<mat4f_t> parent = object != nullptr ? frames.parent_world(object->path) : std::nullopt;
    bool over_handles = on_path.took_click;
    if (!on_path.stands_in && object != nullptr && parent && editor::placeable(*object)) {
        over_handles = object_handles(editor, *object, *parent, gizmo_view, gizmo_projection);
    } else if (editor.handles_held) {
        // The object went away or stopped placing mid-drag: the drag ends here.
        end_drag(editor);
        editor.handles_held = false;
    }
    // The view cube shows which way the camera looks. It turns its own copy of the view, so it moves nothing.
    GizmoMatrix cube_view = gizmo_view;
    ImGuizmo::ViewManipulate(cube_view.data(), CUBE_DISTANCE,
                             ImVec2(max.x - CUBE_PX - CUBE_INSET_PX, min.y + CUBE_INSET_PX), ImVec2(CUBE_PX, CUBE_PX),
                             CUBE_BACKGROUND);
    const ImVec2 mouse = ImGui::GetIO().MousePos;
    const bool inside = mouse.x >= min.x && mouse.x < max.x && mouse.y >= min.y && mouse.y < max.y;
    if (inside && ImGui::IsMouseClicked(ImGuiMouseButton_Left) && !over_handles && !editor.handles_held
        && !ImGuizmo::IsViewManipulateHovered()) {
        pick(editor, frames, mat4f_mul(projection, view), frame, mouse);
    }
    // ImGuizmo clips to the frame alone (its rect, which also places its projection): a frame scrolled past the
    // window's edge would put its handles over the panels beside it, so what they drew keeps to the window too.
    const ImVec2 low = draw->GetClipRectMin(), high = draw->GetClipRectMax();
    for (int i = std::max(first_command, 0); i < draw->CmdBuffer.Size; ++i) {
        ImVec4& clip = draw->CmdBuffer[i].ClipRect;
        clip = ImVec4(std::max(clip.x, low.x), std::max(clip.y, low.y), std::min(clip.z, high.x),
                      std::min(clip.w, high.y));
    }
}

std::optional<ImVec2>
screen_origin(const mat4f_t& world, const mat4f_t& clip_from_world, const FrameRect& frame) {
    const ImVec2 min = frame.min, max = frame.max;
    const mat4f_t clip = mat4f_mul(clip_from_world, engine_frame(world));
    const float w = clip.m[3][3];
    if (w <= 0.0F) {
        return std::nullopt;
    }
    const float x = clip.m[0][3] / w, y = clip.m[1][3] / w;
    return ImVec2(min.x + (x + 1.0F) * 0.5F * (max.x - min.x), min.y + (1.0F - y) * 0.5F * (max.y - min.y));
}

bool
unsaved(const Editor& editor) {
    return editor.work.docs.unsaved();
}

std::string
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the step's file, then the open one.
step_refused(const editor::Docs& docs, const std::filesystem::path& file, const std::filesystem::path& open) {
    const auto differs = [](const auto& entry) { return entry.second.unsaved(); };
    const bool dropped = std::ranges::any_of(docs.paths, differs) || std::ranges::any_of(docs.timelines, differs)
                         || (file != open && docs.scene.unsaved());
    return !file.empty() && dropped
               ? std::format("{} has changes not saved, which this would drop: save them first", utf8(open.filename()))
               : "";
}

bool
dragging(const Editor& editor) {
    return editor.drag.has_value() || editor.path.drag.open() || editor.timeline.drag.open();
}

bool
sync(Editor& editor, const PlaceFn& place) {
    bool ok = true;
    for (const editor::Object& object : editor.work.docs.scene.objects) {
        const editor::Placement target = shown_placement(editor, object);
        editor::Placement& sent = editor.sent[object.path];
        if (sent == target) {
            continue;
        }
        if (place(object.path, editor::to_transform(target))) {
            sent = target;
        } else {
            ok = false;
        }
    }
    return ok;
}

} // namespace loupe::window
