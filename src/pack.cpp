#include "pack.hpp"

#include <filesystem>
#include <format>
#include <fstream>
#include <string>
#include <system_error>
#include <utility>
#include <vector>

#include "engine/autana.hpp"
#include "paths.hpp"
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
    return built_into(folder, id, why);
}

} // namespace

std::filesystem::path
pack_file(const ScenePack& pack) {
    return pack.folder / (pack.name + std::string(PACK_SUFFIX));
}

std::optional<ScenePack>
built_into(const fs::path& folder, const std::string& id, std::string* why) {
    std::error_code error;
    if (fs::is_regular_file(folder / (id + std::string(PACK_SUFFIX)), error)) {
        return ScenePack{.folder = folder, .name = id, .id = id};
    }
    // A folder's NAME.pack.toml makes the scene an entry of pack NAME, which
    // build_pack.py wrote alone, removing any other pack in the folder.
    std::vector<std::string> written;
    for (const fs::directory_entry& entry : fs::directory_iterator(folder, error)) {
        if (const std::string name = stem_before(entry.path(), PACK_SUFFIX); !name.empty()) {
            written.push_back(name);
        }
    }
    if (written.size() != 1) {
        *why = std::format("build_pack.py wrote no one pack holding {} into {}", id, utf8(folder));
        return std::nullopt;
    }
    return ScenePack{.folder = folder, .name = written.front(), .id = written.front() + "/" + id};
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
        return ScenePack{.folder = pack.parent_path(), .name = id, .id = id};
    }
    const std::string id = stem_before(path, SCENE_SUFFIX);
    if (id.empty()) {
        *why = "expected a .apak or .scene.toml file: " + utf8(path);
        return std::nullopt;
    }
    if (std::string missing = missing_tools(path, false); !missing.empty()) {
        *why = std::move(missing);
        return std::nullopt;
    }
    return built_pack(path, id, why);
}

std::optional<fs::path>
firmware_packs(const std::string& commit, const fs::path& shipped, std::string* why) {
    for (const fs::path& made : {shipped, fs::path(FIRMWARE_BUILT)}) {
        if (built_for(made, commit)) {
            return made;
        }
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
