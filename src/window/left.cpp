#include "window/left.hpp"

#include <chrono>

#include "paths.hpp"
#include "source/view_settings.hpp"

namespace loupe::window {

namespace {

namespace fs = std::filesystem;

int64_t
now_s() {
    return std::chrono::duration_cast<std::chrono::seconds>(std::chrono::system_clock::now().time_since_epoch())
        .count();
}

} // namespace

ProjectLeft
project_left(const Store& store, const fs::path& file) {
    ProjectLeft left = store.read<ProjectLeft>(Store::place("projects", file)).value_or(ProjectLeft{});
    left.opened = now_s();
    return left;
}

SceneLeft
scene_left(const Store& store, const fs::path& config, // NOLINT(bugprone-easily-swappable-parameters): folder, file
           const fs::path& scene) {
    std::optional<SceneLeft> left = store.read<SceneLeft>(Store::place("scenes", scene));
    if (!left) {
        left.emplace();
        if (store.keeps()) {
            const source::SceneSwitches older = source::older_switches(config, scene);
            left->textured = older.textured;
            left->marks = older.marks;
            left->origin = older.origin;
        }
    }
    left->opened = now_s();
    return *left;
}

void
keep(Store& store, const fs::path& file, const ProjectLeft& left) {
    store.keep(Store::place("projects", file), left);
}

void
keep(Store& store, const fs::path& scene, const SceneLeft& left) {
    store.keep(Store::place("scenes", scene), left);
}

Flown
flown_of(const ViewFlight& flight) {
    const vec3f_t eye = flight.fly.pose.position;
    const quatf_t turn = flight.fly.pose.rotation;
    return {.eye = {eye.x, eye.y, eye.z}, .turn = {turn.x, turn.y, turn.z, turn.w}, .distance = flight.distance};
}

void
fly_back(ViewFlight& flight, const Flown& flown) {
    transformf_t pose = transformf_identity();
    pose.position = {.x = flown.eye[0], .y = flown.eye[1], .z = flown.eye[2]};
    pose.rotation = {.x = flown.turn[0], .y = flown.turn[1], .z = flown.turn[2], .w = flown.turn[3]};
    flight.fly.pose = pose;
    flight.distance = flown.distance;
    flight.changed = true;
}

} // namespace loupe::window