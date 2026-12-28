// A scene's asset pack: a .apak as it is, or one autana's build_pack.py builds
// from a .scene.toml into the pack cache (tools.hpp).
#pragma once

#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>

#include "tools.hpp"

namespace loupe {

// The two scene files loupe opens: autana's asset pack, and the scene it is built from.
inline constexpr std::string_view PACK_SUFFIX = ".apak";
inline constexpr std::string_view SCENE_SUFFIX = ".scene.toml";
// NAME.pack.toml puts the scenes of its folder in pack NAME.
inline constexpr std::string_view FOLDER_PACK_SUFFIX = ".pack.toml";
// A frame record stream: a board's recording, or a host run's --record.
inline constexpr std::string_view RECORDING_SUFFIX = ".framerec";

// What a run opens: <folder>/<name>.apak, the asset dir, and the scene id
// autana loads: the pack's name for a scene that is its own pack, or
// <name>/<scene> for one a folder's NAME.pack.toml puts in that folder's pack.
struct ScenePack {
    std::filesystem::path folder;
    std::string name, id;
};

// The scene `id` in the pack `name` of `folder`.
ScenePack scene_in(const std::filesystem::path& folder, const std::string& name, const std::string& id);
// The pack's file: <folder>/<name>.apak.
std::filesystem::path pack_file(const ScenePack& pack);
// Builds `build`, the .scene.toml whose scene is `id`, and names the pack it
// went in: <id>.apak, or the folder pack build_pack.py --pack-of names; none,
// with `why` set, when the build failed or no pack holds it. A request on
// `stop` ends the build, and it counts as failed. `files_refused` as build_pack()'s.
std::optional<ScenePack> build_scene_pack(const PackBuild& build, const std::string& id, std::string* why,
                                          const std::stop_token& stop = {}, bool* files_refused = nullptr);
// Where the pack cache keeps the importer's logs, and what each import's meshes were made from.
std::filesystem::path imports_folder();
// The scene id a .apak or .scene.toml file names: its file name without the
// suffix; empty for any other file.
std::string scene_id(const std::filesystem::path& file);

// A .apak opens as it is. A .scene.toml is built first, and brought up to
// date on every call; where the pack tool misses a program, it is refused
// with missing_tools()' lines. None, with `why` set, for a scene that cannot
// open. `checkout`, tool_checkout() as it stood when the scene was asked
// for, builds it. A request on `stop` ends the build, and it counts as failed.
// `files_refused` as build_pack()'s.
std::optional<ScenePack> resolve_scene(const std::filesystem::path& path, const std::filesystem::path& checkout,
                                       std::string* why, const std::stop_token& stop = {},
                                       bool* files_refused = nullptr, const FormatVersions* reader = nullptr);

// Installed or build-tree firmware packs stamped for `commit`, without starting a build.
std::optional<std::filesystem::path> ready_firmware(const std::string& commit, const std::filesystem::path& shipped);

// Every pack a development firmware of autana `commit` carries: the packs a
// board's recording names. Loupe's build makes them for its pin
// (cmake/firmware_packs.cmake), so they are found in `shipped`, where an
// install puts them, or in the build tree; otherwise the pack tool builds them
// into the pack cache, once per commit. None, with `why` set, when neither
// holds them and they cannot be built.
std::optional<std::filesystem::path> firmware_packs(const std::string& commit, const std::filesystem::path& shipped,
                                                    std::string* why);

} // namespace loupe
