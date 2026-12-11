// A recipe reads as its steps, each map one loupe.* key and an optional name
// and check, with the line it starts on; a recipe that is not a list of such
// maps, or whose check cannot be checked, is refused at its line, so a
// misspelt step never passes unrun. A check compares what the window shows,
// the camera's move over a hold or drag among it, and a recipe's ${NAME}s
// take the values given.
#include <cmath>
#include <cstdio>
#include <filesystem>
#include <map>
#include <optional>
#include <string>
#include <vector>

#include "checks.hpp"
#include "storyboard/check.hpp"
#include "storyboard/recipe.hpp"

namespace {

constexpr const char TEST[] = "recipe_test";
constexpr loupe::test::Checks check{TEST};

using loupe::storyboard::checks_hold;
using loupe::storyboard::Item;
using loupe::storyboard::load_recipe;
using loupe::storyboard::parse_recipe;
using loupe::storyboard::StepMotion;
using loupe::storyboard::substituted;

bool
reads_steps() {
    std::string why;
    const std::optional<std::vector<Item>> items = parse_recipe("# a comment\n"
                                                                "- name: The scene\n"
                                                                "  loupe.open: scene.toml --dt 100\n"
                                                                "- loupe.hold: {key: S, ticks: 60}\n",
                                                                "r.yaml", &why);
    bool ok = check(items && items->size() == 2, "two steps read");
    if (!items || items->size() != 2) {
        return false;
    }
    const Item& open = (*items)[0];
    ok &= check(open.line == 2 && open.key == "loupe.open" && open.label() == "The scene",
                "a named step: its line, its key, its name");
    ok &= check(open.raw["loupe.open"] == "scene.toml --dt 100", "a step's value as written");
    const Item& hold = (*items)[1];
    ok &= check(hold.line == 4 && hold.label() == "loupe.hold" && hold.raw["loupe.hold"]["ticks"] == "60",
                "an unnamed step is labelled by its key, its map's scalars as strings");
    return ok;
}

// A step's check is read with it, as written.
bool
reads_a_check() {
    std::string why;
    const std::optional<std::vector<Item>> items =
        parse_recipe("- loupe.wait: 4\n  check: [{loupe.frames: ~, gt: 30}]\n", "r.yaml", &why);
    return check(items && items->size() == 1 && (*items)[0].key == "loupe.wait"
                     && (*items)[0].raw["check"][0]["gt"] == "30",
                 "a step's check is read beside its key");
}

// What a live view shows, as the window reports it.
loupe::Observed
seen() {
    loupe::Observed live;
    live.screen = "live";
    live.boards = {"90:70:69:FE:A3:08", "44:BD"};
    live.phase = "Shown";
    live.frames = 120;
    live.frame_age_s = 0.25;
    live.saving = "off";
    live.recording = "C:/r/907069FEA308-1.framerec";
    return live;
}

const loupe::Observed SEEN = seen();

// `checks`, as YAML gives them (every value a string), over SEEN.
bool
holds(const nlohmann::json& checks) {
    std::string why;
    return checks_hold(SEEN, checks, &why);
}

bool
compares() {
    bool ok = check(holds(R"([{"loupe.frames": null, "gt": "30"}, {"loupe.frame_age_s": null, "lt": "1"}])"_json),
                    "numbers compare as numbers");
    ok &= check(!holds(R"([{"loupe.frames": null, "gt": "200"}])"_json), "a number that is not so fails");
    ok &= check(holds(R"([{"loupe.phase": null, "eq": "Shown"}, {"loupe.refusal": null, "eq": ""}])"_json),
                "text compares by eq, the empty text too");
    ok &= check(holds(R"([{"loupe.boards": null, "match": "90:70:69:FE:A3:08"}])"_json),
                "a list matches as its items joined");
    ok &= check(holds(R"([{"loupe.recording": null, "match": "\\.framerec$"}])"_json), "match finds a pattern");
    ok &= check(!holds(R"([{"loupe.phase": null, "gt": "1"}])"_json), "text is no number to order");
    ok &= check(!holds(R"([{"loupe.shown_s": null, "lt": "1000"}])"_json), "a time not known yet fails every check");
    loupe::Observed timed = SEEN;
    timed.shown_s = 2.5;
    std::string timed_why;
    ok &= check(checks_hold(timed, R"([{"loupe.shown_s": null, "lt": "3"}])"_json, &timed_why),
                "a time known compares as a number");
    std::string why;
    ok &= check(!checks_hold(SEEN, R"([{"loupe.speed": null, "gt": "1"}])"_json, &why)
                    && (why.find("loupe.speed") != std::string::npos),
                "a field nothing observes fails, naming it");
    ok &=
        check(!checks_hold(
                  SEEN, R"([{"loupe.phase": null, "eq": "Shown"}, {"loupe.saving": null, "eq": "saving"}])"_json, &why)
                  && (why.find("\"off\"") != std::string::npos),
              "the check that fails says what was seen");
    return ok;
}

// A camera that moved 5 along x in a scene 100 across, over a 2 s hold, and
// turned a quarter of a radian to its right over a 50 px drag.
bool
reads_the_camera_move() {
    loupe::Observed scene = SEEN;
    scene.scene_diagonal = 100.0;
    const StepMotion held = {.eye = vec3f_t{0.0F, 0.0F, 0.0F},
                             .forward = vec3f_t{0.0F, 0.0F, 1.0F},
                             .end_eye = vec3f_t{5.0F, 0.0F, 0.0F},
                             .end_forward = vec3f_t{std::sin(0.25F), 0.0F, std::cos(0.25F)},
                             .held_s = 2.0};
    StepMotion dragged = held;
    dragged.held_s = 0.0;
    dragged.dragged_px = 50.0;
    StepMotion unended = held;
    unended.end_eye.reset();
    std::string why;
    bool ok = check(checks_hold(scene, R"([{"loupe.moved_diag": null, "near": ["0.05", "0.0001"]}])"_json, &why, held),
                    "moved_diag is the distance over the scene's diagonal");
    ok &= check(checks_hold(scene, R"([{"loupe.crossing_s": null, "near": ["40", "0.0001"]}])"_json, &why, held),
                "crossing_s is the hold's seconds over moved_diag");
    ok &= check(!checks_hold(scene, R"([{"loupe.crossing_s": null, "near": ["20", "0.01"]}])"_json, &why, held)
                    && why.find("not near") != std::string::npos,
                "a pace twice the spec's is not near it");
    ok &= check(
        checks_hold(scene, R"([{"loupe.turn_rad_per_px": null, "near": ["0.005", "0.0001"]}])"_json, &why, dragged),
        "turn_rad_per_px is the turn over the drag's pixels");
    ok &= check(!checks_hold(scene, R"([{"loupe.crossing_s": null, "gt": "0"}])"_json, &why, dragged),
                "a drag holds no key: crossing_s is not known");
    ok &= check(!checks_hold(scene, R"([{"loupe.moved_diag": null, "ge": "0"}])"_json, &why, unended),
                "a measure with no end is not known");
    return ok;
}

bool
substitutes() {
    const std::map<std::string, std::string> names = {{"BOARD", "90:70"}};
    std::string why;
    const std::optional<nlohmann::json> step =
        substituted(R"({"loupe.click": "//loupe/${BOARD}/View"})"_json, names, &why);
    bool ok = check(step && (*step)["loupe.click"] == "//loupe/90:70/View", "a ${NAME} takes its value");
    ok &= check(!substituted(R"(["${PORT}"])"_json, names, &why) && (why.find("PORT") != std::string::npos),
                "a ${NAME} not given fails, naming it");
    const std::string named = "- loupe.wait: 4\n  check: [{loupe.busy: ~, match: \"${BOARD} held by [^ ]\"}]\n";
    ok &= check(parse_recipe(named, "r.yaml", &why).has_value(),
                "a pattern with a ${NAME} waits for its value to compile");
    return ok;
}

// A recipe's text, the refusal it should start with, and what the check says.
struct Refusal {
    std::string text, starts, what;
};

bool
refuses(const Refusal& refusal) {
    std::string why;
    const bool refused = !parse_recipe(refusal.text, "r.yaml", &why) && why.starts_with(refusal.starts);
    if (!refused) {
        std::fprintf(stderr, "%s: got \"%s\"\n", TEST, why.c_str());
    }
    return check(refused, refusal.what);
}

} // namespace

// A recipe including another, relative to itself, gets its steps in the
// include's place, each naming the file it is in; an include of itself is refused.
bool
includes(const std::filesystem::path& folder) {
    std::filesystem::create_directories(folder / "parts");
    loupe::test::write_file(folder / "parts" / "open.yaml", "- loupe.wait: 1\n- loupe.wait: 2\n");
    loupe::test::write_file(folder / "main.yaml",
                            "- loupe.key: Escape\n- loupe.include: parts/open.yaml\n- loupe.wait: 3\n");
    loupe::test::write_file(folder / "loop.yaml", "- loupe.include: loop.yaml\n");
    std::string why;
    const std::optional<loupe::storyboard::Recipe> recipe = load_recipe(folder / "main.yaml", &why);
    bool ok = check(recipe && recipe->steps.size() == 4 && recipe->steps[1].raw["loupe.wait"] == "1"
                        && recipe->steps[1].file == folder / "parts" / "open.yaml" && recipe->steps[1].line == 1
                        && recipe->steps[3].file == folder / "main.yaml",
                    "an include's steps take its place, each naming its own file and line");
    ok &= check(!load_recipe(folder / "loop.yaml", &why) && why.find("loupe.include") != std::string::npos,
                "an include that loops is refused, naming the step");
    return ok;
}

int
main() {
    const std::string not_a_step = "r.yaml:2: a step is one loupe.* key";
    const std::vector<Refusal> refusals = {
        {"loupe.wait: 4\n", "r.yaml: a recipe is a list of steps", "a map, not a list, refused"},
        {"- loupe.wait: 4\n- just words\n", "r.yaml:2: a step is a map", "a step that is no map refused"},
        {"- loupe.wait: 4\n- loup.click: //Outliner/tour\n", not_a_step, "a misspelt key refused at its line"},
        {"- loupe.wait: 4\n- command: sand pour\n", not_a_step, "a key not Loupe's refused"},
        {"- loupe.wait: 4\n- name: only a name\n", not_a_step, "a step with no key refused"},
        {"- loupe.wait: 4\n- loupe.click: a\n  loupe.wait: 4\n", not_a_step, "two keys in one step refused"},
        {"- loupe.click: [a\n", "r.yaml:", "YAML that does not parse refused at a line"},
        {"- loupe.wait: 4\n  check: {loupe.frames: ~, gt: 3}\n", "r.yaml:1: a check is a list",
         "a check not a list refused"},
        {"- loupe.wait: 4\n  check: [{loupe.frames: ~, about: 3}]\n", "r.yaml:1: a check is one loupe.FIELD",
         "a check with no comparison refused"},
        {"- loupe.wait: 4\n  check: [{frames: ~, gt: 3}]\n", "r.yaml:1: a check is one loupe.FIELD",
         "a field not Loupe's refused"},
        {"- loupe.wait: 4\n  check: [{loupe.phase: ~, match: \"[\"}]\n", "r.yaml:1: match [",
         "a pattern that does not compile refused"},
        {"- loupe.wait: 4\n  check: [{loupe.fps: ~, near: 3}]\n", "r.yaml:1: near: [WANTED, TOLERANCE]",
         "a near with no tolerance refused"},
    };
    bool ok = reads_steps();
    ok &= reads_a_check();
    ok &= compares();
    ok &= reads_the_camera_move();
    ok &= substitutes();
    ok &= includes(std::filesystem::temp_directory_path() / "loupe_recipe_test");
    for (const Refusal& refusal : refusals) {
        ok &= refuses(refusal);
    }
    return ok ? 0 : 1;
}
