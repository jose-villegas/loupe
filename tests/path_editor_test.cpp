// The editor's camera paths without a window: a key drag ends in one SetKeys,
// keys are added and deleted through the undo stack, the engine flies a camera
// only while its path is not the pack's, and the scrub bar's time maps to the
// frame on the shown lap.
#include <cmath>
#include <cstdio>
#include <string>
#include <vector>

#include "checks.hpp"
#include "editor/camera_path.hpp"
#include "engine/engine_frame.hpp"
#include "window/editor.hpp"
#include "window/path_editor.hpp"
#include "window/project_panel.hpp"

namespace {

using loupe::editor::CameraKey;

constexpr const char TEST[] = "path_editor_test";
constexpr const char CAMERA[] = "tour";
constexpr const char STREET[] = "street";
// The fixed paths' key ids: far past any next_key_id a test draws.
constexpr uint32_t FIXED_ID = 1000;
constexpr float CLOSE = 1e-4F;
// Frames this far apart, as a run at --dt 250.
constexpr uint32_t DT_MS = 250;

constexpr loupe::test::Checks check{TEST};

loupe::editor::Object
camera(const char* name) {
    return {.path = name,
            .parent = "",
            .kind = "camera",
            .local = {},
            .saved = {},
            .baked = false,
            .locked = "",
            .path_source = loupe::editor::PathSource{.keys = std::string(name) + ".keys.toml"}};
}

// Three keys over 10 s, open: the eye walks along x looking down -z.
std::vector<CameraKey>
walk() {
    std::vector<CameraKey> keys;
    for (int i = 0; i < 3; i++) {
        const auto x = static_cast<float>(i * 10);
        keys.push_back({.t = static_cast<float>(i) * 5.0F,
                        .eye = {x, 2.0F, 0.0F},
                        .look_at = {x, 2.0F, -10.0F},
                        .id = FIXED_ID + static_cast<uint32_t>(i)});
    }
    return keys;
}

// Over `project`'s documents and history, which outlive the editor.
loupe::window::Editor
two_cameras(loupe::editor::Work& project) {
    loupe::editor::SceneDoc doc;
    doc.toml = "walk.scene.toml";
    doc.objects = {camera(CAMERA), camera(STREET)};
    loupe::window::Editor editor = loupe::window::editor_over(project, std::move(doc));
    for (const char* name : {CAMERA, STREET}) {
        loupe::window::open_path(editor, name,
                                 {.keys_toml = std::string(name) + ".keys.toml",
                                  .keys = walk(),
                                  .saved = walk(),
                                  .file_ids = {FIXED_ID, FIXED_ID + 1, FIXED_ID + 2}});
    }
    editor.selected = CAMERA;
    return editor;
}

const std::vector<CameraKey>&
keys_of(const loupe::window::Editor& editor, const char* name) {
    return editor.work.docs.paths.at(name).keys;
}

bool
a_drag_is_one_edit() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    std::vector<CameraKey> moved = walk();
    moved[1].eye[1] = 3.0F;
    loupe::window::drag_keys(editor, CAMERA, moved);
    moved[1].eye[1] = 4.0F;
    loupe::window::drag_keys(editor, CAMERA, moved);
    bool ok = check(keys_of(editor, CAMERA) == walk() && loupe::window::shown_keys(editor, CAMERA) == moved
                        && !editor.work.edits.can_undo(),
                    "while dragged, the path shows the drag and the document waits");
    loupe::window::end_key_drag(editor);
    ok &=
        check(keys_of(editor, CAMERA) == moved && editor.work.edits.can_undo() && loupe::window::paths_unsaved(editor),
              "letting go pushes one edit");
    ok &= check(editor.work.edits.undo(editor.work.docs) && keys_of(editor, CAMERA) == walk()
                    && !editor.work.edits.can_undo() && !loupe::window::paths_unsaved(editor),
                "one undo takes the whole drag back");
    loupe::window::drag_keys(editor, CAMERA, moved);
    loupe::window::drag_keys(editor, CAMERA, walk());
    loupe::window::end_key_drag(editor);
    ok &= check(!editor.work.edits.can_undo(), "a drag back to where it began pushes nothing");
    return ok;
}

bool
a_key_drag_holds_undo_and_save() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    std::vector<CameraKey> moved = walk();
    moved[1].eye[1] = 3.0F;
    loupe::window::drag_keys(editor, CAMERA, moved);
    loupe::window::end_key_drag(editor);
    moved[1].eye[1] = 4.0F;
    loupe::window::drag_keys(editor, CAMERA, moved);
    loupe::window::undo_redo(project, &editor, true, false);
    bool ok = check(loupe::window::dragging(editor) && editor.work.edits.can_undo() && !editor.work.edits.can_redo(),
                    "while a key is dragged, undo waits");
    loupe::window::end_key_drag(editor);
    loupe::window::undo_redo(project, &editor, true, false);
    ok &= check(!loupe::window::dragging(editor) && editor.work.edits.can_redo(), "once let go, undo undoes");
    return ok;
}

bool
keys_are_added_and_deleted() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    bool ok = check(loupe::window::add_key(editor, 2.5F) && keys_of(editor, CAMERA).size() == 4 && editor.path.key
                        && editor.path.key->index == 1 && std::fabs(keys_of(editor, CAMERA)[1].t - 2.5F) <= CLOSE
                        && keys_of(editor, CAMERA)[1].id < FIXED_ID,
                    "a key is added on the curve and picked");
    ok &= check(!loupe::window::add_key(editor, 2.5F) && keys_of(editor, CAMERA).size() == 4,
                "a second key at the same time is refused");
    ok &= check(editor.work.edits.undo(editor.work.docs) && keys_of(editor, CAMERA) == walk(), "an add is one undo");
    std::string why;
    editor.path.key = loupe::window::KeyPick{.index = 0, .point = loupe::editor::KeyPoint::Eye, .camera = CAMERA};
    ok &= check(!loupe::window::delete_key(editor, &why) && !why.empty() && keys_of(editor, CAMERA) == walk(),
                "the first key is not deleted, and says why");
    (void)loupe::window::add_key(editor, 2.5F);
    editor.path.key = loupe::window::KeyPick{.index = 1, .point = loupe::editor::KeyPoint::Eye, .camera = CAMERA};
    ok &= check(loupe::window::delete_key(editor, &why) && keys_of(editor, CAMERA) == walk() && !editor.path.key,
                "an added key is deleted, and the pick with it");
    ok &=
        check(editor.work.edits.undo(editor.work.docs) && keys_of(editor, CAMERA).size() == 4, "a delete is one undo");
    return ok;
}

struct Engine {
    std::vector<std::string> flown, landed;
    loupe::Frames::PoseAt last;
    bool fails = false;
};

bool
sync(loupe::window::Editor& editor, Engine& engine) {
    engine.flown.clear();
    engine.landed.clear();
    return loupe::window::sync_paths(
        editor,
        [&engine](const std::string& name, loupe::Frames::PoseAt pose) {
            engine.flown.push_back(name);
            engine.last = std::move(pose);
            return !engine.fails;
        },
        [&engine](const std::string& name) {
            engine.landed.push_back(name);
            return !engine.fails;
        });
}

bool
the_engine_flies_only_an_edited_path() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    Engine engine;
    bool ok = check(sync(editor, engine) && engine.flown.empty() && engine.landed.empty(),
                    "the pack's own paths: every camera stays on its clip");
    std::vector<CameraKey> moved = walk();
    moved[1].eye[1] = 6.0F;
    loupe::window::drag_keys(editor, CAMERA, moved);
    ok &= check(sync(editor, engine) && engine.flown == std::vector<std::string>{CAMERA},
                "a drag flies its camera on the dragged path");
    const loupe::PathCurve curve = loupe::editor::path_curve(moved);
    const transformf_t expected = loupe::engine_frame(loupe::pose_on(curve, 5.0F));
    const transformf_t flown = engine.last(5000);
    ok &= check(std::fabs(flown.position.y - expected.position.y) <= CLOSE
                    && std::fabs(flown.position.z - expected.position.z) <= CLOSE,
                "the camera flies the curve in the engine's frame");
    const transformf_t lapped = engine.last(10000 + 5000);
    ok &= check(std::fabs(lapped.position.y - expected.position.y) <= CLOSE, "and round again past the last key");
    ok &= check(sync(editor, engine) && engine.flown.empty(), "flown once per change");
    loupe::window::end_key_drag(editor);
    ok &= check(sync(editor, engine) && engine.flown.empty(), "the drag's end changes nothing the camera flies");
    (void)editor.work.edits.undo(editor.work.docs);
    ok &= check(sync(editor, engine) && engine.landed == std::vector<std::string>{CAMERA},
                "undone back to the pack's path, the camera lands on its clip");
    std::vector<CameraKey> faulty = walk();
    faulty[2].t = faulty[1].t;
    loupe::window::drag_keys(editor, CAMERA, faulty);
    ok &= check(sync(editor, engine) && engine.flown.empty() && engine.landed.empty(),
                "a path that would not build is not flown");
    loupe::window::drag_keys(editor, CAMERA, moved);
    engine.fails = true;
    ok &= check(!sync(editor, engine) && engine.flown.size() == 1, "a failed fly says so");
    engine.fails = false;
    ok &= check(sync(editor, engine) && engine.flown.size() == 1, "and is tried again");
    editor.path.free.on = true;
    editor.path.free_camera = CAMERA;
    loupe::window::drag_keys(editor, CAMERA, walk());
    ok &= check(sync(editor, engine) && engine.flown.empty() && engine.landed.empty(),
                "the free view's camera is left to the free view while it stands");
    editor.path.free_moved = true;
    ok &= check(sync(editor, engine) && engine.flown == std::vector<std::string>{CAMERA}
                    && std::fabs(engine.last(0).position.x - editor.path.free.fly.pose.position.x) <= CLOSE,
                "a free view move flies its camera at the free pose");
    editor.path.free.on = false;
    ok &= check(sync(editor, engine) && engine.landed == std::vector<std::string>{CAMERA} && engine.flown.empty()
                    && editor.path.free_camera.empty(),
                "the free view off, its camera lands back on the pack's path");
    return ok;
}

bool
cameras_sync_apart() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    Engine engine;
    std::vector<CameraKey> moved = walk();
    moved[1].eye[1] = 6.0F;
    std::vector<CameraKey> faulty = walk();
    faulty[2].t = faulty[1].t;
    editor.work.docs.paths.at(CAMERA).keys = faulty;
    editor.work.docs.paths.at(STREET).keys = moved;
    bool ok = check(sync(editor, engine) && engine.flown == std::vector<std::string>{STREET},
                    "one camera's fault does not hold another's flight");
    editor.work.docs.paths.at(STREET).keys = walk();
    engine.fails = true;
    ok &= check(!sync(editor, engine) && engine.landed == std::vector<std::string>{STREET}, "a failed land says so");
    engine.fails = false;
    ok &= check(sync(editor, engine) && engine.landed == std::vector<std::string>{STREET} && sync(editor, engine)
                    && engine.landed.empty(),
                "and is tried again, once");
    editor.work.docs.paths.at(STREET).keys = moved;
    engine.fails = true;
    ok &= check(!sync(editor, engine), "a failed fly says so");
    engine.fails = false;
    editor.work.docs.paths.at(STREET).keys = walk();
    ok &= check(sync(editor, engine) && engine.landed == std::vector<std::string>{STREET},
                "a fly that failed may have taken the camera: back on the pack's path, it lands");

    // The free view handed back while its camera's path is edited: the camera flies the edit, not its clip.
    editor.work.docs.paths.at(CAMERA).keys = walk();
    editor.path.free.on = true;
    editor.path.free_camera = CAMERA;
    editor.path.free_moved = true;
    (void)sync(editor, engine);
    editor.work.docs.paths.at(CAMERA).keys = moved;
    editor.path.free.on = false;
    ok &=
        check(sync(editor, engine) && engine.landed == std::vector<std::string>{CAMERA}
                  && engine.flown == std::vector<std::string>{CAMERA}
                  && std::fabs(engine.last(5000).position.y
                               - loupe::engine_frame(loupe::pose_on(loupe::editor::path_curve(moved), 5.0F)).position.y)
                         <= CLOSE,
              "the free view off, its camera flies its edited path");
    return ok;
}

bool
the_scrub_seeks_on_the_shown_lap() {
    const std::vector<CameraKey> keys = walk();
    // Frame i is drawn at (i + 1) * DT_MS of play.
    bool ok = check(loupe::window::frame_at(keys, 2.0F, {.shown_ms = DT_MS, .dt_ms = DT_MS}) == 7,
                    "2 s on the first lap is frame 7");
    ok &= check(loupe::window::frame_at(keys, 2.0F, {.shown_ms = 10500, .dt_ms = DT_MS}) == 47,
                "2 s on the second lap is frame 47");
    ok &=
        check(loupe::window::frame_at(keys, 0.0F, {.shown_ms = DT_MS, .dt_ms = DT_MS}) == loupe::Frames::FIRST_SEEKABLE,
              "the path's start seeks to the first frame a seek reaches");
    ok &= check(loupe::window::frame_at(keys, 10.0F, {.shown_ms = DT_MS, .dt_ms = DT_MS}) == 38,
                "the path's end seeks to the lap's last frame, not the next lap's first");
    return ok;
}

} // namespace

int
main() {
    bool ok = a_drag_is_one_edit();
    ok &= keys_are_added_and_deleted();
    ok &= the_engine_flies_only_an_edited_path();
    ok &= cameras_sync_apart();
    ok &= a_key_drag_holds_undo_and_save();
    ok &= the_scrub_seeks_on_the_shown_lap();
    return ok ? 0 : 1;
}
