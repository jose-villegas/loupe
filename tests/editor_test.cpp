// The editor's documents without a window: one undo stack across edits, what
// may be placed, placements to and from autana's matrices, the handles'
// matrices against autana's pinhole, the save's arguments, the read's and the
// bake list's parses, the outliner's tree, and sync's placing.
#include <array>
#include <cmath>
#include <cstdio>
#include <memory>
#include <string>
#include <vector>

#include "checks.hpp"
#include "edited_file.hpp"
#include "editor/doc.hpp"
#include "editor/placement.hpp"
#include "editor/scene_tool.hpp"
#include "engine/engine_frame.hpp"
#include "scratch.hpp"
#include "window/editor.hpp"
#include "window/project_panel.hpp"

namespace {

using loupe::editor::Placement;

constexpr const char TEST[] = "editor_test";
constexpr float CLOSE = 1e-4F;
constexpr float CLOSE_DEGREES = 1e-2F;

constexpr loupe::test::Checks check{TEST};

bool
near(float a, float b, float tolerance = CLOSE) {
    return std::fabs(a - b) <= tolerance;
}

loupe::editor::Object
object(const char* path, const char* parent, const char* locked) {
    return {.path = path,
            .parent = parent,
            .components = {"mesh_renderer"},
            .local = {},
            .saved = {},
            .baked = false,
            .locked = locked,
            .path_source = std::nullopt};
}

loupe::editor::Docs
two_objects() {
    loupe::editor::Docs docs;
    docs.scene.objects = {object("capybara", "", ""), object("meadow", "", "'meadow' is baked")};
    return docs;
}

Placement
at(float x) {
    Placement placement;
    placement.position = {x, 0.0F, 0.0F};
    return placement;
}

std::unique_ptr<loupe::editor::Place>
place(const char* name, const Placement& before, const Placement& after) {
    return std::make_unique<loupe::editor::Place>(name, loupe::editor::Move{.before = before, .after = after});
}

bool
undo_is_one_stack() {
    loupe::editor::Docs docs = two_objects();
    loupe::editor::EditStack edits;
    bool ok = check(!edits.can_undo() && !edits.can_redo() && !edits.undo(docs), "an empty stack undoes nothing");
    edits.push(place("capybara", at(0), at(1)), docs);
    edits.push(place("capybara", at(1), at(2)), docs);
    ok &= check(docs.scene.find("capybara")->local == at(2) && docs.scene.unsaved(), "a push applies its edit");
    ok &= check(edits.undo(docs) && docs.scene.find("capybara")->local == at(1), "undo goes back one edit");
    ok &= check(edits.undo(docs) && docs.scene.find("capybara")->local == at(0) && !edits.can_undo(),
                "undo goes back to the start");
    ok &= check(!docs.scene.unsaved(), "undone back to the file's placement, nothing is unsaved");
    ok &= check(edits.redo(docs) && docs.scene.find("capybara")->local == at(1), "redo comes forward one edit");
    edits.push(place("capybara", at(1), at(5)), docs);
    ok &= check(!edits.can_redo() && docs.scene.find("capybara")->local == at(5),
                "a push after an undo drops what was undone");
    edits.push(place("no_such_object", at(0), at(1)), docs);
    ok &= check(docs.scene.find("capybara")->local == at(5) && edits.undo(docs),
                "a place on a missing object changes nothing and still undoes");
    return ok;
}

bool
what_autana_locks_stays() {
    const loupe::editor::Docs docs = two_objects();
    return check(loupe::editor::placeable(*docs.scene.find("capybara"))
                     && !loupe::editor::placeable(*docs.scene.find("meadow")),
                 "an object scene_edit.py gives a reason for is not placed; one it gives none for is");
}

bool
same_matrix(const mat4f_t& a, const mat4f_t& b) {
    bool same = true;
    for (int row = 0; row < 4; row++) {
        for (int column = 0; column < 4; column++) {
            same &= near(a.m[row][column], b.m[row][column]);
        }
    }
    return same;
}

bool
placement_round_trips() {
    bool ok = true;
    const std::vector<Placement> placements = {
        {.position = {1.5F, -2.0F, 0.25F}, .rotation_deg = {40.0F, 30.0F, 0.0F}, .scale = {1.0F, 1.0F, 1.0F}},
        {.position = {0.0F, 0.0F, 0.0F}, .rotation_deg = {-12.2F, 43.8F, 17.0F}, .scale = {1.5F, 2.0F, 0.5F}},
        {.position = {3.0F, 4.0F, 5.0F}, .rotation_deg = {80.0F, -170.0F, 95.0F}, .scale = {2.0F, 2.0F, 2.0F}},
    };
    for (const Placement& placement : placements) {
        const std::optional<Placement> back = loupe::editor::to_placement(loupe::editor::to_matrix(placement));
        bool same = back.has_value();
        for (size_t i = 0; back && same && i < 3; i++) {
            same &= near(back->position[i], placement.position[i])
                    && near(back->rotation_deg[i], placement.rotation_deg[i], CLOSE_DEGREES)
                    && near(back->scale[i], placement.scale[i]);
        }
        ok &= check(same, "a placement comes back from its matrix");
    }
    // At pitch 90 yaw and roll turn about one axis: the angles differ, the matrix does not.
    const Placement locked = {.position = {}, .rotation_deg = {90.0F, 20.0F, 30.0F}, .scale = {1.0F, 1.0F, 1.0F}};
    const std::optional<Placement> back = loupe::editor::to_placement(loupe::editor::to_matrix(locked));
    ok &= check(back && same_matrix(loupe::editor::to_matrix(*back), loupe::editor::to_matrix(locked)),
                "at pitch 90 the placement read back is the same turn");
    // What a placement cannot hold: shear, a mirror, a zero scale.
    mat4f_t sheared = loupe::editor::to_matrix(placements[0]);
    sheared.m[0][1] += 0.5F;
    Placement mirrored = placements[1], flat = placements[1];
    mirrored.scale[0] = -1.0F;
    flat.scale[2] = 0.0F;
    ok &=
        check(!loupe::editor::to_placement(sheared) && !loupe::editor::to_placement(loupe::editor::to_matrix(mirrored))
                  && !loupe::editor::to_placement(loupe::editor::to_matrix(flat)),
              "a sheared, mirrored or flattened matrix has no placement");
    return ok;
}

// A turn that goes on past pitch 90 or yaw 180 moves its own angle on; the others stay.
bool
a_turn_goes_on() {
    std::array<float, 3> pitched = {80.0F, 20.0F, 30.0F}, yawed = {25.0F, 170.0F, -40.0F};
    float worst = 0.0F;
    const auto follow = [&worst](std::array<float, 3>& shown, const std::array<float, 3>& turned) {
        const auto back = loupe::editor::to_placement(
            loupe::editor::to_matrix({.position = {}, .rotation_deg = turned, .scale = {1.0F, 1.0F, 1.0F}}));
        shown = back ? loupe::editor::nearest_angles(back->rotation_deg, shown) : std::array<float, 3>{};
        for (size_t i = 0; i < shown.size(); i++) {
            worst = std::fmax(worst, std::fabs(shown[i] - turned[i]));
        }
    };
    for (int step = 1; step <= 40; step++) {
        const auto on = static_cast<float>(step) * 0.5F;
        follow(pitched, {80.0F + on, 20.0F, 30.0F});
        follow(yawed, {25.0F, 170.0F + on, -40.0F});
    }
    // Within what the lock takes as upright.
    return check(worst < 0.1F, "a turn read back step by step goes on past pitch 90 and yaw 180, no field leaping");
}

bool
matrices() {
    const mat4f_t matrix = loupe::editor::to_matrix(
        {.position = {1.0F, 2.0F, 3.0F}, .rotation_deg = {10.0F, 20.0F, 30.0F}, .scale = {2.0F, 1.0F, 0.5F}});
    bool ok =
        check(same_matrix(loupe::engine_frame(loupe::engine_frame(matrix)), matrix), "engine_frame twice is no mirror");
    // ImGuizmo reads a column-major float[16]: the translation is elements 12..14.
    const loupe::editor::GizmoMatrix columns = loupe::editor::gizmo(matrix);
    ok &= check(columns[12] == 1.0F && columns[13] == 2.0F && columns[14] == -3.0F && columns[1] == matrix.m[1][0]
                    && same_matrix(loupe::editor::from_gizmo(columns), matrix),
                "the handles' matrix is column-major and comes back as it was");
    // A point the engine's pinhole puts at pixel (px, py) lands there through the handles' matrices.
    const loupe::ViewCamera camera = {.eye = {1.0F, 2.0F, -5.0F},
                                      .right = vec3f_unit_x(),
                                      .up = vec3f_unit_y(),
                                      .forward = vec3f_unit_z(),
                                      .fx = 300.0F,
                                      .fy = 300.0F,
                                      .cx = 190.0F,
                                      .cy = 220.0F,
                                      .near_z = 0.05F,
                                      .width = 368,
                                      .height = 448};
    const vec3f_t point = {1.6F, 2.9F, 1.0F};
    const vec3f_t offset = vec3f_sub(point, camera.eye);
    const float px = camera.cx + camera.fx * vec3f_dot(offset, camera.right) / vec3f_dot(offset, camera.forward);
    const float py = camera.cy - camera.fy * vec3f_dot(offset, camera.up) / vec3f_dot(offset, camera.forward);
    const mat4f_t world = mat4f_from_trs(point, quatf_identity(), vec3f_one());
    const mat4f_t clip = mat4f_mul(loupe::editor::projection_matrix(camera, 1000.0F),
                                   mat4f_mul(loupe::editor::view_matrix(camera), loupe::engine_frame(world)));
    const float w = clip.m[3][3];
    ok &= check(w > 0 && near(clip.m[0][3] / w, 2.0F * px / 368.0F - 1.0F)
                    && near(clip.m[1][3] / w, 1.0F - 2.0F * py / 448.0F),
                "the handles' view and projection put a point where autana's pinhole does");
    return ok;
}

bool
save_writes_only_what_moved() {
    loupe::editor::SceneDoc doc = two_objects().scene;
    doc.toml = "capybara.scene.toml";
    loupe::editor::Object& capybara = *doc.find("capybara");
    capybara.local.position = {0.5F, 0.0F, -0.25F};
    capybara.local.scale = {1.5F, 1.5F, 1.5F};
    doc.find("meadow")->local.rotation_deg = {0.1F, -90.0F, 1e-7F};
    const std::vector<std::string> expected = {"--set", "capybara.transform.position=0.5,0,-0.25",
                                               "--set", "capybara.transform.scale=1.5,1.5,1.5",
                                               "--set", "meadow.transform.rotation=0.1,-90,1e-07"};
    bool ok = check(loupe::editor::save_args(doc) == expected,
                    "the save sets only the fields that moved, every object's, in the fewest digits");
    for (loupe::editor::Object& item : doc.objects) {
        item.saved = item.local;
    }
    ok &= check(loupe::editor::save_args(doc).empty(), "nothing moved since the save: nothing to set");
    return ok;
}

bool
reads_parse_the_tools_output() {
    std::string why;
    const std::string json =
        R"({"objects": [{"name": "lid", "parent": "box", "transform": {"position": [0.0, 1.0, 0.0],)"
        R"( "rotation": [0.0, 90.0, 0.0], "scale": [1.0, 1.0, 1.0]}, "components": {"mesh_renderer":)"
        R"( {"mesh": "lid", "bake": false}}, "locked": {}},)"
        R"( {"name": "sun", "parent": null, "transform": {"position": [0.0, 0.0, 0.0],)"
        R"( "rotation": [40.0, 30.0, 0.0], "scale": [1.0, 1.0, 1.0]}, "components": {"light": {"type": "directional"}},)"
        R"( "locked": {"transform": "'sun' is a light"}},)"
        R"( {"name": "floor", "parent": null, "transform": {"position": [0.0, 0.0, 0.0],)"
        R"( "rotation": [0.0, 0.0, 0.0], "scale": [1.0, 1.0, 1.0]}, "components": {"mesh_renderer":)"
        R"( {"mesh": "floor", "bake": true}}, "locked": {"transform": "baked"}}]})"
        "\n";
    const std::optional<loupe::editor::SceneDoc> doc = loupe::editor::parse_scene(json, "x.scene.toml", &why);
    bool ok = check(doc && doc->objects.size() == 3 && doc->objects[0].parent == "box"
                        && doc->objects[0].local.rotation_deg[1] == 90.0F
                        && doc->objects[0].saved == doc->objects[0].local && doc->objects[0].locked.empty()
                        && doc->objects[1].locked == "'sun' is a light" && doc->objects[1].parent.empty(),
                    "the read's JSON becomes the document, saved as read, with autana's lock reasons");
    ok &= check(doc && doc->objects[0].components == std::vector<std::string>{"mesh_renderer"} && !doc->objects[0].baked
                    && doc->objects[1].components == std::vector<std::string>{"light"} && doc->objects[2].baked,
                "each object's components; a renderer with bake = true is baked");
    ok &= check(!loupe::editor::parse_scene("scene_edit: refused\n", "x.scene.toml", &why) && !why.empty(),
                "anything but the JSON is refused, saying why");
    ok &= check(!loupe::editor::parse_scene("{\"objects\": [{\"name\": \"lid\"}]}", "x.scene.toml", &why),
                "an object without its fields is refused");
    const std::string listing = "3 bakes the scene asks for are missing:\n"
                                "packs/capybara/rest.bake\tskin\tab12\tcapybara.scene.toml\n"
                                "packs/capybara/light.bake\tlight\tcd34\tcapybara.scene.toml\n";
    ok &= check(loupe::editor::rebake_rows(listing)
                        == std::vector<std::string>{"packs/capybara/rest.bake", "packs/capybara/light.bake"}
                    && loupe::editor::rebake_rows("nothing is missing\n").empty(),
                "the bake list's rows are its tab-separated lines' first columns; other lines are notes");
    return ok;
}

bool
outliner_tree_is_built_once() {
    loupe::editor::SceneDoc doc;
    doc.objects = {object("box", "", ""), object("lid", "box", ""), object("sun", "", "light"),
                   object("knob", "lid", ""), object("stray", "gone", "")};
    loupe::editor::Work project;
    const loupe::window::Editor editor = loupe::window::editor_over(project, std::move(doc));
    return check(editor.tree.roots == std::vector<size_t>{0, 2, 4} && editor.tree.children[0] == std::vector<size_t>{1}
                     && editor.tree.children[1] == std::vector<size_t>{3} && editor.tree.children[2].empty()
                     && editor.sent.size() == 5,
                 "the outliner's roots and children, an object whose parent is not in the file a root");
}

// sync() tells the engine only what moved, and tries a failed place again.
bool
sync_retries_a_failed_place() {
    loupe::editor::Work project;
    loupe::window::Editor editor = loupe::window::editor_over(project, two_objects().scene);
    std::vector<std::string> placed;
    bool fail = false;
    const loupe::window::PlaceFn place_fn = [&](const std::string& name, const transformf_t&, const auto&) {
        placed.push_back(name);
        return !fail;
    };
    bool ok = check(loupe::window::sync(editor, place_fn) && placed.empty(), "nothing moved: nothing placed");
    editor.work.push(place("capybara", at(0), at(1)));
    fail = true;
    ok &= check(!loupe::window::sync(editor, place_fn) && placed == std::vector<std::string>{"capybara"},
                "a failed place says so");
    fail = false;
    placed.clear();
    ok &= check(loupe::window::sync(editor, place_fn) && placed == std::vector<std::string>{"capybara"},
                "the next sync places it again");
    placed.clear();
    ok &= check(loupe::window::sync(editor, place_fn) && placed.empty(), "once placed, it is not placed again");
    editor.work.undo();
    ok &= check(loupe::window::sync(editor, place_fn) && placed == std::vector<std::string>{"capybara"},
                "an undo places the object once");
    return ok;
}

// The engine is told where the file's placement stands once the pack mirrors it.
bool
sync_places_as_the_pack_does() {
    loupe::editor::Work project;
    loupe::window::Editor editor = loupe::window::editor_over(project, two_objects().scene);
    const Placement moved = {
        .position = {1.0F, 2.0F, 3.0F}, .rotation_deg = {10.0F, 20.0F, 30.0F}, .scale = {2.0F, 1.0F, 0.5F}};
    transformf_t told = transformf_identity();
    editor.work.push(place("capybara", at(0), moved));
    (void)loupe::window::sync(editor, [&told](const std::string&, const transformf_t& local, const auto&) {
        told = local;
        return true;
    });
    // 10, 20 and 30 degrees as the file writes them, in radians.
    const quatf_t turn = quatf_from_euler({0.17453293F, 0.34906585F, 0.52359878F});
    const mat4f_t filed = mat4f_from_trs({1.0F, 2.0F, 3.0F}, turn, {2.0F, 1.0F, 0.5F});
    return check(same_matrix(transformf_compute_matrix(&told), loupe::engine_frame(filed)),
                 "a moved object goes where the pack puts what the file says");
}

// An edit that leaves a scene the pack refuses is not taken, and neither the object nor its child moves.
bool
what_the_pack_refuses_is_not_taken() {
    loupe::editor::Work project;
    loupe::editor::SceneDoc doc = two_objects().scene;
    loupe::editor::Object& parent = doc.objects.at(0);
    loupe::editor::Object& child = doc.objects.at(1);
    parent = loupe::editor::Object();
    parent.path = "parent";
    parent.components = {"mesh_renderer"};
    child = loupe::editor::Object();
    child.path = "parent/child";
    child.parent = "parent";
    child.local.rotation_deg = {0.0F, 30.0F, 0.0F};
    loupe::window::Editor editor = loupe::window::editor_over(project, std::move(doc));
    int placed = 0;
    const loupe::window::PlaceFn count = [&placed](const std::string&, const transformf_t&, const auto&) {
        placed++;
        return true;
    };
    const auto scaled = [&](std::array<float, 3> scale) {
        const loupe::editor::Object& object = *project.docs.scene.find("parent");
        Placement now = object.local;
        now.scale = scale;
        loupe::window::drag_to(editor, object, now);
        return loupe::window::sync(editor, count) && editor.drag.has_value();
    };
    bool taken = scaled({2.0F, 1.0F, 1.0F});
    bool ok = check(!taken && placed == 0 && editor.refused.why == "Scale all axes the same: this mesh has children.",
                    "an uneven scale on a parent that draws: " + editor.refused.why);
    taken = scaled({0.0F, 0.0F, 0.0F});
    ok &= check(!taken && placed == 0 && editor.refused.why == "Scale must be above 0.",
                "a scale of none: " + editor.refused.why);
    project.docs.scene.find("parent")->components.clear();
    taken = scaled({2.0F, 1.0F, 1.0F});
    ok &=
        check(!taken && placed == 0 && editor.refused.why == "Scale all axes the same: a turned child would be skewed.",
              "an uneven scale over a turned child: " + editor.refused.why);
    ok &= check(scaled({2.0F, 2.0F, 2.0F}) && placed == 1 && editor.refused.why.empty(), "an even one is taken");
    return ok;
}

// A track drives its role's object, by the field alone or with the transform's tag before it.
bool
a_track_drives_its_field() {
    loupe::editor::Docs docs;
    auto& camera = docs.scene.objects.emplace_back();
    camera.path = "eye";
    camera.path_source = loupe::editor::PathSource{.keys = "route.keys.toml"};
    loupe::editor::Timeline& route = docs.timelines["route"];
    route.keys_toml = camera.path_source->keys;
    route.bind = {{"rider", "eye"}};
    const auto track = [](const char* field) {
        loupe::editor::Track out;
        out.track = "rider";
        out.field = field;
        out.keys.resize(1);
        return out;
    };
    route.tracks = {track("position"), track("TRNS.scale"), track("HNGE.rotation")};
    const loupe::editor::Driver rotation = loupe::editor::driver_of(docs, "eye", "rotation");
    return check(loupe::editor::driver_of(docs, "eye", "position").director == "route"
                     && loupe::editor::driver_of(docs, "eye", "scale").director == "route" && rotation.track == nullptr
                     && !rotation.camera_path && loupe::editor::driver_of(docs, "other", "position").track == nullptr,
                 "a track drives its object's field and no other");
}

// Key here keys what was typed for the track's field, in one undo step that leaves the scene file as it is; with
// nothing typed, the value the timeline has there.
bool
key_here_keys_what_was_typed() {
    loupe::editor::Work project;
    loupe::window::Editor editor = loupe::window::editor_over(project, two_objects().scene);
    editor.selected = project.docs.scene.objects.at(0).path;
    loupe::editor::Track track;
    track.track = "rider";
    track.field = "position";
    track.width = 3;
    track.keys = {{.t = 0.0F, .v = {0.0F, 0.0F, 0.0F}, .in = {}, .out = {}, .id = 1},
                  {.t = 1.0F, .v = {4.0F, 8.0F, 0.0F}, .in = {}, .out = {}, .id = 2}};
    loupe::editor::Timeline& route = project.docs.timelines["route"];
    route.director = "route";
    route.bind = {{"rider", editor.selected}};
    route.tracks = route.saved = {track};
    editor.timeline.director = "route";
    editor.timeline.track = track.name();
    editor.timeline.time_s = 0.5F;
    const auto keyed = [&] {
        std::string why;
        const bool done = loupe::window::key_here(editor, &why);
        const std::vector<loupe::editor::TrackKey>& keys = route.tracks.at(0).keys;
        return done && keys.size() == 3 ? keys[1].v : loupe::editor::Value{-1.0F, -1.0F, -1.0F, -1.0F};
    };
    const loupe::editor::Value typed{1.0F, 2.0F, 3.0F, 0.0F}, on_curve{2.0F, 4.0F, 0.0F, 0.0F};
    bool ok = check(keyed() == on_curve && project.undo(), "nothing typed: the timeline's own value is keyed");
    loupe::window::DrivenField field;
    field.typed = {1.0F, 2.0F, 3.0F};
    editor.driven = {.object = editor.selected, .fields = {{"position", field}}};
    ok &= check(keyed() == typed && !editor.driven.fields.at("position").typed, "what was typed is keyed, once");
    ok &= check(!project.docs.scene.unsaved(), "the scene file keeps its place");
    return check(project.undo() && route.tracks.at(0).keys.size() == 2 && !project.edits.can_undo(), "in one undo step")
           && ok;
}

} // namespace

// A scene's close drops its own edits, done and undone, and keeps the changes to files.
bool
closing_a_scene_keeps_the_projects_edits() {
    const loupe::Scratch folder("loupe-editor-test-");
    const loupe::test::EditedFile file{folder.path() / "b.scene.toml"};
    loupe::test::write_file(file.path, "older");
    loupe::editor::Docs docs = two_objects();
    loupe::editor::EditStack edits;
    edits.push(place("capybara", at(0), at(1)), docs);
    edits.push(file.change("older", "newer"), docs);
    edits.push(place("capybara", at(1), at(2)), docs);
    edits.push(file.change("newer", "newest"), docs);
    (void)edits.undo(docs);
    edits.drop_scene();
    bool ok = check(edits.can_redo() && !edits.redo_on_scene(), "a file's redo outlives the scene");
    ok &= check(file.holds("newer") && edits.redo(docs) && file.holds("newest") && !edits.can_redo(),
                "the undone change to the file is still the one to redo");
    ok &= check(edits.undo(docs) && edits.undo(docs) && file.holds("older") && !edits.can_undo(),
                "the scene's places are gone: two undos reach the file's first text");
    ok &= check(!edits.saved("a.scene.toml", "one", "two"), "a save no step can hold says so");
    edits.push(place("capybara", at(0), at(1)), docs);
    ok &= check(edits.undo(docs) && edits.redo_on_scene(), "a place's redo does not");
    return ok;
}

// The Project panel's menus wait for the open scene: it is not deleted, and
// while it has changes not saved it is not renamed. New Scene can ask first.
bool
the_open_scene_holds_the_menus() {
    using loupe::window::FileTask;
    const loupe::window::OpenScene saved = {
        .file = "/p/levels/first.scene.toml", .busy = "", .edited = {"/p/moves/walk.keys.toml"}, .project = {}};
    const loupe::window::OpenScene moved = {
        .file = saved.file, .busy = "changes not saved", .edited = {}, .project = {}};
    const loupe::window::OpenScene rooted = {
        .file = {}, .busy = "", .edited = {}, .project = {"/p", "/p/more/models", "/p/config/loupe.project.toml", ""}};
    const auto held = [](FileTask task, const char* target, const loupe::window::OpenScene& open) {
        return !loupe::window::held_by_open(task, target, open).empty();
    };
    bool ok = check(!held(FileTask::NewScene, "/p", moved) && !held(FileTask::NewScene, "/p", saved),
                    "New Scene is available with changes to save");
    ok &= check(!held(FileTask::Rename, "/p/levels", saved)
                    && !held(FileTask::Rename, "/p/levels/first.scene.toml", saved),
                "the open scene and its folder are renamed");
    ok &= check(held(FileTask::Rename, "/p/levels", moved) && !held(FileTask::Rename, "/p/level", moved),
                "but not over changes not saved, which hold no other folder");
    ok &=
        check(held(FileTask::Delete, "/p/levels", saved) && held(FileTask::Delete, "/p/levels/first.scene.toml", saved),
              "neither is deleted");
    ok &= check(!held(FileTask::Delete, "/p/level", saved) && !held(FileTask::Delete, "/p/levels", {}),
                "a folder beside it is, as is any with none open");
    ok &= check(held(FileTask::Rename, "/p/moves/walk.keys.toml", saved) && held(FileTask::Delete, "/p/moves", saved)
                    && !held(FileTask::Rename, "/p", saved),
                "the keys it edits stay where it finds them, but for a folder they are both in");
    ok &= check(held(FileTask::Rename, "/p/config", rooted) && held(FileTask::Delete, "/p/more", rooted)
                    && !held(FileTask::Delete, "/p/levels", rooted) && !held(FileTask::NewScene, "/p/config", rooted),
                "a folder the project's file or another root is in stays");
#if defined(_WIN32)
    ok &=
        check(held(FileTask::Delete, "/P/Levels/FIRST.scene.toml", saved) && held(FileTask::Rename, "/p/LEVELS", moved),
              "nor does the case it was typed in let go of it");
#endif
    return ok;
}

// A step that opens its scene again waits for changes it would drop without a word.
bool
a_step_drops_no_unsaved_change() {
    using loupe::window::step_refused;
    const std::filesystem::path scene = "/p/a.scene.toml";
    loupe::editor::Docs docs = two_objects();
    loupe::editor::EditStack edits;
    bool ok = check(step_refused(docs, scene, scene).empty(), "nothing unsaved: it is taken");
    edits.push(place("capybara", at(0), at(1)), docs);
    ok &= check(docs.scene.unsaved() && step_refused(docs, scene, scene).empty(),
                "the scene's own moves are the step's to take back");
    ok &= check(!step_refused(docs, "/p/b.scene.toml", scene).empty(), "but not another scene's");
    ok &= check(step_refused(docs, {}, scene).empty(), "a step that writes no file opens none again");
    (void)edits.undo(docs);
    loupe::editor::CameraPath& path = docs.paths["camera"];
    path.keys.emplace_back();
    ok &= check(path.unsaved() && !step_refused(docs, scene, scene).empty(), "a camera's path not saved holds it");
    return ok;
}

// Moves saved over no step of the scene's file are one step once kept, which outlives the scene.
bool
kept_saves_outlive_the_scene() {
    const loupe::Scratch folder("loupe-editor-test-");
    const std::filesystem::path scene = folder.path() / "a.scene.toml";
    loupe::test::write_file(scene, "moved twice");
    loupe::editor::Work project;
    loupe::editor::SceneDoc doc = two_objects().scene;
    doc.toml = scene;
    loupe::window::Editor editor = loupe::window::editor_over(project, std::move(doc));
    loupe::window::keep_saves(editor);
    bool ok = check(!project.edits.can_undo(), "nothing saved: no step");
    project.push(place("capybara", at(0), at(1)));
    editor.saved_from = "as opened";
    loupe::window::keep_saves(editor);
    project.edits.drop_scene();
    ok &= check(!editor.saved_from && project.edits.undo_file() == scene && project.undo()
                    && loupe::test::read_file(scene) == "as opened" && !project.edits.can_undo(),
                "what was saved is undone, all at once");
    ok &= check(project.redo() && loupe::test::read_file(scene) == "moved twice", "and done again");
    return ok;
}

int
main() {
    bool ok = undo_is_one_stack();
    ok &= kept_saves_outlive_the_scene();
    ok &= a_step_drops_no_unsaved_change();
    ok &= the_open_scene_holds_the_menus();
    ok &= closing_a_scene_keeps_the_projects_edits();
    ok &= what_autana_locks_stays();
    ok &= placement_round_trips();
    ok &= a_turn_goes_on();
    ok &= matrices();
    ok &= save_writes_only_what_moved();
    ok &= reads_parse_the_tools_output();
    ok &= outliner_tree_is_built_once();
    ok &= sync_retries_a_failed_place();
    ok &= sync_places_as_the_pack_does();
    ok &= what_the_pack_refuses_is_not_taken();
    ok &= a_track_drives_its_field();
    ok &= key_here_keys_what_was_typed();
    return ok ? 0 : 1;
}
