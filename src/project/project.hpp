// A project: the folders of assets Loupe works on, named by a loupe.project.toml
// anywhere on disk, and the assets found under them. A file opened alone gets an
// untitled project around its folder, kept in Loupe's settings folder.
#pragma once

#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

#include "git_address.hpp"

namespace loupe::project {

// The project file's name: a file of this name opens as a project.
inline constexpr std::string_view PROJECT_FILE = "loupe.project.toml";
// Where untitled projects are kept, under the settings folder: <config>/projects/<id>/.
inline constexpr std::string_view UNTITLED_DIR = "projects";

// What an asset is, from its file name alone.
enum class AssetKind : uint8_t {
    Scene,     // .scene.toml
    Import,    // .import.toml
    Source,    // .fbx .obj .glb .gltf .blend: a mesh as its author saved it
    Texture,   // .png .jpg .textures.toml
    Animation, // .anim.toml
    Keys,      // .keys.toml
    Probes,    // .probes.toml
    Pack,      // .apak
    Recording, // .framerec
    Other,     // shown dimmed, never opened
};

// `kind`'s name as the Project panel labels it: "scene", "import", ...
const char* kind_name(AssetKind kind);
// The kinds a double-click opens in the window: scenes, packs, recordings and sources; the rest only select.
bool opens(AssetKind kind);
// The kind `file`'s name says, its case ignored; no file is opened.
AssetKind kind_of(const std::filesystem::path& file);

struct Asset {
    std::filesystem::path path; // absolute
    size_t root = 0;            // the index of the root it was found under
    AssetKind kind = AssetKind::Other;
    // A Source's: the .import.toml files whose [source].path names it, by path.
    std::vector<std::filesystem::path> imports;
    // An Import's: the scenes whose mesh or skinned renderers name it, by path.
    // An .anim.toml's: the scenes whose directors play it; a .keys.toml's: the .anim.toml files made from it.
    std::vector<std::filesystem::path> used_by;
};

// A project file as read: every path absolute and normal.
struct Project {
    std::filesystem::path file; // the loupe.project.toml; empty for one never written
    std::string name;
    std::vector<std::filesystem::path> roots;
    // The autana folder an older Loupe wrote into its file, or a person did;
    // empty for none. Loupe offers it and never writes one.
    std::filesystem::path autana;
    // The git address it names in a folder's place; nothing asks there before the user does.
    std::optional<GitAddress> autana_address = std::nullopt;
};

// The project `file` names, its keys `name` and `roots`, and `autana` when
// given, paths relative to the file; the autana need not be there. None, with
// `why` set, for a file that does not read or parse, a key it does not know, a
// value of the wrong type, or a root that is no folder.
std::optional<Project> read_project(const std::filesystem::path& file, std::string* why);
// `project` as the project file `file`, its paths relative to it (absolute on
// another drive), its folder made; false, with `why` set, when it cannot be
// written. `project.file` is not changed. The autana folder it was read with is left out.
bool write_project(const Project& project, const std::filesystem::path& file, std::string* why);
// Takes the `autana` line out of the project file `file`, every other line as
// it was, its end too; false, with `why` set, when it cannot be read or written.
bool drop_autana(const std::filesystem::path& file, std::string* why);
// The untitled project around `opened`, a file opened alone: named after its
// folder, its root. Kept as <config>/projects/<id>/loupe.project.toml, the
// folder's id, so the folder always opens the same one (nothing beside
// `opened`); read as it is, written only when missing or unreadable.
// Without a config folder, or when it cannot be written, it is kept in memory
// alone (its file empty).
Project untitled(const std::filesystem::path& config, const std::filesystem::path& opened);
// Whether `path` is hidden: a name starting with a dot, such as .git or
// .venv. A hidden file or folder is neither scanned nor watched, with all under it.
bool hidden(const std::filesystem::path& path);
// Whether `file` lies under one of `project`'s roots.
bool contains(const Project& project, const std::filesystem::path& file);
// `file` as autana finds it, through any link to it or to a folder it is in.
std::filesystem::path resolved(const std::filesystem::path& file);
// Whether `file` is `target`, or under it, by their names: on Windows whatever their case.
bool within(const std::filesystem::path& target, const std::filesystem::path& file);

// Where a file or a folder went by a rename.
struct Renamed {
    std::filesystem::path from, to;
};

// Where `file` is after `renamed`: the same place when it was not that one, nor under it.
std::filesystem::path moved(const std::filesystem::path& file, const Renamed& renamed);
// The files outside `target`, a file or a folder, that name it or one under
// it, as a scan linked `assets`: those that lose it when it is renamed or deleted.
std::vector<std::filesystem::path> users(const std::vector<Asset>& assets, const std::filesystem::path& target);

// Every file under the project's roots but the hidden ones, root by root, each root's sorted by
// folder then name. A source's imports come from each .import.toml's
// [source].path, relative to the import, and an import's scenes from each
// scene's renderers; a file that does not parse links nothing. `folders`, when
// given, gets each root's folders but the hidden ones, sorted, empty ones too.
std::vector<Asset> scan(const Project& project, std::vector<std::vector<std::filesystem::path>>* folders = nullptr);

// The imports `scene`'s renderers name, in the file's order; none for a file that does not parse.
std::vector<std::filesystem::path> scene_imports(const std::filesystem::path& scene);

// A scene object that draws a mesh: its name, and the source its import was
// made from, or for a .blend the .glb of the same name beside it when there is one.
struct DrawnMesh {
    std::string object;
    std::filesystem::path source;
};

// What `scene`'s mesh and skinned renderers draw, in the file's order, but
// those whose import names no source; none for a file that does not parse.
std::vector<DrawnMesh> drawn_meshes(const std::filesystem::path& scene);

} // namespace loupe::project
