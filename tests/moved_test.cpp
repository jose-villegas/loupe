// What the Viewport shows after an edit is what the saved scene shows opened
// again, byte for byte, and undo and redo bring each picture back. Each edit
// moves, turns or scales one object of a copy of tests/moved, saves it through
// autana's scene_edit.py and builds its pack again. A field a timeline drives is
// drawn as the timeline has it, edited or not. Run as
// `moved_test tests/moved OUT AUTANA/launcher/demo`.
#include <cstdio>
#include <filesystem>
#include <functional>
#include <limits>
#include <memory>
#include <optional>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "editor/doc.hpp"
#include "editor/scene_tool.hpp"
#include "frames_fixture.hpp"
#include "moved_scene.hpp"
#include "scratch.hpp"
#include "tools.hpp"
#include "window/editor.hpp"

namespace {

using loupe::editor::Placement;

constexpr const char TEST[] = "moved_test";
constexpr loupe::test::Checks check{TEST};
// Frames stepped before the picture: the capybara is mid-walk.
constexpr int SHOWN = 5;

// An edit of one object, or of a path's key, as seen through `camera` at frame `shown`, the route's director held at
// `held_ms` when given. `driven`: a timeline drives what it edits, so the picture stays.
struct Case {
    std::string name, camera;
    std::function<std::unique_ptr<loupe::editor::Edit>(const loupe::editor::Docs&)> edit;
    int shown = SHOWN;
    std::optional<uint32_t> held_ms = std::nullopt;
    bool driven = false;
};

Case
placed(const std::string& object, const std::string& what, const std::function<void(Placement&)>& edit) {
    return {.name = object + " " + what, .camera = "camera", .edit = [object, edit](const loupe::editor::Docs& docs) {
                const Placement before = docs.scene.find(object)->local;
                Placement after = before;
                edit(after);
                return std::make_unique<loupe::editor::Place>(object,
                                                              loupe::editor::Move{.before = before, .after = after});
            }};
}

// The ridden prop's place edited, which the route's timeline drives.
Case
ridden(const std::string& when, int shown, std::optional<uint32_t> held_ms) {
    Case test =
        placed("ridden", "moved while its timeline " + when, [](Placement& p) { p.position = {0.0F, 0.0F, 4.0F}; });
    test.shown = shown;
    test.held_ms = held_ms;
    test.driven = true;
    return test;
}

// Of the key the shown frame lies just after.
Case
keyed(const std::string& what, const std::function<void(loupe::editor::CameraKey&)>& edit) {
    return {.name = "dolly " + what, .camera = "dolly", .edit = [edit](const loupe::editor::Docs& docs) {
                const std::vector<loupe::editor::CameraKey>& before = docs.paths.at("dolly").keys;
                std::vector<loupe::editor::CameraKey> after = before;
                edit(after.at(1));
                return std::make_unique<loupe::editor::SetKeys>("dolly", before, after);
            }};
}

std::vector<Case>
cases() {
    using Key = loupe::editor::CameraKey;
    return {
        placed("prop", "moved in z", [](Placement& p) { p.position[2] += 1.3F; }),
        placed("prop", "turned on every axis", [](Placement& p) { p.rotation_deg = {-35.0F, 110.0F, 65.0F}; }),
        placed("uneven", "scaled on one axis", [](Placement& p) { p.scale[2] = 1.6F; }),
        placed("held", "moved under its parent", [](Placement& p) { p.position = {-0.4F, 0.5F, 2.1F}; }),
        placed("held", "turned under its parent", [](Placement& p) { p.rotation_deg = {25.0F, -70.0F, 15.0F}; }),
        placed("holder", "turned with its child", [](Placement& p) { p.rotation_deg = {-30.0F, 10.0F, 40.0F}; }),
        placed("holder", "scaled with its child", [](Placement& p) { p.scale = {0.9F, 0.9F, 0.9F}; }),
        placed("inside", "moved under an uneven group", [](Placement& p) { p.position = {1.2F, -0.3F, 1.4F}; }),
        placed("stretched", "scaled with its child", [](Placement& p) { p.scale = {0.9F, 0.5F, 0.7F}; }),
        placed("capybara", "moved", [](Placement& p) { p.position = {-0.4F, -1.0F, 1.5F}; }),
        placed("capybara", "turned", [](Placement& p) { p.rotation_deg = {12.0F, -60.0F, 8.0F}; }),
        placed("camera", "moved and turned",
               [](Placement& p) {
                   p.position[0] += 1.0F;
                   p.rotation_deg[1] += 15.0F;
               }),
        placed("ridden", "turned where its timeline left it",
               [](Placement& p) { p.rotation_deg = {40.0F, 75.0F, 0.0F}; }),
        ridden("plays", 2, std::nullopt),
        ridden("is held", SHOWN, 30),
        ridden("has ended", SHOWN, std::nullopt),
        keyed("key's eye moved", [](Key& key) { key.eye = {1.5F, 2.0F, 5.0F}; }),
        keyed("key's look_at moved", [](Key& key) { key.look_at = {-0.5F, 1.0F, 2.5F}; }),
    };
}

// The scene file opened as Loupe opens it, stepped to where `test` edits it.
std::unique_ptr<loupe::Frames>
open_scene(const std::string& scene, // NOLINT(bugprone-easily-swappable-parameters): the file, then its picture
           const std::string& bmp, const Case& test) {
    loupe::Options options;
    options.scene = scene;
    options.out_bmp = bmp;
    options.render.camera = test.camera;
    // A mesh's level of detail follows where it stood on the frames before, so it is picked afresh on each.
    options.render.sets = {"render.lod_pick_every=1", "render.lod.hysteresis_px=0"};
    std::unique_ptr<loupe::Frames> frames = loupe::test::open_or_report(TEST, options);
    if (frames != nullptr) {
        frames->keep_checkpoints(std::numeric_limits<size_t>::max());
    }
    loupe::test::Straight straight;
    const std::vector<int> last = {test.shown};
    if (frames == nullptr || !loupe::test::step_straight(*frames, test.shown + 1, last, &straight)
        || (test.held_ms && !frames->seek_director("route", *test.held_ms))) {
        return nullptr;
    }
    return frames;
}

bool
same(const std::vector<uint8_t>& was, const loupe::Frames& frames, const std::string& what) {
    const std::vector<uint8_t> now = loupe::test::pixels(frames);
    if (was != now) {
        loupe::test::say_differs(TEST, was, now, frames.frame().stride);
    }
    return check(was == now, what);
}

// The editor's documents told to the engine, as each of the window's ticks does.
bool
sync(loupe::window::Editor& editor, loupe::Frames& frames) {
    const bool objects =
        loupe::window::sync(editor, [&frames](const std::string& object, const transformf_t& local,
                                              const auto& driven) { return frames.place(object, local, driven); });
    return loupe::window::sync_paths(
               editor,
               [&frames](const std::string& camera, loupe::Frames::PoseAt pose) {
                   return frames.fly(camera, std::move(pose));
               },
               [&frames](const std::string& camera) { return frames.land(camera); })
           && objects;
}

bool
run_case(const Case& test, const std::string& scene, const std::string& bmp, const std::filesystem::path& logs) {
    const std::string& name = test.name;
    std::unique_ptr<loupe::Frames> frames = open_scene(scene, bmp, test);
    loupe::editor::SceneRead read =
        loupe::editor::read_all({.toml = scene, .tools = loupe::tool_checkout(), .folder = logs});
    if (!check(frames != nullptr && read.scene, name + ": the scene opens " + read.why) || !read.scene) {
        return false;
    }
    loupe::editor::Work work;
    loupe::window::Editor editor = loupe::window::editor_over(work, std::move(*read.scene));
    for (auto& [camera, path] : read.paths) {
        loupe::window::open_path(editor, camera, std::move(path));
    }
    loupe::window::open_timelines(editor, std::move(read.timelines));
    const std::vector<uint8_t> first = loupe::test::pixels(*frames);
    work.push(test.edit(work.docs));
    bool ok = check(sync(editor, *frames), name + ": edited");
    const std::vector<uint8_t> edited = loupe::test::pixels(*frames);
    ok &=
        check((edited == first) == test.driven, name + (test.driven ? ": the picture stays" : ": the picture changes"));
    ok &= check(work.undo() && sync(editor, *frames), name + ": undone");
    ok &= same(first, *frames, name + ": undo gives the first picture back");
    ok &= check(work.redo() && sync(editor, *frames), name + ": redone");
    ok &= same(edited, *frames, name + ": redo gives the edited picture back");
    ok &= frames->close();
    std::string why;
    ok &= check(loupe::editor::save_scene(work.docs.scene, logs, &why)
                    && loupe::editor::save_each(work.docs.paths, &loupe::editor::save_path, logs, &why),
                name + ": saved " + why);
    frames = open_scene(scene, bmp, test);
    if (!check(frames != nullptr, name + ": the saved scene opens")) {
        return false;
    }
    ok &= same(edited, *frames, name + ": the saved scene opened again is the edited picture");
    return frames->close() && ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 4) {
        std::fprintf(stderr, "usage: %s tests/moved OUT AUTANA/launcher/demo\n", TEST);
        return 2;
    }
    const std::string scene = loupe::test::copy_moved(argv);
    const std::string bmp = (std::filesystem::path(argv[2]) / "out.bmp").string();
    const std::string keys = (std::filesystem::path(scene).parent_path() / "dolly.keys.toml").string();
    const std::string original = loupe::test::read_file(scene), original_keys = loupe::test::read_file(keys);
    const loupe::Scratch logs("moved_test-");
    bool ok = true;
    for (const Case& test : cases()) {
        ok &= run_case(test, scene, bmp, logs.path());
        loupe::test::write_file(scene, original);
        loupe::test::write_file(keys, original_keys);
    }
    return ok ? 0 : 1;
}
