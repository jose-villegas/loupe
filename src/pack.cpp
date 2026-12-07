#include "pack.hpp"

#include <filesystem>
#include <string>
#include <system_error>
#include <utility>

#include "engine/autana.hpp"
#include "library.hpp"
#include "log/log.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe {

namespace {

// `path`'s file name without `suffix`, or empty when it does not end in it.
std::string
stem_before(const fs::path& path, std::string_view suffix) {
    const std::string name = utf8(path.filename());
    return name.size() > suffix.size() && name.ends_with(suffix) ? name.substr(0, name.size() - suffix.size())
                                                                 : std::string();
}

// Builds `scene_toml`'s pack `id`, one cache folder per scene file.
std::optional<ScenePack>
built_pack(const fs::path& scene_toml, const std::string& id, std::string* why) {
    std::error_code error;
    const fs::path scene = fs::canonical(scene_toml, error);
    if (error) {
        *why = "no scene file: " + utf8(scene_toml);
        return std::nullopt;
    }
    // One cache folder per scene file and checkout building it, wherever two scenes share a name.
    const fs::path checkout = checkout_for(scene);
    const fs::path folder = pack_cache() / (id + "-" + path_tag(utf8(scene) + '\n' + utf8(checkout)));
    if (!build_pack({.checkout = checkout, .scene = scene, .folder = folder}, why)) {
        return std::nullopt;
    }
    return ScenePack{.folder = folder, .id = id};
}

} // namespace

std::filesystem::path
pack_file(const ScenePack& pack) {
    return pack.folder / (pack.id + std::string(PACK_SUFFIX));
}

std::string
scene_id(const fs::path& file) {
    const std::string pack = stem_before(file, PACK_SUFFIX);
    return pack.empty() ? stem_before(file, SCENE_SUFFIX) : pack;
}

std::optional<ScenePack>
resolve_scene(const fs::path& path, std::string* why) {
    if (const std::string id = stem_before(path, PACK_SUFFIX); !id.empty()) {
        std::error_code error;
        const fs::path pack = fs::canonical(path, error);
        if (error || !fs::is_regular_file(pack, error)) {
            *why = "no scene pack: " + utf8(path);
            return std::nullopt;
        }
        return ScenePack{.folder = pack.parent_path(), .id = id};
    }
    const std::string id = stem_before(path, SCENE_SUFFIX);
    if (id.empty()) {
        *why = "expected a .apak or .scene.toml file: " + utf8(path);
        return std::nullopt;
    }
    // A download runs the tools of the checkout holding the scene, when its project names none.
    if (tool_checkout().empty()) {
        set_tool_checkout(checkout_of(path));
    }
    if (std::string missing = missing_tools(path, false); !missing.empty()) {
        // The sample of the same name, when this loupe installed one.
        std::error_code error;
        const fs::path sample =
            samples_dir({.exe_dir = exe_path().parent_path(), .config = {}}) / (id + std::string(PACK_SUFFIX));
        if (fs::is_regular_file(sample, error)) {
            log::warn(missing + "\nopened the sample " + utf8(sample) + " instead");
            return ScenePack{.folder = sample.parent_path(), .id = id};
        }
        *why = std::move(missing);
        return std::nullopt;
    }
    return built_pack(path, id, why);
}

} // namespace loupe
