#include "project/project.hpp"

#include <algorithm>
#include <array>
#include <format>
#include <map>
#include <sstream>
#include <system_error>
#include <toml++/toml.hpp>
#include <utility>

#include "pack.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

struct Suffix {
    std::string_view suffix;
    AssetKind kind;
};

// Each kind's file name endings, the longer ones first: a.textures.toml is a texture, not just a .toml.
constexpr std::array SUFFIXES = {
    Suffix{.suffix = SCENE_SUFFIX, .kind = AssetKind::Scene},
    Suffix{.suffix = ".import.toml", .kind = AssetKind::Import},
    Suffix{.suffix = ".textures.toml", .kind = AssetKind::Texture},
    Suffix{.suffix = ".anim.toml", .kind = AssetKind::Animation},
    Suffix{.suffix = ".keys.toml", .kind = AssetKind::Animation},
    Suffix{.suffix = ".probes.toml", .kind = AssetKind::Probes},
    Suffix{.suffix = ".obj", .kind = AssetKind::Source},
    Suffix{.suffix = ".glb", .kind = AssetKind::Source},
    Suffix{.suffix = ".gltf", .kind = AssetKind::Source},
    Suffix{.suffix = ".blend", .kind = AssetKind::Source},
    Suffix{.suffix = ".png", .kind = AssetKind::Texture},
    Suffix{.suffix = ".jpg", .kind = AssetKind::Texture},
    Suffix{.suffix = PACK_SUFFIX, .kind = AssetKind::Pack},
    Suffix{.suffix = ".framerec", .kind = AssetKind::Recording},
};

// The keys a project file may hold.
constexpr std::string_view NAME_KEY = "name";
constexpr std::string_view ROOTS_KEY = "roots";
constexpr std::string_view AUTANA_KEY = "autana";
constexpr std::array PROJECT_KEYS = {NAME_KEY, ROOTS_KEY, AUTANA_KEY};
// An import's table and key naming its source.
constexpr std::string_view SOURCE_TABLE = "source";
constexpr std::string_view SOURCE_PATH_KEY = "path";
// A scene's objects, the renderers whose mesh names an import, and that key.
constexpr std::string_view OBJECTS_KEY = "objects";
constexpr std::array<std::string_view, 2> RENDERERS = {"mesh_renderer", "skinned_renderer"};
constexpr std::string_view MESH_KEY = "mesh";

// `path` made absolute against `base` and normal, without a trailing separator.
fs::path
resolved(const fs::path& base, const fs::path& path) {
    const fs::path normal = (base / path).lexically_normal();
    return normal.has_filename() ? normal : normal.parent_path();
}

// `target` relative to `base`, or itself where no relative path reaches it
// (another drive), as UTF-8 with forward slashes, so the file reads the same anywhere.
std::string
written_path(const fs::path& target, const fs::path& base) {
    const fs::path relative = target.lexically_relative(base);
    const std::u8string text = (relative.empty() ? target : relative).generic_u8string();
    return {text.begin(), text.end()};
}

// The TOML document at `file`; none, with `why` set, when it does not read or parse.
std::optional<toml::table>
parse_file(const fs::path& file, std::string* why) {
    std::error_code error;
    if (!fs::is_regular_file(file, error)) {
        *why = std::format("{}: no such file", utf8(file));
        return std::nullopt;
    }
    toml::parse_result parsed = toml::parse(read_text(file), utf8(file));
    if (!parsed) {
        const toml::parse_error& failure = parsed.error();
        *why = std::format("{}:{}:{}: {}", utf8(file), failure.source().begin.line, failure.source().begin.column,
                           failure.description());
        return std::nullopt;
    }
    return std::move(parsed).table();
}

// The folder `text`, under `key` in `file` and relative to it, names; none,
// with `why` set, when it is no folder.
std::optional<fs::path>
folder(const fs::path& file, std::string_view key, const std::string& text, std::string* why) {
    fs::path path = resolved(file.parent_path(), from_utf8(text));
    std::error_code error;
    if (!fs::is_directory(path, error)) {
        *why = std::format("{}: {} \"{}\" is no folder ({})", utf8(file), key, text, utf8(path));
        return std::nullopt;
    }
    return path;
}

// The project's roots, each a folder; none, with `why` set, otherwise.
std::optional<std::vector<fs::path>>
read_roots(const fs::path& file, const toml::node_view<const toml::node>& node, std::string* why) {
    const toml::array* list = node.as_array();
    if (list == nullptr || list->empty()) {
        *why = std::format("{}: {} must be a list of one or more folders", utf8(file), ROOTS_KEY);
        return std::nullopt;
    }
    std::vector<fs::path> roots;
    for (const toml::node& item : *list) {
        const std::optional<std::string> text = item.value<std::string>();
        if (!text) {
            *why = std::format("{}: {} must be a list of one or more folders", utf8(file), ROOTS_KEY);
            return std::nullopt;
        }
        std::optional<fs::path> root = folder(file, ROOTS_KEY, *text, why);
        if (!root) {
            return std::nullopt;
        }
        roots.push_back(std::move(*root));
    }
    return roots;
}

// The source an import names, from its own folder; none when it names none or does not parse.
std::optional<fs::path>
import_source(const fs::path& import) {
    std::string why;
    const std::optional<toml::table> table = parse_file(import, &why);
    if (!table) {
        return std::nullopt;
    }
    const std::optional<std::string> path = (*table)[SOURCE_TABLE][SOURCE_PATH_KEY].value<std::string>();
    if (!path) {
        return std::nullopt;
    }
    return resolved(import.parent_path(), from_utf8(*path));
}

// Links each source to the imports that name it.
void
link_imports(std::vector<Asset>& assets) {
    std::map<fs::path, size_t> sources;
    for (size_t i = 0; i < assets.size(); i++) {
        if (assets[i].kind == AssetKind::Source) {
            sources.emplace(assets[i].path, i);
        }
    }
    for (const Asset& asset : assets) {
        if (asset.kind != AssetKind::Import) {
            continue;
        }
        if (const std::optional<fs::path> source = import_source(asset.path)) {
            if (const auto found = sources.find(*source); found != sources.end()) {
                assets[found->second].imports.push_back(asset.path);
            }
        }
    }
}

// The imports a scene's mesh and skinned renderers name, from its own folder,
// each once; none when it does not parse.
std::vector<fs::path>
scene_meshes(const fs::path& scene) {
    std::string why;
    const std::optional<toml::table> table = parse_file(scene, &why);
    std::vector<fs::path> meshes;
    const toml::array* objects = table ? (*table)[OBJECTS_KEY].as_array() : nullptr;
    if (objects == nullptr) {
        return meshes;
    }
    for (const toml::node& object : *objects) {
        for (const std::string_view renderer : RENDERERS) {
            const std::optional<std::string> mesh = object.at_path(renderer)[MESH_KEY].value<std::string>();
            if (!mesh) {
                continue;
            }
            fs::path path = resolved(scene.parent_path(), from_utf8(*mesh));
            if (std::ranges::find(meshes, path) == meshes.end()) {
                meshes.push_back(std::move(path));
            }
        }
    }
    return meshes;
}

// Links each import to the scenes that use it.
void
link_scenes(std::vector<Asset>& assets) {
    std::map<fs::path, size_t> imports;
    for (size_t i = 0; i < assets.size(); i++) {
        if (assets[i].kind == AssetKind::Import) {
            imports.emplace(assets[i].path, i);
        }
    }
    for (const Asset& asset : assets) {
        if (asset.kind != AssetKind::Scene) {
            continue;
        }
        for (const fs::path& mesh : scene_meshes(asset.path)) {
            if (const auto found = imports.find(mesh); found != imports.end()) {
                assets[found->second].used_by.push_back(asset.path);
            }
        }
    }
}

// Every file under `root`, by folder then name.
std::vector<Asset>
files_under(const fs::path& root, size_t index) {
    std::vector<Asset> found;
    std::error_code error;
    for (fs::recursive_directory_iterator it(root, fs::directory_options::skip_permission_denied, error), end;
         !error && it != end; it.increment(error)) {
        if (hidden(it->path())) {
            it.disable_recursion_pending();
        } else if (it->is_regular_file(error)) {
            const fs::path path = it->path().lexically_normal();
            found.push_back({.path = path, .root = index, .kind = kind_of(path), .imports = {}, .used_by = {}});
        }
    }
    std::ranges::sort(found, [](const Asset& a, const Asset& b) {
        return std::pair(a.path.parent_path(), a.path.filename()) < std::pair(b.path.parent_path(), b.path.filename());
    });
    return found;
}

} // namespace

const char*
kind_name(AssetKind kind) {
    switch (kind) {
        case AssetKind::Scene: return "scene";
        case AssetKind::Import: return "import";
        case AssetKind::Source: return "source";
        case AssetKind::Texture: return "texture";
        case AssetKind::Animation: return "animation";
        case AssetKind::Probes: return "probes";
        case AssetKind::Pack: return "pack";
        case AssetKind::Recording: return "recording";
        case AssetKind::Other: break;
    }
    return "other";
}

AssetKind
kind_of(const fs::path& file) {
    const std::string name = lowered(utf8(file.filename()));
    for (const Suffix& suffix : SUFFIXES) {
        if (name.size() > suffix.suffix.size() && name.ends_with(suffix.suffix)) {
            return suffix.kind;
        }
    }
    return AssetKind::Other;
}

std::optional<Project>
read_project(const fs::path& file, std::string* why) {
    const fs::path absolute = fs::absolute(file).lexically_normal();
    const std::optional<toml::table> table = parse_file(absolute, why);
    if (!table) {
        return std::nullopt;
    }
    for (const auto& [key, value] : *table) {
        if (std::ranges::find(PROJECT_KEYS, key.str()) == PROJECT_KEYS.end()) {
            *why = std::format("{}:{}: unknown key \"{}\"", utf8(absolute), key.source().begin.line, key.str());
            return std::nullopt;
        }
    }
    Project project{.file = absolute, .name = {}, .roots = {}, .autana = {}};
    const std::optional<std::string> name = (*table)[NAME_KEY].value<std::string>();
    if (!name || name->empty()) {
        *why = std::format("{}: {} must be a string, the project's name", utf8(absolute), NAME_KEY);
        return std::nullopt;
    }
    project.name = *name;
    std::optional<std::vector<fs::path>> roots = read_roots(absolute, (*table)[ROOTS_KEY], why);
    if (!roots) {
        return std::nullopt;
    }
    project.roots = std::move(*roots);
    if (table->contains(AUTANA_KEY)) {
        const std::optional<std::string> checkout = (*table)[AUTANA_KEY].value<std::string>();
        std::optional<fs::path> autana =
            checkout ? folder(absolute, AUTANA_KEY, *checkout, why) : std::optional<fs::path>();
        if (!autana) {
            if (!checkout) {
                *why = std::format("{}: {} must be a string, a checkout's folder", utf8(absolute), AUTANA_KEY);
            }
            return std::nullopt;
        }
        project.autana = std::move(*autana);
    }
    return project;
}

bool
write_project(const Project& project, const fs::path& file, std::string* why) {
    const fs::path absolute = fs::absolute(file).lexically_normal();
    const fs::path base = absolute.parent_path();
    toml::array roots;
    for (const fs::path& root : project.roots) {
        roots.push_back(written_path(root, base));
    }
    toml::table table{{NAME_KEY, project.name}, {ROOTS_KEY, std::move(roots)}};
    if (!project.autana.empty()) {
        table.insert(AUTANA_KEY, written_path(project.autana, base));
    }
    std::ostringstream text;
    text << table;
    std::vector<std::string> lines;
    std::istringstream split(text.str());
    for (std::string line; std::getline(split, line);) {
        lines.push_back(line);
    }
    if (!write_lines(absolute, lines)) {
        *why = std::format("cannot write {}", utf8(absolute));
        return false;
    }
    return true;
}

Project
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the settings folder, then the file opened.
untitled(const fs::path& config, const fs::path& opened) {
    const fs::path folder = fs::absolute(opened).lexically_normal().parent_path();
    Project project{.file = {}, .name = utf8(folder.filename()), .roots = {folder}, .autana = {}};
    if (config.empty()) {
        return project;
    }
    const fs::path file = config / UNTITLED_DIR / path_tag(utf8(folder)) / PROJECT_FILE;
    std::string why;
    std::error_code error;
    if (fs::exists(file, error)) {
        // Kept as last written, its own edits too; a file that no longer reads is written afresh.
        if (std::optional<Project> kept = read_project(file, &why)) {
            return std::move(*kept);
        }
    }
    if (write_project(project, file, &why)) {
        project.file = fs::absolute(file).lexically_normal();
    }
    return project;
}

bool
hidden(const fs::path& path) {
    return utf8(path.filename()).starts_with('.');
}

bool
contains(const Project& project, const fs::path& file) {
    const fs::path path = fs::absolute(file).lexically_normal();
    return std::ranges::any_of(project.roots, [&path](const fs::path& root) {
        const fs::path relative = path.lexically_relative(root);
        return !relative.empty() && *relative.begin() != "..";
    });
}

std::vector<Asset>
scan(const Project& project) {
    std::vector<Asset> assets;
    for (size_t i = 0; i < project.roots.size(); i++) {
        std::vector<Asset> found = files_under(project.roots[i], i);
        assets.insert(assets.end(), std::make_move_iterator(found.begin()), std::make_move_iterator(found.end()));
    }
    link_imports(assets);
    link_scenes(assets);
    return assets;
}

} // namespace loupe::project
