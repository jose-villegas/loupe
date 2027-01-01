#include "window/editor.hpp"

#include <algorithm>
#include <array>
#include <cfloat>
#include <chrono>
#include <cmath>
#include <format>
#include <memory>
#include <string>
#include <thread>
#include <utility>
#include <vector>

#include "editor/file_edit.hpp"
#include "editor/keys_file.hpp"
#include "editor/placement.hpp"
#include "engine/engine_frame.hpp"
#include "failure.hpp"
#include "imgui_internal.h"
#include "log/log.hpp"
#include "paths.hpp"
#include "project/lighting.hpp"
#include "ui/draw_failure.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "window/scene_marks.hpp"
#include "window/visuals.hpp"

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
// Inspector drag speeds per pixel for editor::PLACEMENT_FIELDS in order: scene units, degrees, scale.
constexpr std::array<float, 3> FIELD_SPEEDS = {0.01F, 0.5F, 0.005F};

struct Tool {
    Handle handle;
    ImGuiKey key;
    const char* name;
    const char* icon;
};

constexpr std::array<Tool, 4> TOOLS = {{
    {.handle = Handle::Look, .key = ImGuiKey_Q, .name = "Look (Q)", .icon = ui::icon::LOOK},
    {.handle = Handle::Move, .key = ImGuiKey_W, .name = "Move (W)", .icon = ui::icon::MOVE},
    {.handle = Handle::Rotate, .key = ImGuiKey_E, .name = "Rotate (E)", .icon = ui::icon::ROTATE},
    {.handle = Handle::Scale, .key = ImGuiKey_R, .name = "Scale (R)", .icon = ui::icon::SCALE},
}};
// The Saving dialog's width, in font sizes.
constexpr float SAVING_WIDTH = 32.0F;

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

// `object`'s local matrix in the engine with what its parent hands down, and the scale it hands its own children: the
// pack moves a parent's uneven scale into them (autana's scene_asset.py), so the engine holds only even parents.
struct EngineLocal {
    mat4f_t handed = mat4f_identity(), local = mat4f_identity(), hands = mat4f_identity();
};

EngineLocal
engine_local(const Editor& editor, const editor::Object& object) {
    const std::vector<editor::Object>& objects = editor.work.docs.scene.objects;
    EngineLocal out;
    if (const editor::Object* parent = object.parent.empty() ? nullptr : editor.work.docs.scene.find(object.parent)) {
        out.handed = engine_local(editor, *parent).hands;
    }
    out.local = mat4f_mul(out.handed, editor::to_matrix(shown_placement(editor, object)));
    transformf_t whole;
    if (transformf_from_mat(out.local, &whole) && !transformf_scale_is_even(&whole)
        && std::ranges::find(objects, object.path, &editor::Object::parent) != objects.end()) {
        out.hands = mat4f_from_trs(vec3f_zero(), quatf_identity(), whole.scale);
        out.local = mat4f_mul(out.local, mat4f_invert_affine(out.hands));
    }
    return out;
}

// Whether `object` is `parent` or stands below it.
bool
at_or_under(const editor::SceneDoc& scene, const editor::Object* object, const std::string& parent) {
    while (object != nullptr && object->path != parent) {
        object = object->parent.empty() ? nullptr : scene.find(object->parent);
    }
    return object != nullptr;
}

// Why the pack would refuse the scene with `edited` as it is shown now, as autana's scene_asset.py does; empty when
// it would not.
std::string
pack_refuses(const Editor& editor, const editor::Object& edited) {
    if (std::ranges::any_of(shown_placement(editor, edited).scale, [](float scale) { return scale <= 0.0F; })) {
        return "a scale must be above 0";
    }
    const editor::SceneDoc& scene = editor.work.docs.scene;
    for (const editor::Object& object : scene.objects) {
        if (!at_or_under(scene, &object, edited.path)) {
            continue;
        }
        const EngineLocal at = engine_local(editor, object);
        transformf_t whole;
        if (!transformf_from_mat(at.local, &whole)) {
            return std::format("{}'s uneven scale would shear {}, which is turned", object.parent, object.path);
        }
        if (has_mesh(object) && gizmo(at.hands) != gizmo(mat4f_identity())) {
            return object.path + " draws and has children, so its scale must be the same on every axis";
        }
    }
    return {};
}

// Which fields of `object` are driven.
Driven
driven(const Editor& editor, const editor::Object& object) {
    const auto by = [&](const char* field) {
        const editor::Driver driver = driver_of(editor.work.docs, object.path, field);
        return driver.track != nullptr || driver.camera_path;
    };
    return {.position = by("position"), .rotation = by("rotation"), .scale = by("scale")};
}

// `object`'s driven field `name` at the shown time, or null.
DrivenField*
driven_field(Editor& editor, const editor::Object& object, const char* name) {
    const auto found = editor.driven.fields.find(name);
    return editor.driven.object == object.path && found != editor.driven.fields.end() ? &found->second : nullptr;
}

// A camera's local pose from the shown frame, in scene-file coordinates.
editor::Placement
path_placement(const Frames& frames, const editor::Object& object) {
    const auto local = frames.local_pose(object.path);
    editor::Placement at =
        local ? editor::to_placement(transformf_compute_matrix(&*local)).value_or(object.local) : object.local;
    std::ranges::transform(at.position, at.position.begin(),
                           [](float value) { return editor::rounded(value, editor::UNIT_STEP); });
    std::ranges::transform(at.rotation_deg, at.rotation_deg.begin(),
                           [](float value) { return editor::rounded(value, editor::DEGREE_STEP); });
    return at;
}

// Where `object` stands in the picture, with its driven fields at the shown time.
editor::Placement
standing(Editor& editor, const editor::Object& object) {
    editor::Placement out = shown_placement(editor, object);
    for (const editor::PlacementField& field : editor::PLACEMENT_FIELDS) {
        if (const DrivenField* by = driven_field(editor, object, field.name)) {
            out.*field.values = by->value;
        }
    }
    return out;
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
    // A value the drag did not move keeps the digits it has.
    const auto round = [](std::array<float, 3> values, const std::array<float, 3>& before, float step) {
        for (size_t i = 0; i < values.size(); i++) {
            values[i] = std::fabs(values[i] - before[i]) < step / 2 ? before[i] : editor::rounded(values[i], step);
        }
        return values;
    };
    switch (handle) {
        case Handle::Look: break;
        case Handle::Move: out.position = round(moved.position, out.position, editor::UNIT_STEP); break;
        case Handle::Rotate:
            out.rotation_deg = round(editor::nearest_angles(moved.rotation_deg, out.rotation_deg), out.rotation_deg,
                                     editor::DEGREE_STEP);
            break;
        case Handle::Scale: out.scale = round(moved.scale, out.scale, editor::UNIT_STEP); break;
    }
    return out;
}

ImGuizmo::OPERATION
operation(Handle handle) {
    switch (handle) {
        case Handle::Rotate: return ImGuizmo::ROTATE;
        case Handle::Scale: return ImGuizmo::SCALE;
        case Handle::Look:
        case Handle::Move: break;
    }
    return ImGuizmo::TRANSLATE;
}

// Marks take the click before the picture's picker. The engine's fallback is the nearest origin.
void
pick(Editor& editor, const Frames& frames, const MarkCanvas& canvas, const std::string& icon,
     const PickObject& pick_object) {
    const ImVec2 mouse = ImGui::GetMousePos();
    if (!icon.empty() || pick_object) {
        editor.selected = icon.empty() ? pick_object(mouse) : icon;
        editor.path.key.reset();
        return;
    }
    float nearest = PICK_RADIUS_PX * PICK_RADIUS_PX;
    for (const editor::Object& object : editor.work.docs.scene.objects) {
        const auto world = frames.world(object.path);
        if (!world) {
            continue;
        }
        const vec3f_t origin = mat4f_apply(&*world, {});
        // A covered icon must not be picked by its origin either.
        if (!has_mesh(object) && canvas.hidden(origin)) {
            continue;
        }
        if (const std::optional<ImVec2> at = canvas.project(origin)) {
            const float dx = at->x - mouse.x, dy = at->y - mouse.y;
            if (dx * dx + dy * dy < nearest) {
                nearest = dx * dx + dy * dy;
                editor.selected = object.path;
            }
        }
    }
}

// Takes `values` for the field: a driven one (`by`) keeps them for Key here, another moves the drag.
void
take_field(Editor& editor, const editor::Object& object, const editor::PlacementField& field, DrivenField* by,
           const editor::Placement& values) {
    if (by != nullptr) {
        by->typed = values.*field.values;
    } else {
        drag_to(editor, object, values);
    }
}

// One inspector row per placement field, its values `column` along, dragged or typed. A change moves the drag;
// letting go ends it. A timeline field keeps what is typed for Key here. A path field is read-only.
void
placement_rows(Editor& editor, const editor::Object& object, float column) {
    for (size_t i = 0; i < editor::PLACEMENT_FIELDS.size(); i++) {
        const editor::PlacementField& field = editor::PLACEMENT_FIELDS[i];
        DrivenField* by = driven_field(editor, object, field.name);
        const bool waits = by != nullptr && by->typed;
        editor::Placement placement = shown_placement(editor, object);
        if (by != nullptr) {
            placement.*field.values = by->typed.value_or(by->value);
        }
        ImGui::BeginDisabled(driver_of(editor.work.docs, object.path, field.name).camera_path);
        // The style's own colour: GetColorU32 would fade a greyed field twice.
        ImGui::PushStyleColor(ImGuiCol_Text, waits ? ImGui::ColorConvertU32ToFloat4(ui::SELECTED_MARK)
                                                   : ImGui::GetStyleColorVec4(ImGuiCol_Text));
        if (field_row(editor::PLACEMENT_FIELDS[i].name, column, placement.*field.values, FIELD_SPEEDS[i], "%.4g")) {
            take_field(editor, object, field, by, placement);
        }
        if (ImGui::IsItemDeactivatedAfterEdit()) {
            end_drag(editor);
        }
        if (waits) {
            ImGui::TextWrapped("Key here keys this %s", field.name);
        }
        ImGui::PopStyleColor();
        ImGui::EndDisabled();
    }
    if (editor.refused.object == object.path && !editor.refused.why.empty()) {
        ui::hint(("Not taken: " + editor.refused.why).c_str());
    }
}

// Which fields each timeline or camera path drives.
void
driven_lines(const Editor& editor, const editor::Object& object) {
    std::map<std::string, std::string> fields;
    for (const editor::PlacementField& field : editor::PLACEMENT_FIELDS) {
        const editor::Driver by = driver_of(editor.work.docs, object.path, field.name);
        if (by.camera_path || by.track != nullptr) {
            std::string& names = fields[by.camera_path ? object.path + "'s camera path" : by.director + "'s timeline"];
            names += (names.empty() ? "" : ", ") + std::string(field.name);
        }
    }
    for (const auto& [source, names] : fields) {
        ui::hint(std::format("{} drives {}", source, names).c_str());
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
draw_bake_check(const Editor& editor, ui::FoldedLists& folded) {
    if (editor.checking.running()) {
        ui::draw_wait_notice(ui::wait_notice("Checking which bakes changed", editor.checking.elapsed_s()));
    } else if (editor.checked) {
        if (!editor.checked->ok) {
            const auto why = "Bake check failed: " + editor.checked->why;
            ui::draw_failure(headline(why), detail(why));
        } else if (editor.checked->rebake_rows.empty()) {
            ImGui::TextWrapped("Re-keys no bakes");
        } else {
            const std::vector<std::string>& rows = editor.checked->rebake_rows;
            (void)ui::draw_list(folded, {.name = "Re-keyed bakes", .count = rows.size(), .entry = [&rows](size_t i) {
                                             return ui::ListEntry{.label = rows[i], .detail = {}, .tip = rows[i]};
                                         }});
        }
    }
}

// Whether the field `handle` moves is driven.
bool
handle_driven(const Editor& editor, const editor::Object& object, Handle handle) {
    const Driven by = driven(editor, object);
    switch (handle) {
        case Handle::Move: return by.position;
        case Handle::Rotate: return by.rotation;
        case Handle::Scale: return by.scale;
        case Handle::Look: break;
    }
    return false;
}

// The selected `object`'s handles under `parent`: a drag moves it, and letting go ends the drag in one edit.
// Grey and still for a driven field. True while the mouse is over them.
bool
object_handles(Editor& editor, const editor::Object& object, const mat4f_t& parent, const GizmoMatrix& view,
               const GizmoMatrix& projection, ImGuiID view_id, bool interact) {
    GizmoMatrix moved = gizmo(engine_frame(mat4f_mul(parent, editor::to_matrix(standing(editor, object)))));
    ImGuizmo::Enable(interact && !handle_driven(editor, object, editor.handle));
    const ImGuizmo::MODE mode = editor.local_axes ? ImGuizmo::LOCAL : ImGuizmo::WORLD;
    const ImGuizmo::OPERATION part = operation(editor.handle);
    if (ImGuizmo::Manipulate(view.data(), projection.data(), part, mode, moved.data())) {
        const mat4f_t local = mat4f_mul(mat4f_invert_affine(parent), engine_frame(from_gizmo(moved)));
        // A turn about the world's axes under an unevenly scaled parent can shear; a placement cannot hold that.
        if (const std::optional<editor::Placement> placed = editor::to_placement(local)) {
            const editor::Placement before = shown_placement(editor, object);
            drag_to(editor, object, handle_result(editor.handle, {.before = before, .after = *placed}));
        }
    }
    ImGuizmo::Enable(true);
    if (ImGuizmo::IsUsing()) {
        editor.handle_owner = view_id;
        editor.handle_tick = ImGui::GetFrameCount();
    } else if (editor.handle_owner == view_id) {
        end_drag(editor);
        editor.handle_owner = 0;
    }
    return ImGuizmo::IsOver(part);
}

} // namespace

void
drag_to(Editor& editor, const editor::Object& object, const editor::Placement& now) {
    const std::optional<Drag> before = editor.drag;
    if (!editor.drag || editor.drag->object != object.path) {
        editor.drag = Drag{.object = object.path, .before = object.local, .now = now};
    } else {
        editor.drag->now = now;
    }
    editor.refused = {.object = object.path, .why = pack_refuses(editor, object)};
    if (!editor.refused.why.empty()) {
        editor.drag = before;
    }
}

void
follow_driven(Editor& editor, const Frames& frames) {
    DrivenFields now{.object = editor.selected, .fields = {}};
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    if (object == nullptr) {
        editor.driven = std::move(now);
        return;
    }
    for (const editor::PlacementField& field : editor::PLACEMENT_FIELDS) {
        const editor::Driver by = driver_of(editor.work.docs, editor.selected, field.name);
        if (by.camera_path) {
            now.fields[field.name].value = path_placement(frames, *object).*field.values;
            continue;
        }
        const std::optional<Frames::DirectorClock> clock = frames.director_clock(by.director);
        if (by.track == nullptr || !clock) {
            continue;
        }
        const editor::Placement at = editor::placement_at(
            *by.track, static_cast<float>(clock->t_ms) / static_cast<float>(editor::MS_PER_S), object->local);
        DrivenField& out = now.fields[field.name] = {.t_ms = clock->t_ms, .value = at.*field.values, .typed = {}};
        if (const DrivenField* was = driven_field(editor, *object, field.name);
            was != nullptr && was->t_ms == out.t_ms) {
            out.typed = was->typed;
        }
    }
    editor.driven = std::move(now);
}

Editor
editor_over(editor::Work& work, editor::SceneDoc doc) {
    Editor editor(work);
    editor.work.docs.scene = std::move(doc);
    const std::vector<editor::Object>& objects = editor.work.docs.scene.objects;
    editor.tree = object_tree(objects);
    for (const auto& object : objects) {
        editor.sent[object.path] = editor::gizmo(engine_local(editor, object).local);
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
    read = editor::read_all({.toml = scene, .tools = tools, .folder = scratch.path()}, stop);
    if (read.scene) {
        for (const project::Light& light : project::read_lighting(scene).lights) {
            if (editor::Object* object = read.scene->find(light.object)) {
                object->sun = light.kind == project::Light::Kind::Sun;
            }
        }
    }
    return read;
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
    for (auto& [camera, path] : read.paths) {
        open_path(editor, camera, std::move(path));
    }
    open_timelines(editor, std::move(read.timelines));
    if (!read.unread.empty()) {
        editor.status = "Keys files not read: " + read.unread;
        log::error(editor.status);
    }
    editor.scratch = std::move(scratch);
    return editor;
}

EditAsk
edit_keys(Editor& editor) {
    EditAsk ask;
    ask.save = ImGui::IsKeyChordPressed(ImGuiMod_Ctrl | ImGuiKey_S);
    if (ImGui::IsPopupOpen(SAVING.title.data())) {
        return ask;
    }
    if (ui::clear_selection_key() && !dragging(editor)) {
        editor.selected.clear();
        editor.path.key.reset();
    }
    if (ImGui::GetTopMostPopupModal() == nullptr && !ImGui::IsMouseDown(ImGuiMouseButton_Right)
        && !ImGui::GetIO().WantTextInput && !dragging(editor)) {
        for (const Tool& tool : TOOLS) {
            if (ImGui::IsKeyPressed(tool.key, false)) {
                editor.handle = tool.handle;
            }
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

// Saves the scene's other files, returning what failed and why.
static std::string
save_sidecars(editor::Docs& docs, const std::filesystem::path& folder) {
    std::string left;
    std::string why;
    if (!editor::save_each(docs.paths, editor::save_path, folder, &why)) {
        left = "a camera path not saved: " + why;
    }
    if (!editor::save_each(docs.timelines, editor::save_timeline, folder, &why)) {
        left += (left.empty() ? "" : "; ") + ("a timeline not saved: " + why);
    }
    if (!editor::save_each(docs.probes, editor::save_probes, folder, &why, &editor::ProbeSettings::toml)) {
        left += (left.empty() ? "" : "; ") + ("probe settings not saved: " + why);
    }
    return left;
}

// Writes what `docs` holds that their files do not, logs in `folder`.
static Saved
write_docs(editor::Docs docs, bool as_step, const std::filesystem::path& folder) {
    Saved done{.docs = std::move(docs), .before = {}, .after = {}, .as_step = as_step, .failed = {}};
    // A scene step over files that cannot be saved would hide their edits.
    if (as_step) {
        done.failed = save_sidecars(done.docs, folder);
        if (!done.failed.empty()) {
            return done;
        }
    }
    const std::filesystem::path& toml = done.docs.scene.toml;
    done.before = read_text(toml);
    std::string why;
    done.scene_written = editor::save_scene(done.docs.scene, folder, &why);
    if (!done.scene_written) {
        done.failed = utf8(toml.filename()) + ": " + why;
        return done;
    }
    done.after = read_text(toml);
    done.failed = save_sidecars(done.docs, folder);
    return done;
}

void
keep_saves(Editor& editor) {
    const std::optional<std::string> from = std::exchange(editor.saved_from, std::nullopt);
    const std::filesystem::path& toml = editor.work.docs.scene.toml;
    if (std::string to = from ? read_text(toml) : std::string(); from && *from != to) {
        editor.work.push(std::make_unique<editor::SetFileText>(toml, *from, std::move(to)));
    }
}

// Each document's `saved` as `wrote` left it: what the files hold now, whatever was edited meanwhile.
static void
take_saved(editor::Docs& docs, const editor::Docs& wrote) {
    for (editor::Object& object : docs.scene.objects) {
        if (const editor::Object* written = wrote.scene.find(object.path)) {
            object.saved = written->saved;
        }
    }
    const auto take = [](auto& held, const auto& written) {
        for (auto& [name, doc] : held) {
            if (const auto found = written.find(name); found != written.end()) {
                doc.saved = found->second.saved;
            }
        }
    };
    take(docs.paths, wrote.paths);
    take(docs.timelines, wrote.timelines);
    take(docs.probes, wrote.probes);
}

// Takes a save's outcome: the documents' saved values, the undo history's step, and what the Inspector says.
static void
land_save(Editor& editor, const Saved& done) {
    take_saved(editor.work.docs, done.docs);
    // Nothing written and nothing said: the job threw, and logged it.
    editor.save_failed = done.scene_written || !done.failed.empty() ? done.failed : "the Console says why";
    const std::filesystem::path& toml = editor.work.docs.scene.toml;
    if (done.scene_written) {
        editor.check_due = true;
        // An edit made meanwhile stays the last step: the save is no step until keep_saves() makes it one.
        const bool step = done.as_step && !unsaved(editor);
        if ((step || !editor.work.edits.saved(toml, done.before, done.after)) && !editor.saved_from) {
            editor.saved_from = done.before;
        }
        if (step) {
            keep_saves(editor);
        }
        editor.status = "Saved " + utf8(toml.filename()) + (done.failed.empty() ? "" : "; " + done.failed);
    } else {
        editor.status = "Not saved: " + editor.save_failed;
    }
    if (!editor.save_failed.empty()) {
        log::error(editor.status);
        editor.save_asked.reset();
    }
}

// Ends `job`, whose answer is not wanted; whether it has.
template <class T>
static bool
ended(BackgroundJob<T>& job) {
    job.cancel();
    (void)job.take();
    return !job.running();
}

void
apply(Editor& editor, const EditAsk& ask) {
    // A drag in progress ends first.
    if (dragging(editor) || !ask.save || editor.scratch == nullptr) {
        return;
    }
    const bool as_step = ask.as_step || (editor.save_asked && editor.save_asked->as_step);
    editor.save_asked = EditAsk{.save = true, .as_step = as_step};
    editor.save_failed.clear();
}

bool
saving(const Editor& editor) {
    return editor.saving.running() || editor.save_asked.has_value();
}

void
step_save(Editor& editor) {
    collect_check(editor);
    if (const std::optional<Saved> done = editor.saving.take()) {
        land_save(editor, *done);
    }
    if (editor.saving.running()) {
        return;
    }
    const std::filesystem::path folder = saving(editor) || editor.check_due ? editor.scratch->path() : "";
    if (const std::optional<EditAsk> ask = editor.save_asked) {
        // Windows replaces no file another program reads, and each writes a log the save's tool, or the next check,
        // opens. sync_timelines() builds the tracks again after.
        editor.check_due |= editor.checking.running();
        const bool unchecked = ended(editor.checking);
        if (!ended(editor.timeline.building) || !unchecked) {
            return;
        }
        editor.save_asked.reset();
        editor.status.clear();
        editor.saving.start(
            [docs = editor.work.docs, as_step = ask->as_step || editor.reopens,
             folder](const std::stop_token&) mutable { return write_docs(std::move(docs), as_step, folder); });
    } else if (std::exchange(editor.check_due, false)) {
        editor.checked.reset();
        editor.checking.start([toml = editor.work.docs.scene.toml, folder](const std::stop_token& stop) {
            return editor::rebuild(toml, folder, stop);
        });
    }
}

void
finish_saves(Editor& editor) {
    while (saving(editor)) {
        step_save(editor);
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
}

static ui::DialogType
save_dialog_type(const Editor* editor) {
    if (editor == nullptr || saving(*editor)) {
        return ui::DialogType::None;
    }
    if (!editor->save_failed.empty()) {
        return ui::DialogType::Error;
    }
    return unsaved(*editor) ? ui::DialogType::Warning : ui::DialogType::None;
}

static Closing
draw_save_question(const Editor& editor) {
    std::string message;
    if (!editor.save_failed.empty()) {
        message = editor.status + '\n';
    }
    message += std::format("Save changes to {}?", utf8(editor.work.docs.scene.toml.filename()));
    ui::modal_message(message.c_str(), ImGui::GetFontSize() * SAVING_WIDTH);
    ui::modal_actions({"Cancel", "Don't save", "Save"});
    const bool cancel = ImGui::Button("Cancel");
    ImGui::SameLine();
    const bool leave = ImGui::Button("Don't save");
    ImGui::SameLine();
    const bool save = ui::accent_button("Save") || ImGui::IsKeyPressed(ImGuiKey_Enter, false);
    if (cancel) {
        return Closing::Cancel;
    }
    if (save) {
        return Closing::Save;
    }
    return leave ? Closing::Leave : Closing::Wait;
}

static Closing
draw_save_progress(const Editor* editor) {
    if (editor != nullptr) {
        ui::draw_wait_notice(ui::wait_notice_at_once("Saving " + utf8(editor->work.docs.scene.toml.filename()),
                                                     editor->saving.elapsed_s()),
                             false, ImGui::GetFontSize() * SAVING_WIDTH);
    }
    ui::modal_actions({"Cancel"});
    return ui::accent_button("Cancel") ? Closing::Cancel : Closing::Wait;
}

Closing
draw_saving(const Editor* editor) {
    const char* const title = SAVING.title.data();
    const ui::DialogType type = save_dialog_type(editor);
    const bool asking = type != ui::DialogType::None;
    if ((asking || (editor != nullptr && !save_notice(*editor).text.empty())) && !ImGui::IsPopupOpen(title)) {
        ImGui::OpenPopup(title);
    }
    const ui::Modal modal = ui::begin_modal(title, type);
    if (modal != ui::Modal::Open) {
        return modal == ui::Modal::Dismissed ? Closing::Cancel : Closing::Wait;
    }
    const Closing pressed = asking ? draw_save_question(*editor) : draw_save_progress(editor);
    if (editor == nullptr || pressed == Closing::Cancel || pressed == Closing::Leave) {
        ImGui::CloseCurrentPopup();
    }
    ImGui::EndPopup();
    return pressed;
}

ui::WaitNotice
save_notice(const Editor& editor) {
    return ui::wait_notice("Saving " + utf8(editor.work.docs.scene.toml.filename()),
                           editor.saving.running() ? editor.saving.elapsed_s() : 0);
}

void
draw_outliner(Editor& editor, OutlinerMenu& menu) {
    draw_objects(editor.tree, editor.work.docs.scene.objects, menu, editor.selected, &editor.frame_object);
}

void
draw_inspector(Editor& editor, ui::FoldedLists& folded) {
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    if (object == nullptr) {
        ui::hint("Select an object in the outliner or the viewport");
    } else {
        ImGui::TextWrapped("%s", object->path.c_str());
        component_names(object->components);
        if (object->baked) {
            ImGui::PushStyleColor(ImGuiCol_Text, ui::WARNING_COLOUR);
            ImGui::TextWrapped("%s %s", icon::BAKED.glyph, icon::BAKED.name);
            ImGui::PopStyleColor();
        }
        if (!editor::placeable(*object)) {
            ui::hint(object->locked.c_str());
        }
        std::array<const char*, editor::PLACEMENT_FIELDS.size()> labels = {};
        for (size_t i = 0; i < editor::PLACEMENT_FIELDS.size(); i++) {
            labels[i] = editor::PLACEMENT_FIELDS[i].name;
        }
        const float column = field_column(labels);
        driven_lines(editor, *object);
        ImGui::BeginDisabled(!editor::placeable(*object));
        placement_rows(editor, *object, column);
        ImGui::EndDisabled();
        draw_path_rows(editor, folded);
    }
    draw_save_status(editor, folded);
}

void
draw_save_status(const Editor& editor, ui::FoldedLists& folded) {
    ImGui::Separator();
    ui::hint(unsaved(editor) ? "Unsaved changes (Ctrl+S saves)" : "No unsaved changes");
    if (!editor.status.empty()) {
        ImGui::TextWrapped("%s", editor.status.c_str());
    }
    ui::draw_wait_notice(save_notice(editor));
    draw_bake_check(editor, folded);
}

const char*
tool_name(Handle handle) {
    return TOOLS.at(static_cast<size_t>(handle)).name;
}

void
draw_toolbox(Editor& editor) {
    const float pad = ImGui::GetStyle().FramePadding.y;
    const float side = ImGui::GetFrameHeight();
    const float height = (side + pad) * TOOLS.size() + pad;
    // A child owns the mouse where the tools overlap the picture.
    ImGui::PushStyleColor(ImGuiCol_ChildBg, ImGui::GetStyleColorVec4(ImGuiCol_FrameBg));
    ImGui::PushStyleVar(ImGuiStyleVar_ChildRounding, ImGui::GetStyle().FrameRounding);
    if (ImGui::BeginChild("Toolbox", {side + 2 * pad, height}, ImGuiChildFlags_None,
                          ImGuiWindowFlags_NoScrollbar | ImGuiWindowFlags_NoScrollWithMouse)) {
        float y = pad;
        for (size_t i = 0; i < TOOLS.size(); ++i) {
            const Tool& tool = TOOLS[i];
            ImGui::SetCursorPos({pad, y});
            if (ui::tool_button(tool.name, tool.icon, editor.handle == tool.handle) && !dragging(editor)) {
                editor.handle = tool.handle;
            }
            y += side + pad;
        }
    }
    ImGui::EndChild();
    ImGui::PopStyleVar();
    ImGui::PopStyleColor();
}

void
draw_axes(Editor& editor) {
    bool& local = editor.local_axes;
    if (ui::tool_button("Local axes", ui::icon::WORLD, !local,
                        local ? "Local axes: switch to world axes" : "World axes: switch to local axes")
        && !dragging(editor)) {
        local = !local;
    }
}

bool
pick_click(const Editor& editor, const FrameRect& frame) {
    const ImGuiIO& io = ImGui::GetIO();
    const auto inside = [&frame](ImVec2 at) {
        return at.x >= frame.min.x && at.x < frame.max.x && at.y >= frame.min.y && at.y < frame.max.y;
    };
    if (!inside(io.MousePos) || io.KeyAlt || ImGui::IsMouseDown(ImGuiMouseButton_Right) || !ImGui::IsWindowHovered()) {
        return false;
    }
    if (editor.handle != Handle::Look) {
        return ImGui::IsMouseClicked(ImGuiMouseButton_Left);
    }
    // Look picks on the release, of a press that began on the picture too.
    return ImGui::IsMouseReleased(ImGuiMouseButton_Left) && inside(io.MouseClickedPos[ImGuiMouseButton_Left])
           && !ImGui::IsMouseDragPastThreshold(ImGuiMouseButton_Left);
}

bool
draw_view_cube(const char* id, const ViewCamera& camera, const FrameRect& frame) {
    // It turns its own copy of the view, so it moves nothing.
    GizmoMatrix view = gizmo(editor::view_matrix(camera));
    const GizmoMatrix projection = gizmo(editor::projection_matrix(camera, camera.near_z * FAR_IN_NEARS));
    GizmoMatrix still = gizmo(mat4f_identity());
    const ImVec2 at(frame.max.x - CUBE_PX - CUBE_INSET_PX, frame.min.y + CUBE_INSET_PX), size(CUBE_PX, CUBE_PX);
    ImGuizmo::SetDrawlist(ImGui::GetWindowDrawList());
    ImGuizmo::PushID(id);
    ImGuizmo::ViewManipulate(view.data(), projection.data(), ImGuizmo::TRANSLATE, ImGuizmo::WORLD, still.data(),
                             CUBE_DISTANCE, at, size, ui::HIDDEN);
    ImGuizmo::PopID();
    return ImGuizmo::IsViewManipulateHovered();
}

static void
pick_read_only(Editor& editor, const Frames& frames, const MarkCanvas& canvas, const std::string& icon,
               const PickObject& pick_object, bool over_cube) {
    if (!over_cube && pick_click(editor, canvas.view.frame)) {
        pick(editor, frames, canvas, icon, pick_object);
    }
}

void
draw_handles(Editor& editor, const Frames& frames, const MarkedView& picture, bool show_marks,
             const PickObject& pick_object, bool editing) {
    const FrameRect& frame = picture.frame;
    const ViewCamera& camera = picture.camera;
    const std::string icon = show_marks ? draw_marks(editor, frames, picture) : "";
    ImDrawList* draw = ImGui::GetWindowDrawList();
    const int first_command = draw->CmdBuffer.Size - 1;
    const MarkCanvas canvas{.view = picture, .draw = *draw, .dpi = ImGui::GetStyle().FontScaleDpi};
    const bool over_cube = draw_view_cube(ImGui::GetCurrentWindow()->Name, camera, frame);
    if (!editing) {
        pick_read_only(editor, frames, canvas, icon, pick_object, over_cube);
        return;
    }
    follow_driven(editor, frames);
    const mat4f_t view = editor::view_matrix(camera);
    const mat4f_t projection = editor::projection_matrix(camera, camera.near_z * FAR_IN_NEARS);
    const GizmoMatrix gizmo_view = gizmo(view), gizmo_projection = gizmo(projection);
    const ImVec2 min = frame.min, max = frame.max;
    const ImGuiID view_id = ImGui::GetID("Handles");
    const ImGuiID owner = editor.handle_owner != 0 ? editor.handle_owner : editor.path.handle_owner;
    const bool interact =
        owner == view_id || (!over_cube && !ImGui::GetIO().KeyAlt && !ImGui::IsMouseDown(ImGuiMouseButton_Right));
    const bool clicked = owner == 0 && !over_cube && pick_click(editor, frame);
    ImGuizmo::PushID(static_cast<int>(view_id));
    ImGuizmo::SetDrawlist(draw);
    ImGuizmo::SetOrthographic(false);
    ImGuizmo::SetRect(min.x, min.y, max.x - min.x, max.y - min.y);
    // A picked key's handle stands in for its camera's own.
    const PathHandles on_path = draw_path(editor, frames, canvas, view, projection, view_id, interact, clicked);
    const editor::Object* object = editor.work.docs.scene.find(editor.selected);
    std::optional<mat4f_t> parent = object != nullptr ? frames.parent_world(object->path) : std::nullopt;
    if (parent) {
        parent = mat4f_mul(*parent, engine_local(editor, *object).handed);
    }
    bool over_handles = on_path.took_click;
    if (editor.handle != Handle::Look && !on_path.stands_in && object != nullptr && parent
        && editor::placeable(*object)) {
        over_handles = object_handles(editor, *object, *parent, gizmo_view, gizmo_projection, view_id, interact);
    }
    ImGuizmo::PopID();
    if (clicked && !over_handles && editor.handle_owner == 0 && editor.path.handle_owner == 0) {
        pick(editor, frames, canvas, icon, pick_object);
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

void
draw_handles(Editor& editor, const Frames& frames, const FrameRect& frame, bool show_marks) {
    const auto camera = frames.view_camera();
    if (!camera) {
        return;
    }
    const PictureDepth depth = show_marks ? frames.depth() : PictureDepth{};
    const std::string through = show_marks && frames.following() ? frames.active_camera() : "";
    draw_handles(
        editor, frames,
        {.camera = *camera, .frame = frame, .through = through, .depth = depth.camera.width > 0 ? &depth : nullptr},
        show_marks);
}

void
finish_handles(Editor& editor, bool editing) {
    const ImGuiID owner = editor.handle_owner != 0 ? editor.handle_owner : editor.path.handle_owner;
    if (owner == 0 || (editing && editor.handle_tick == ImGui::GetFrameCount())) {
        return;
    }
    ImGuizmo::PushID(static_cast<int>(owner));
    ImGuizmo::Enable(false);
    ImGuizmo::Enable(true);
    ImGuizmo::PopID();
    if (std::exchange(editor.handle_owner, 0) != 0) {
        end_drag(editor);
    }
    if (std::exchange(editor.path.handle_owner, 0) != 0) {
        editor.path.drag.end(editor.work);
    }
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
                         || std::ranges::any_of(docs.probes, differs) || (file != open && docs.scene.unsaved());
    return !file.empty() && dropped
               ? std::format("{} has changes not saved, which this would drop: save them first", utf8(open.filename()))
               : "";
}

bool
dragging(const Editor& editor) {
    return editor.handle_owner != 0 || editor.path.handle_owner != 0 || editor.drag.has_value()
           || editor.path.drag.open() || editor.timeline.drag.open() || editor.probe_edit.open();
}

bool
sync(Editor& editor, const PlaceFn& place) {
    bool ok = true;
    for (const editor::Object& object : editor.work.docs.scene.objects) {
        const EngineLocal target = engine_local(editor, object);
        const editor::GizmoMatrix matrix = editor::gizmo(target.local);
        editor::GizmoMatrix& sent = editor.sent[object.path];
        transformf_t local;
        if (sent == matrix || !transformf_from_mat(target.local, &local)) {
            continue;
        }
        if (place(object.path, local, driven(editor, object))) {
            sent = matrix;
        } else {
            ok = false;
        }
    }
    return ok;
}

} // namespace loupe::window
