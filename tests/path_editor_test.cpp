// The editor's camera paths without a window: a key drag ends in one SetKeys,
// keys are added and deleted through the undo stack, the engine flies a camera
// only while its path is not the pack's, and the scrub bar's time maps to the
// frame on the shown lap.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <optional>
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

void
pick(loupe::window::Editor& editor, size_t index) {
    loupe::window::pick_key(
        editor.path,
        {.id = keys_of(editor, CAMERA).at(index).id, .point = loupe::editor::KeyPoint::Eye, .camera = CAMERA});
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
                        && editor.path.key->id == keys_of(editor, CAMERA)[1].id
                        && std::fabs(keys_of(editor, CAMERA)[1].t - 2.5F) <= CLOSE
                        && keys_of(editor, CAMERA)[1].id < FIXED_ID,
                    "a key is added on the curve and picked");
    ok &= check(!loupe::window::add_key(editor, 2.5F) && keys_of(editor, CAMERA).size() == 4,
                "a second key at the same time is refused");
    ok &= check(editor.work.undo() && keys_of(editor, CAMERA) == walk(), "an add is one undo");
    std::string why;
    pick(editor, 0);
    ok &= check(!loupe::window::delete_key(editor, &why) && !why.empty() && keys_of(editor, CAMERA) == walk(),
                "the first key is not deleted, and says why");
    (void)loupe::window::add_key(editor, 2.5F);
    pick(editor, 1);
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

// Where `item` is in that Inspector, found with the mouse.
std::optional<ImVec2>
find(ImVec2 size, loupe::window::Editor& editor, ImGuiID item) {
    constexpr float ROW_STEP = 6;
    constexpr float COLUMN_STEP = 12;
    for (float y = 0; y < size.y; y += ROW_STEP) {
        for (float x = 0; x < size.x; x += COLUMN_STEP) {
            if (inspector_tick(size, editor, {x, y}) == item) {
                return ImVec2(x, y);
            }
        }
    }
    return std::nullopt;
}

// Key `key`'s field `label`, and number `i` of its point `label`.
ImGuiID
field_id(int key, const char* label) {
    return ImHashStr(label, 0, ImHashData(&key, sizeof key, ImHashStr("Inspector")));
}

ImGuiID
number_id(int key, const char* label, int i) {
    return ImHashStr("", 0, ImHashData(&i, sizeof i, field_id(key, label)));
}

// How wide number `i` of key 1's `point` is.
float
number_width(loupe::window::Editor& editor, ImVec2 size, const char* point, int i) {
    const ImGuiID number = number_id(1, point, i);
    const std::optional<ImVec2> at = find(size, editor, number);
    if (!at) {
        return 0;
    }
    float left = at->x, right = at->x;
    while (inspector_tick(size, editor, {left - 1, at->y}) == number) {
        left--;
    }
    while (inspector_tick(size, editor, {right + 1, at->y}) == number) {
        right++;
    }
    return right - left + 1;
}

// ImGui as a window 1280 by 800 has it, at `scale`.
struct Gui {
    explicit Gui(float scale) {
        ImGui::CreateContext();
        ImPlot::CreateContext(); // the theme's
        ImGuiIO& io = ImGui::GetIO();
        io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
        io.IniFilename = nullptr;
        io.DisplaySize = {1280, 800};
        loupe::window::apply_theme(scale);
        loupe::window::load_fonts();
    }

    Gui(const Gui&) = delete;
    Gui(Gui&&) = delete;
    Gui& operator=(const Gui&) = delete;
    Gui& operator=(Gui&&) = delete;

    ~Gui() {
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
    }
};

// An Inspector tall enough for three keys open, worked with the mouse.
struct Mouse {
    static constexpr ImVec2 SIZE{400, 790};
    loupe::window::Editor& editor;

    // Presses `item`, pulls it `by` pixels and lets go.
    void
    press(ImGuiID item, ImVec2 by = {}) const {
        (void)inspector_tick(SIZE, editor, {-1, -1});
        const std::optional<ImVec2> at = find(SIZE, editor, item);
        if (!check(at.has_value(), "the item is there to press") || !at) {
            return;
        }
        ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, true);
        (void)inspector_tick(SIZE, editor, *at);
        (void)inspector_tick(SIZE, editor, {at->x + by.x, at->y + by.y});
        ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, false);
        (void)inspector_tick(SIZE, editor, {at->x + by.x, at->y + by.y});
        // Apart from the next press: two on one row are no double click.
        ImGui::GetIO().DeltaTime = 1;
        (void)inspector_tick(SIZE, editor, {-1, -1});
        ImGui::GetIO().DeltaTime = 1.0F / 60;
    }

    void
    row(int key) const {
        press(ImHashStr(("###key" + std::to_string(key)).c_str(), 0, ImHashStr("Inspector")));
    }

    // Which keys' fields the Inspector shows, as "02" for the first and third.
    std::string
    open() const {
        std::string shown;
        for (size_t i = 0; i < keys_of(editor, CAMERA).size(); i++) {
            if (find(SIZE, editor, number_id(static_cast<int>(i), "eye", 0))) {
                shown += std::to_string(i);
            }
        }
        return shown;
    }

    // The picked key's place, -1 with none.
    int
    picked() const {
        const auto at = loupe::window::picked_key(editor.path, CAMERA, keys_of(editor, CAMERA));
        return at ? static_cast<int>(*at) : -1;
    }
};

bool
keys_open_and_close_apart() {
    const Gui gui(1);
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    const Mouse mouse{editor};
    (void)inspector_tick(Mouse::SIZE, editor, {-1, -1});
    bool ok = check(mouse.open().empty() && mouse.picked() == -1, "a path's keys start closed");
    mouse.row(0);
    mouse.row(1);
    ok &= check(mouse.open() == "01" && mouse.picked() == 1, "two keys are open, the last one clicked picked");
    mouse.row(0);
    ok &= check(mouse.open() == "1" && mouse.picked() == 1, "closing one leaves the other, and the pick");
    mouse.row(0);
    ok &= check(mouse.open() == "01" && mouse.picked() == 0, "opened again, it is picked");
    mouse.row(0);
    ok &= check(mouse.open() == "1" && mouse.picked() == -1, "closing the picked one unpicks it");
    return ok;
}

bool
a_field_picks_its_key() {
    const Gui gui(1);
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    const Mouse mouse{editor};
    pick(editor, 1);
    pick(editor, 2);
    mouse.press(number_id(1, "eye", 0), {40, 0});
    bool ok = check(mouse.picked() == 1 && mouse.open() == "12", "a field changed picks its key, and closes none");
    std::vector<CameraKey> others = keys_of(editor, CAMERA);
    ok &= check(others[1].eye[0] > walk()[1].eye[0], "and changes it");
    others[1] = walk()[1];
    ok &= check(others == walk(), "and no other key");
    mouse.press(field_id(2, "look_at##handle"));
    ok &= check(mouse.picked() == 2 && editor.path.key && editor.path.key->point == loupe::editor::KeyPoint::LookAt,
                "a key told to take the handle is picked, the handle on that point");
    return ok;
}

bool
open_keys_stay_through_edits() {
    const Gui gui(1);
    loupe::editor::Work project;
    loupe::window::Editor editor = two_cameras(project);
    const Mouse mouse{editor};
    pick(editor, 1);
    bool ok = check(loupe::window::add_key(editor, 2.5F) && mouse.open() == "12" && mouse.picked() == 1,
                    "a key added before an open one opens, and the other stays open");
    ok &= check(editor.work.undo() && mouse.open() == "1" && mouse.picked() == -1,
                "undone, the other is open still, and not picked in its place");
    ok &= check(editor.work.redo() && mouse.open() == "12" && mouse.picked() == 1, "redone, it is open and picked");
    std::string why;
    ok &= check(loupe::window::delete_key(editor, &why) && mouse.open() == "1" && mouse.picked() == -1,
                "deleted, the other stays open");
    ok &= check(editor.work.undo() && mouse.open() == "12", "a delete undone opens the key again");
    return ok;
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
        const Gui gui(opened.scale);
        loupe::editor::Work project;
        loupe::window::Editor editor = two_cameras(project);
        pick(editor, 1);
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
    }
    return ok;
}

bool
the_inspector_shows_its_keys() {
    bool ok = a_keys_numbers_fit();
    ok &= keys_open_and_close_apart();
    ok &= a_field_picks_its_key();
    ok &= open_keys_stay_through_edits();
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
    ok &= the_inspector_shows_its_keys();
    return ok ? 0 : 1;
}
