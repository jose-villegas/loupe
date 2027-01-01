// The editor's camera paths without a window: a key drag ends in one SetKeys,
// keys are added and deleted through the undo stack, the engine flies a camera
// only while its path is not the pack's, and the scrub bar's time maps to the
// frame on the shown lap.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <string>
#include <vector>

#include "checks.hpp"
#include "editor/camera_path.hpp"
#include "engine/engine_frame.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "window/editor.hpp"
#include "window/fonts.hpp"
#include "window/path_editor.hpp"
#include "window/project_panel.hpp"
#include "window/theme.hpp"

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
            .components = {"camera"},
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
                                 {.keys_toml = std::string(name) + ".keys.toml", .keys = walk(), .saved = walk()});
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
    editor.path.drag.set(editor.work, CAMERA, moved);
    moved[1].eye[1] = 4.0F;
    editor.path.drag.set(editor.work, CAMERA, moved);
    bool ok = check(keys_of(editor, CAMERA) == walk() && editor.path.drag.shown(editor.work, CAMERA) == moved
                        && !editor.work.edits.can_undo(),
                    "while dragged, the path shows the drag and the document waits");
    editor.path.drag.end(editor.work);
    ok &= check(keys_of(editor, CAMERA) == moved && editor.work.edits.can_undo() && editor.work.docs.unsaved(),
                "letting go pushes one edit");
    ok &= check(editor.work.undo() && keys_of(editor, CAMERA) == walk() && !editor.work.edits.can_undo()
                    && !editor.work.docs.unsaved(),
                "one undo takes the whole drag back");
    editor.path.drag.set(editor.work, CAMERA, moved);
    editor.path.drag.set(editor.work, CAMERA, walk());
    editor.path.drag.end(editor.work);
    ok &= check(!editor.work.edits.can_undo(), "a drag back to where it began pushes nothing");
    return ok;
}

bool
a_key_drag_holds_undo_and_save() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    std::vector<CameraKey> moved = walk();
    moved[1].eye[1] = 3.0F;
    editor.path.drag.set(editor.work, CAMERA, moved);
    editor.path.drag.end(editor.work);
    moved[1].eye[1] = 4.0F;
    editor.path.drag.set(editor.work, CAMERA, moved);
    loupe::window::undo_redo(project, &editor, true, false);
    bool ok = check(loupe::window::dragging(editor) && editor.work.edits.can_undo() && !editor.work.edits.can_redo(),
                    "while a key is dragged, undo waits");
    editor.path.drag.end(editor.work);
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
    ok &= check(editor.work.undo() && keys_of(editor, CAMERA) == walk(), "an add is one undo");
    std::string why;
    editor.path.key = loupe::window::KeyPick{.index = 0, .point = loupe::editor::KeyPoint::Eye, .camera = CAMERA};
    ok &= check(!loupe::window::delete_key(editor, &why) && !why.empty() && keys_of(editor, CAMERA) == walk(),
                "the first key is not deleted, and says why");
    (void)loupe::window::add_key(editor, 2.5F);
    editor.path.key = loupe::window::KeyPick{.index = 1, .point = loupe::editor::KeyPoint::Eye, .camera = CAMERA};
    ok &= check(loupe::window::delete_key(editor, &why) && keys_of(editor, CAMERA) == walk() && !editor.path.key,
                "an added key is deleted, and the pick with it");
    ok &= check(editor.work.undo() && keys_of(editor, CAMERA).size() == 4, "a delete is one undo");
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
    editor.path.drag.set(editor.work, CAMERA, moved);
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
    editor.path.drag.end(editor.work);
    ok &= check(sync(editor, engine) && engine.flown.empty(), "the drag's end changes nothing the camera flies");
    (void)editor.work.undo();
    ok &= check(sync(editor, engine) && engine.landed == std::vector<std::string>{CAMERA},
                "undone back to the pack's path, the camera lands on its clip");
    std::vector<CameraKey> faulty = walk();
    faulty[2].t = faulty[1].t;
    editor.path.drag.set(editor.work, CAMERA, faulty);
    ok &= check(sync(editor, engine) && engine.flown.empty() && engine.landed.empty(),
                "a path that would not build is not flown");
    editor.path.drag.set(editor.work, CAMERA, moved);
    engine.fails = true;
    ok &= check(!sync(editor, engine) && engine.flown.size() == 1, "a failed fly says so");
    engine.fails = false;
    ok &= check(sync(editor, engine) && engine.flown.size() == 1, "and is tried again");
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

    return ok;
}

bool
the_scrub_seeks_on_the_shown_lap() {
    const loupe::window::Play first{.shown_ms = DT_MS, .dt_ms = DT_MS, .duration_s = loupe::editor::path_end(walk())};
    // Frame i is drawn at (i + 1) * DT_MS of play.
    bool ok = check(loupe::window::frame_at(2.0F, first) == 7, "2 s on the first lap is frame 7");
    ok &=
        check(loupe::window::frame_at(2.0F, {.shown_ms = 10500, .dt_ms = DT_MS, .duration_s = first.duration_s}) == 47,
              "2 s on the second lap is frame 47");
    ok &= check(loupe::window::frame_at(0.0F, {.shown_ms = 36500, .dt_ms = 100, .duration_s = 36.303F}) == 363,
                "when the lap starts between frames, zero seeks to its first frame");
    ok &= check(loupe::window::frame_at(0.0F, first) == loupe::Frames::FIRST_SEEKABLE,
                "the path's start seeks to the first frame a seek reaches");
    ok &= check(loupe::window::frame_at(10.0F, first) == 38,
                "the path's end seeks to the lap's last frame, not the next lap's first");
    ok &= check(loupe::window::frame_at(2.0F, {.shown_ms = 4100, .dt_ms = 100, .duration_s = 4, .frames = 41}) == 19,
                "at the end of the run the ruler can still reach the whole path");
    return ok;
}

// Frames a tenth of a second apart, the first that can be shown at 0.2 s.
bool
a_frame_stands_for_a_key() {
    using loupe::window::key_at;
    const std::vector<CameraKey> keys = walk(); // 0, 5 and 10 s
    constexpr float FRAME_S = 0.1F;
    bool ok = check(key_at(keys, 5.04F, FRAME_S) == 1 && key_at(keys, 4.96F, FRAME_S) == 1,
                    "a frame within half a frame of a key stands for it");
    ok &= check(!key_at(keys, 5.1F, FRAME_S) && !key_at(keys, 0.3F, FRAME_S) && !key_at(keys, 9.8F, FRAME_S),
                "a frame further off stands for none");
    ok &= check(key_at(keys, 0.2F, FRAME_S) == 0, "the first frame that can be shown stands for the first key");
    ok &= check(key_at(keys, 9.9F, FRAME_S) == 2, "the last frame before the end stands for the last key");
    ok &= check(!key_at(keys, 10.1F, FRAME_S), "a time picked past the end is a key of its own");
    return ok;
}

bool
a_time_past_the_end_is_kept() {
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    loupe::window::PathEdit& edit = editor.path;
    edit.shown_ms = 11900;
    edit.shown_frame = 118;
    edit.frame_ms = 100;
    bool ok = check(std::fabs(loupe::window::shown_seconds(editor, CAMERA) - 1.9F) <= CLOSE,
                    "a frame past the end is on the next lap");
    edit.past = {.camera = CAMERA, .seconds = 12.0F, .frame = 118};
    ok &= check(loupe::window::shown_seconds(editor, CAMERA) == 12.0F, "unless its time was picked past the end");
    ok &= check(std::fabs(loupe::window::shown_seconds(editor, STREET) - 1.9F) <= CLOSE, "on that camera's path");
    (void)loupe::window::add_key(editor, 12.0F);
    ok &= check(loupe::editor::path_end(keys_of(editor, CAMERA)) == 12.0F
                    && std::fabs(loupe::window::shown_seconds(editor, CAMERA) - 11.9F) <= CLOSE,
                "once a key stands there, the frame is the last before it");
    edit.shown_frame = 50;
    edit.shown_ms = 5100;
    (void)editor.work.undo();
    ok &= check(std::fabs(loupe::window::shown_seconds(editor, CAMERA) - 5.1F) <= CLOSE,
                "another frame shown leaves the time picked");
    return ok;
}

// One tick of the Inspector on `editor`, `size` large, the mouse at `mouse`; what it is over.
ImGuiID
inspector_tick(ImVec2 size, loupe::window::Editor& editor, ImVec2 mouse) {
    static loupe::window::FoldedLists folded;
    ImGui::GetIO().AddMousePosEvent(mouse.x, mouse.y);
    ImGui::NewFrame();
    ImGui::SetNextWindowPos({0, 0});
    ImGui::SetNextWindowSize(size);
    ImGui::Begin("Inspector", nullptr, ImGuiWindowFlags_NoTitleBar);
    loupe::window::draw_inspector(editor, folded);
    ImGui::End();
    ImGui::EndFrame();
    return ImGui::GetCurrentContext()->HoveredId;
}

// How wide number `i` of the picked key's `point` is in that Inspector, found with the mouse.
float
number_width(loupe::window::Editor& editor, ImVec2 size, const char* point, int i) {
    constexpr float ROW_STEP = 6;
    constexpr float COLUMN_STEP = 12;
    const ImGuiID row = ImHashStr(point, 0, ImGui::FindWindowByName("Inspector")->ID);
    const ImGuiID number = ImHashStr("", 0, ImHashData(&i, sizeof i, row));
    for (float y = 0; y < size.y; y += ROW_STEP) {
        for (float x = 0; x < size.x; x += COLUMN_STEP) {
            if (inspector_tick(size, editor, {x, y}) != number) {
                continue;
            }
            float left = x, right = x;
            while (inspector_tick(size, editor, {left - 1, y}) == number) {
                left--;
            }
            while (inspector_tick(size, editor, {right + 1, y}) == number) {
                right++;
            }
            return right - left + 1;
        }
    }
    return 0;
}

// The Inspector as the window opens it, 1280 by 800, at a desktop's 100% and 150%.
bool
a_keys_numbers_fit() {
    struct Opened {
        float scale = 1;
        ImVec2 size;
    };

    bool ok = true;
    for (const Opened& opened :
         {Opened{.scale = 1.0F, .size = {252, 455}}, Opened{.scale = 1.5F, .size = {250, 430}}}) {
        ImGui::CreateContext();
        ImPlot::CreateContext(); // the theme's
        ImGuiIO& io = ImGui::GetIO();
        io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
        io.IniFilename = nullptr;
        io.DisplaySize = {1280, 800};
        loupe::window::apply_theme(opened.scale);
        loupe::window::load_fonts();
        loupe::editor::Work project;
        loupe::window::Editor editor = two_cameras(project);
        editor.path.key = {.index = 1, .point = loupe::editor::KeyPoint::Eye, .camera = CAMERA};
        for (int i = 0; i < 4; i++) {
            (void)inspector_tick(opened.size, editor, {-1, -1});
        }
        float text = 0;
        {
            const loupe::window::FontScope mono(loupe::window::FontRole::Mono);
            text = ImGui::CalcTextSize("-331.8").x;
        }
        for (const char* point : {"eye", "look_at"}) {
            ImGuiWindow* panel = ImGui::FindWindowByName("Inspector");
            ImGui::SetScrollY(panel, panel->ScrollMax.y);
            (void)inspector_tick(opened.size, editor, {-1, -1});
            float narrowest = opened.size.x;
            for (int i = 0; i < 3; i++) {
                narrowest = std::min(narrowest, number_width(editor, opened.size, point, i));
            }
            ok &= check(narrowest >= text + 2, std::string("-331.8 fits in ") + point + " at "
                                                   + std::to_string(opened.scale) + ": " + std::to_string(text) + " in "
                                                   + std::to_string(narrowest));
        }
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
    }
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
    ok &= a_frame_stands_for_a_key();
    ok &= a_time_past_the_end_is_kept();
    ok &= a_keys_numbers_fit();
    return ok ? 0 : 1;
}
