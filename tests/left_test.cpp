// How a project and a scene were left (window/left.hpp): all of it is there in
// the next run, what an older Loupe did not write has its default, and the
// switches it kept in sources.json are taken over.
#include <filesystem>
#include <string>

#include "checks.hpp"
#include "paths.hpp"
#include "window/left.hpp"

namespace fs = std::filesystem;

namespace {

using namespace loupe::window;

loupe::test::Tally check{.test = "left"};

void
between_runs(const fs::path& out) {
    const fs::path file = out / "state.json";
    const fs::path scene = out / "a.scene.toml";
    const fs::path project = out / "loupe.project.toml";
    {
        Store store(file);
        SceneLeft left = scene_left(store, out, scene);
        check(left.textured && left.marks && !left.origin && !left.flown && left.camera.empty(),
              "the defaults at first");
        left.camera = "tour";
        left.flown = Flown{.eye = {0.1F, -2.5F, 3e-7F}, .turn = {0, 0.6F, 0, 0.8F}, .distance = 4};
        left.view = "Overdraw";
        left.textured = false;
        left.object = "lion";
        keep(store, scene, left);
        ProjectLeft opened = project_left(store, project);
        opened.scene = loupe::utf8(scene);
        opened.turned = {"b", "c"};
        keep(store, project, opened);
    }
    const Store next(file);
    const SceneLeft left = scene_left(next, out, scene);
    check(left.camera == "tour" && left.view == "Overdraw" && left.object == "lion" && !left.textured && left.marks,
          "a scene is as it was left");
    check(left.flown && left.flown->eye[0] == 0.1F && left.flown->eye[2] == 3e-7F && left.flown->turn[3] == 0.8F
              && left.flown->distance == 4 && !left.scene_tab,
          "its flown view to the last digit, and none for a tab not shown");
    check(left.opened > 0, "and when it was opened");
    const ProjectLeft opened = project_left(next, project);
    check(opened.scene == loupe::utf8(scene) && opened.turned.size() == 2, "so is a project");
}

// What a Loupe of fewer fields wrote, and one of more.
void
other_fields(const fs::path& out) {
    Store store(out / "fields" / "state.json");
    const fs::path scene = out / "b.scene.toml";
    store.keep(Store::place("scenes", scene), {{"camera", "tour"}, {"from_later", 3}});
    const SceneLeft left = scene_left(store, out, scene);
    check(left.camera == "tour" && left.textured && left.marks && !left.flown, "a field not there has its default");
}

void
older_switches(const fs::path& out) {
    const fs::path config = out / "older";
    const fs::path scene = out / "c.scene.toml";
    nlohmann::json older;
    older[loupe::utf8(fs::absolute(scene).lexically_normal())] = {
        {"up", "+Y"}, {"textured", false}, {"marks", false}, {"origin", true}};
    loupe::test::put(config / "sources.json", older.dump());
    Store store(config / "state.json");
    SceneLeft left = scene_left(store, config, scene);
    check(!left.textured && !left.marks && left.origin, "the switches of sources.json are taken over");
    left.marks = true;
    keep(store, scene, left);
    check(scene_left(store, config, scene).marks, "and are the store's from then on");
    check(scene_left(Store(), config, scene).marks, "a scripted window does not read them");
}

} // namespace

int
main(int argc, char** argv) {
    const std::optional<fs::path> out = loupe::test::out_dir(argc, argv, "left_test");
    if (!out) {
        return 2;
    }
    between_runs(*out);
    other_fields(*out);
    older_switches(*out);
    return check.passed ? 0 : 1;
}
