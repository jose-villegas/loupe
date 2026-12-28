#include "pack.hpp"

#include <filesystem>
#include <format>
#include <fstream>
#include <string>
#include <system_error>
#include <utility>

#include "engine/autana.hpp"
#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe {

namespace {

// The file in a firmware_packs() folder naming the commit it was built for.
constexpr const char FIRMWARE_STAMP[] = "built-for";
// Where Loupe's build put its pin's firmware packs; empty when it built none.
constexpr const char FIRMWARE_BUILT[] = LOUPE_FIRMWARE_BUILT;

// True when `folder` holds the firmware packs of `commit`.
bool
built_for(const fs::path& folder, const std::string& commit) {
    std::error_code error;
    return !folder.empty() && fs::is_regular_file(folder / FIRMWARE_STAMP, error)
           && read_text(folder / FIRMWARE_STAMP) == commit;
}

// imports_folder()'s name.
constexpr const char IMPORTS_DIR[] = "imports";

// `path`'s file name without `suffix`, or empty when it does not end in it.
std::string
stem_before(const fs::path& path, std::string_view suffix) {
    const std::string name = utf8(path.filename());
    return name.size() > suffix.size() && name.ends_with(suffix) ? name.substr(0, name.size() - suffix.size())
                                                                 : std::string();
}

// Builds `scene_toml`'s pack `id` with `checkout`'s tools, the meshes of its own imports first, one cache
// folder per scene file.
std::optional<ScenePack>
built_pack(const fs::path& scene_toml, const std::string& id, const fs::path& checkout, std::string* why,
           const std::stop_token& stop, bool* files_refused, const FormatVersions* reader) {
    std::error_code error;
    const fs::path scene = fs::canonical(scene_toml, error);
    if (error) {
        *why = "no scene file: " + utf8(scene_toml);
        return std::nullopt;
    }
    // One cache folder per scene file and checkout building it, wherever two scenes share a name.
    const fs::path folder = pack_cache() / (id + "-" + path_tag(utf8(scene) + '\n' + utf8(checkout)));
    if (!project::make_meshes(scene, checkout, imports_folder(), why, stop)) {
        return std::nullopt;
    }
    return build_scene_pack({.checkout = checkout, .scene = scene, .folder = folder, .reader = reader}, id, why, stop,
                            files_refused);
}

} // namespace

ScenePack
scene_in(const fs::path& folder, const std::string& name, const std::string& id) {
    return {.folder = folder, .name = name, .id = name == id ? id : std::format("{}/{}", name, id)};
}

std::filesystem::path
pack_file(const ScenePack& pack) {
    return pack.folder / (pack.name + std::string(PACK_SUFFIX));
}

std::optional<ScenePack>
build_scene_pack(const PackBuild& build, const std::string& id, std::string* why, const std::stop_token& stop,
                 bool* files_refused) {
    if (!build_pack(build, why, stop, files_refused)) {
        return std::nullopt;
    }
    std::error_code error;
    if (fs::is_regular_file(build.folder / (id + std::string(PACK_SUFFIX)), error)) {
        return scene_in(build.folder, id, id);
    }
    // A folder's NAME.pack.toml puts the scene in pack NAME, loaded as NAME/<id>.
    std::optional<std::string> name = pack_of(build, id, why, stop);
    if (!name) {
        return std::nullopt;
    }
    if (!fs::is_regular_file(build.folder / (*name + std::string(PACK_SUFFIX)), error)) {
        *why = std::format("build_pack.py put {} in {}, which it did not write into {}", id, *name, utf8(build.folder));
        return std::nullopt;
    }
    return scene_in(build.folder, *name, id);
}

fs::path
imports_folder() {
    return pack_cache() / IMPORTS_DIR;
}

std::string
scene_id(const fs::path& file) {
    const std::string pack = stem_before(file, PACK_SUFFIX);
    return pack.empty() ? stem_before(file, SCENE_SUFFIX) : pack;
}

std::optional<ScenePack>
resolve_scene(const fs::path& path, const fs::path& checkout, std::string* why, const std::stop_token& stop,
              bool* files_refused, const FormatVersions* reader) {
    if (const std::string id = stem_before(path, PACK_SUFFIX); !id.empty()) {
        std::error_code error;
        const fs::path pack = fs::canonical(path, error);
        if (error || !fs::is_regular_file(pack, error)) {
            *why = "no scene pack: " + utf8(path);
            return std::nullopt;
        }
        return ScenePack{.folder = pack.parent_path(), .name = id, .id = id};
    }
    const std::string id = stem_before(path, SCENE_SUFFIX);
    if (id.empty()) {
        *why = "expected a .apak or .scene.toml file: " + utf8(path);
        return std::nullopt;
    }
    if (std::string missing = missing_tools(false, checkout); !missing.empty()) {
        *why = std::move(missing);
        return std::nullopt;
    }
    return built_pack(path, id, checkout, why, stop, files_refused, reader);
}

std::optional<fs::path>
ready_firmware(const std::string& commit, const fs::path& shipped) {
    for (const fs::path& made : {shipped, fs::path(FIRMWARE_BUILT)}) {
        if (!commit.empty() && built_for(made, commit)) {
            return made;
        }
    }
    return std::nullopt;
}

std::optional<fs::path>
firmware_packs(const std::string& commit, const fs::path& shipped, std::string* why) {
    if (auto ready = ready_firmware(commit, shipped)) {
        return ready;
    }
    if (!pinned_tools()) {
        *why = "this loupe carries no packs for autana " + commit + " and pins no autana checkout to build them";
        return std::nullopt;
    }
    fs::path folder = pack_cache() / ("firmware-" + commit);
    if (built_for(folder, commit)) {
        return folder;
    }
    // The pin's own checkout, whatever project is open: these are the packs of `commit`.
    if (!build_pack({.checkout = autana_dir(), .scene = {}, .folder = folder}, why)) {
        return std::nullopt;
    }
    std::ofstream(folder / FIRMWARE_STAMP, std::ios::binary) << commit;
    return folder;
}

} // namespace loupe
