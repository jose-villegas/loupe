// How a project and a scene were left, as the store keeps them for the next
// time they open. To remember one more thing, add a field with its default and
// its name to the list below the struct. The open project's are at hand in
// ProjectView::left and the open scene's in Shown::left: set it there as it
// changes, or in left_of() (run_window.cpp), and use it as they open.
#pragma once

#include <array>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <set>
#include <string>

#include <nlohmann/json.hpp>

#include "window/store.hpp"
#include "window/view_flight.hpp"

// A field that may have no value is null without one.
template <typename T> struct nlohmann::adl_serializer<std::optional<T>> {
    static void
    to_json(json& to, const std::optional<T>& value) {
        to = value ? json(*value) : json();
    }

    static void
    from_json(const json& from, std::optional<T>& value) {
        value = from.is_null() ? std::nullopt : std::optional(from.get<T>());
    }
};

namespace loupe::window {

// A view flown by hand: its eye, its turn as x, y, z, w, and how far before it lies what it orbits.
struct Flown {
    std::array<float, 3> eye{};
    std::array<float, 4> turn{};
    float distance = 0;
};

struct ProjectLeft {
    int64_t opened = 0;           // when it last was, in seconds (Store::KEPT_EACH)
    std::string scene;            // the one last open in it
    std::set<std::string> turned; // the folders that do not stand as they start: a root folded, another open
};

struct SceneLeft {
    int64_t opened = 0;
    std::string camera;             // the one chosen; empty for the scene's own
    std::optional<Flown> flown;     // none while the camera was followed
    std::optional<Flown> scene_tab; // none before it was shown
    std::string view;               // the debug view's name
    bool textured = true, marks = true, origin = false;
    std::string object; // the one selected
};

NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE(Flown, eye, turn, distance)
NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(ProjectLeft, opened, scene, turned)
NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SceneLeft, opened, camera, flown, scene_tab, view, textured, marks,
                                                origin, object)

// `file`'s as it was left, opened now; the defaults when nothing is remembered.
ProjectLeft project_left(const Store& store, const std::filesystem::path& file);
// The same of a scene, whose switches an older Loupe kept in `config`'s sources.json.
SceneLeft scene_left(const Store& store, const std::filesystem::path& config, const std::filesystem::path& scene);
void keep(Store& store, const std::filesystem::path& file, const ProjectLeft& left);
void keep(Store& store, const std::filesystem::path& scene, const SceneLeft& left);

Flown flown_of(const ViewFlight& flight);
// Puts `flight`, started over its scene, back where it was flown.
void fly_back(ViewFlight& flight, const Flown& flown);

} // namespace loupe::window