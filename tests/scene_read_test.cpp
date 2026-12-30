// What the editor opens a scene with, read through autana's scene_edit.py in
// one run: Sponza's camera paths, as each one's own read gives them; a scene
// with a keys file of each form; and the same with one broken, which opens
// without it, saying why. Run as `scene_read_test SPONZA.scene.toml`.
#include <algorithm>
#include <cstdio>
#include <filesystem>
#include <format>
#include <optional>
#include <span>
#include <stop_token>
#include <string>
#include <utility>

#include "checks.hpp"
#include "editor/scene_tool.hpp"
#include "scratch.hpp"
#include "tools.hpp"

namespace {

constexpr const char TEST[] = "scene_read_test";

constexpr loupe::test::Checks check{TEST};

using loupe::editor::SceneRead;

SceneRead
read_all(const std::filesystem::path& scene, const std::filesystem::path& folder, const std::stop_token& stop = {}) {
    return loupe::editor::read_all({.toml = scene, .tools = loupe::tool_checkout(), .folder = folder}, stop);
}

// The same keys, whose ids each read draws anew.
bool
same_keys(const loupe::editor::CameraPath& a, const loupe::editor::CameraPath& b) {
    return a.keys_toml == b.keys_toml
           && std::ranges::equal(a.keys, b.keys,
                                 [](const loupe::editor::CameraKey& one, const loupe::editor::CameraKey& other) {
                                     return one.t == other.t && one.eye == other.eye && one.look_at == other.look_at;
                                 });
}

bool
reads_paths(const char* sponza, const std::filesystem::path& logs) {
    const SceneRead read = read_all(sponza, logs);
    bool ok = check(read.scene && read.scene->find("tour") != nullptr && read.why.empty(),
                    "sponza's objects read: " + read.why);
    ok &= check(read.paths.contains("tour") && read.paths.contains("lion") && read.unread.empty()
                    && read.timelines.empty(),
                "its cameras' paths read, and it has no timeline: " + read.unread);
    for (const auto& [camera, path] : read.paths) {
        std::string why;
        const std::optional<loupe::editor::CameraPath> alone = loupe::editor::read_path(path.keys_toml, logs, &why);
        ok &= check(!path.keys.empty() && alone && same_keys(path, *alone),
                    std::format("{}'s path is what its own read gives {}", camera, why));
    }
    return ok;
}

// A scene with a camera on a camera-form keys file and a prop on a track-form one.
constexpr const char SCENE[] = R"([[objects]]
name = "camera"
[objects.camera]
half_fov_short_tan = 0.5
near_z = 0.05
background = 0x9CC0E6
[objects.director]
timeline = "fly"
bind = { camera = "camera" }

[[objects]]
name = "prop"
[objects.mesh_renderer]
mesh = "prop.import.toml"
[objects.director]
timeline = "slide"
bind = { prop = "prop" }
)";
constexpr const char FLY[] = R"(node = "camera"
animation = "fly"
[[keys]]
t = 0
eye = [0, 1, 10]
look_at = [0, 0, 0]
[[keys]]
t = 1
eye = [2, 1, 10]
look_at = [0, 0, 0]
)";
constexpr const char SLIDE[] = R"(animation = "slide"
duration = 2
[[tracks]]
track = "prop"
field = "position"
interp = "linear"
keys = [{ t = 0, v = [0, 0, 0] }, { t = 2, v = [1, 0, 0] }]
)";

constexpr const char PROP[] = R"([source]
path = "prop.obj"
credit = "none"
[output]
name = "prop"
position_scale = 1024
)";

// The scene of both forms in `folder`; its .scene.toml.
std::filesystem::path
make_scene(const std::filesystem::path& folder) {
    loupe::test::write_file(folder / "both.scene.toml", SCENE);
    for (const auto& [name, keys] : {std::pair{"fly", FLY}, std::pair{"slide", SLIDE}}) {
        loupe::test::write_file(folder / std::format("{}.keys.toml", name), keys);
        loupe::test::write_file(folder / std::format("{}.anim.toml", name),
                                std::format("source = \"{0}.keys.toml\"\nanimation = \"{0}\"\n", name));
    }
    loupe::test::write_file(folder / "prop.import.toml", PROP);
    return folder / "both.scene.toml";
}

bool
reads_both_forms(const std::filesystem::path& folder) {
    const std::filesystem::path scene = make_scene(folder);
    const SceneRead read = read_all(scene, folder);
    bool ok = check(read.scene && read.paths.size() == 1 && read.paths.contains("camera") && read.timelines.size() == 1
                        && read.timelines.contains("prop"),
                    "a camera-form keys file is its camera's path, a track-form one its director's timeline: "
                        + read.why + read.unread);
    ok &= check(ok && read.timelines.at("prop").tracks.size() == 1 && !read.timelines.at("prop").unsaved()
                    && !read.paths.at("camera").unsaved(),
                "both as the files have them");
    // No track list, then no TOML at all, whose form nothing says.
    for (const char* text : {"animation = 'slide'\ntracks = 1\n", "tracks = [\n"}) {
        loupe::test::write_file(folder / "slide.keys.toml", text);
        const SceneRead broken = read_all(scene, folder);
        ok &= check(
            broken.scene && broken.paths.contains("camera") && broken.timelines.empty()
                && broken.unread.find("slide.keys.toml") != std::string::npos,
            std::format("one that does not read is named, and the rest still opens: {}{}", broken.why, broken.unread));
    }
    return ok;
}

bool
refuses(const std::filesystem::path& folder) {
    const std::filesystem::path scene = make_scene(folder);
    const std::stop_source stop;
    stop.request_stop();
    bool ok = check(!read_all(scene, folder, stop.get_token()).scene, "a read asked to stop gives none");
    loupe::test::write_file(scene, "[[objects]]\n");
    const SceneRead read = read_all(scene, folder);
    ok &= check(!read.scene && read.why.find("both.scene.toml") != std::string::npos,
                "a scene that does not read says why: " + read.why);
    return check(!loupe::editor::parse_all("scene_edit: refused\n", scene).scene, "no JSON is no scene") && ok;
}

} // namespace

int
main(int argc, char** argv) {
    const std::span<char*> args(argv, static_cast<size_t>(argc));
    if (args.size() != 2) {
        std::fprintf(stderr, "usage: %s SPONZA.scene.toml\n", TEST);
        return 2;
    }
    const loupe::Scratch logs("scene_read_test-");
    bool ok = reads_paths(args[1], logs.path());
    ok &= reads_both_forms(logs.path());
    ok &= refuses(logs.path());
    return ok ? 0 : 1;
}
