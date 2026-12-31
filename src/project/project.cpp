#include "project/project.hpp"

#include <algorithm>
#include <array>
#include <format>
#include <iterator>
#include <map>
#include <set>
#include <sstream>
#include <system_error>
#include <toml++/toml.hpp>
#include <utility>

#include "failure.hpp"
#include "log/log.hpp"
#include "pack.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/toml_file.hpp"
#include "source/source_mesh.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr std::string_view ANIM_SUFFIX = ".anim.toml";

struct Suffix {
    std::string_view suffix;
    AssetKind kind;
};

// Each kind's file name endings, the longer ones first: a.textures.toml is a texture, not just a .toml.
constexpr std::array SUFFIXES = {
    Suffix{.suffix = SCENE_SUFFIX, .kind = AssetKind::Scene},
    Suffix{.suffix = ".import.toml", .kind = AssetKind::Import},
    Suffix{.suffix = ".textures.toml", .kind = AssetKind::Texture},
    Suffix{.suffix = ANIM_SUFFIX, .kind = AssetKind::Animation},
    Suffix{.suffix = ".keys.toml", .kind = AssetKind::Keys},
    Suffix{.suffix = ".probes.toml", .kind = AssetKind::Probes},
    Suffix{.suffix = ".blend", .kind = AssetKind::Source},
    Suffix{.suffix = ".png", .kind = AssetKind::Texture},
    Suffix{.suffix = ".jpg", .kind = AssetKind::Texture},
    Suffix{.suffix = PACK_SUFFIX, .kind = AssetKind::Pack},
    Suffix{.suffix = RECORDING_SUFFIX, .kind = AssetKind::Recording},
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
    const fs::path normal = is_whole(path) ? absolute_path(path) : (base / path).lexically_normal();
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
std::vector<fs::path>
import_source(const fs::path& import) {
    std::string why;
    const std::optional<toml::table> table = parse_file(import, &why);
    const std::optional<std::string> path =
        table ? (*table)[SOURCE_TABLE][SOURCE_PATH_KEY].value<std::string>() : std::nullopt;
    if (!path) {
        return {};
    }
    return {resolved(import.parent_path(), from_utf8(*path))};
}

// The file Loupe draws for `source`: beside a .blend, which it cannot read, the .glb of the same name.
fs::path
drawn_file(fs::path source) {
    if (!source::reads(source)) {
        fs::path exported = fs::path(source).replace_extension(".glb");
        std::error_code error;
        if (fs::is_regular_file(exported, error)) {
            return exported;
        }
    }
    return source;
}

// A scene object whose renderer names an import.
struct Rendered {
    std::string object;
    fs::path import;
};

// A scene's mesh and skinned renderers, each import from the scene's own
// folder; none when it does not parse.
std::vector<Rendered>
scene_renderers(const fs::path& scene) {
    std::string why;
    const std::optional<toml::table> table = parse_file(scene, &why);
    std::vector<Rendered> found;
    const toml::array* objects = table ? (*table)[OBJECTS_KEY].as_array() : nullptr;
    for (size_t i = 0; objects != nullptr && i < objects->size(); i++) {
        for (const std::string_view renderer : RENDERERS) {
            if (const auto mesh = (*objects)[i].at_path(renderer)[MESH_KEY].value<std::string>()) {
                found.push_back({.object = (*objects)[i].at_path("name").value_or(std::string()),
                                 .import = resolved(scene.parent_path(), from_utf8(*mesh))});
            }
        }
    }
    return found;
}

// The imports a scene names.
std::vector<fs::path>
scene_meshes(const fs::path& scene) {
    std::vector<fs::path> meshes;
    for (Rendered& each : scene_renderers(scene)) {
        meshes.push_back(std::move(each.import));
    }
    return meshes;
}

// The .anim.toml files a scene's directors play, each from the scene's own folder.
std::vector<fs::path>
scene_timelines(const fs::path& scene) {
    std::string why;
    const std::optional<toml::table> table = parse_file(scene, &why);
    std::vector<fs::path> found;
    const toml::array* objects = table ? (*table)[OBJECTS_KEY].as_array() : nullptr;
    for (size_t i = 0; objects != nullptr && i < objects->size(); i++) {
        if (const auto timeline = (*objects)[i].at_path("director.timeline").value<std::string>()) {
            found.push_back(resolved(scene.parent_path(), from_utf8(*timeline + std::string(ANIM_SUFFIX))));
        }
    }
    return found;
}

// The .keys.toml an .anim.toml is made from; none for one made from a clip.
std::vector<fs::path>
anim_keys(const fs::path& anim) {
    std::string why;
    const std::optional<toml::table> table = parse_file(anim, &why);
    const std::optional<std::string> keys = table ? (*table)["source"].value<std::string>() : std::nullopt;
    return keys ? std::vector{resolved(anim.parent_path(), from_utf8(*keys))} : std::vector<fs::path>();
}

// A link the scan makes: each asset of kind `named` lists, in `links`, the
// assets of kind `naming` whose files name it, as `names` reads them.
struct Link {
    AssetKind naming;
    AssetKind named;
    std::vector<fs::path> (*names)(const fs::path&);
    std::vector<fs::path> Asset::* links;
};

// The scan's links: a source's imports, an import's scenes, and a timeline's scenes and its keys'.
constexpr std::array LINKS = {
    Link{.naming = AssetKind::Import, .named = AssetKind::Source, .names = &import_source, .links = &Asset::imports},
    Link{.naming = AssetKind::Scene, .named = AssetKind::Import, .names = &scene_meshes, .links = &Asset::used_by},
    Link{
        .naming = AssetKind::Scene, .named = AssetKind::Animation, .names = &scene_timelines, .links = &Asset::used_by},
    Link{.naming = AssetKind::Animation, .named = AssetKind::Keys, .names = &anim_keys, .links = &Asset::used_by},
};

// Each asset of kind `kind`, by its path as told_apart, to its place in `assets`:
// a file named in other letters is found where they are one file.
std::map<std::string, size_t>
indexed(const std::vector<Asset>& assets, AssetKind kind) {
    std::map<std::string, size_t> places;
    for (size_t i = 0; i < assets.size(); i++) {
        if (assets[i].kind == kind) {
            places.emplace(told_apart(assets[i].path), i);
        }
    }
    return places;
}

// Makes `link` between `assets`, in the assets' order, each asset listed once.
void
make_link(std::vector<Asset>& assets, const Link& link) {
    const std::map<std::string, size_t> targets = indexed(assets, link.named);
    for (const Asset& asset : assets) {
        if (asset.kind != link.naming) {
            continue;
        }
        for (const fs::path& target : link.names(asset.path)) {
            const auto found = targets.find(told_apart(target));
            std::vector<fs::path>* links = found == targets.end() ? nullptr : &(assets[found->second].*link.links);
            if (links != nullptr && (links->empty() || links->back() != asset.path)) {
                links->push_back(asset.path);
            }
        }
    }
}

// Every file under `root`, by folder then name; its folders in `folders`, sorted.
std::vector<Asset>
files_under(const fs::path& root, size_t index, std::vector<fs::path>& folders) {
    std::vector<Asset> found;
    std::error_code error;
    for (fs::recursive_directory_iterator it(root, fs::directory_options::skip_permission_denied, error), end;
         !error && it != end; it.increment(error)) {
        if (hidden(it->path())) {
            it.disable_recursion_pending();
        } else if (it->is_directory(error)) {
            folders.push_back(it->path().lexically_normal());
        } else if (it->is_regular_file(error)) {
            const fs::path path = it->path().lexically_normal();
            found.push_back({.path = path, .root = index, .kind = kind_of(path), .imports = {}, .used_by = {}});
        }
    }
    std::ranges::sort(folders);
    std::ranges::sort(found, [](const Asset& a, const Asset& b) {
        return std::pair(a.path.parent_path(), a.path.filename()) < std::pair(b.path.parent_path(), b.path.filename());
    });
    return found;
}

// Whether `a` and `b` name one thing in a folder, as its file system tells them apart.
bool
same_name(const fs::path& a, const fs::path& b) {
#if defined(_WIN32)
    return lowered(utf8(a)) == lowered(utf8(b));
#else
    return a == b;
#endif
}

// Where `file` is in `target`: empty for itself, none when it is elsewhere.
std::optional<fs::path>
under(const fs::path& target, const fs::path& file) {
    if (file.empty()) {
        return std::nullopt;
    }
    const fs::path whole = file.lexically_normal();
    auto at = whole.begin();
    for (const fs::path& part : target.lexically_normal()) {
        if (part.empty() || part == ".") { // a slash at its end, or the folder itself
            continue;
        }
        if (at == whole.end() || !same_name(part, *at)) {
            return std::nullopt;
        }
        ++at;
    }
    fs::path rest;
    for (; at != whole.end(); ++at) {
        rest /= *at;
    }
    return rest;
}

} // namespace

bool
opens(AssetKind kind) {
    return kind == AssetKind::Scene || kind == AssetKind::Pack || kind == AssetKind::Recording
           || kind == AssetKind::Source;
}

const char*
kind_name(AssetKind kind) {
    switch (kind) {
        case AssetKind::Scene: return "scene";
        case AssetKind::Import: return "import";
        case AssetKind::Source: return "source";
        case AssetKind::Texture: return "texture";
        case AssetKind::Animation: return "animation";
        case AssetKind::Keys: return "keys";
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
    return source::reads(file) ? AssetKind::Source : AssetKind::Other;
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
        const std::optional<std::string> autana = (*table)[AUTANA_KEY].value<std::string>();
        if (!autana || autana->empty()) {
            *why = std::format("{}: {} must be a string, the version it needs", utf8(absolute), AUTANA_KEY);
            return std::nullopt;
        }
        // "0.1" is reserved for the version a project needs, and is no folder.
        if (is_git_address(*autana)) {
            project.autana_address = read_address(*autana);
        } else if (autana->find_first_not_of("0123456789.") != std::string::npos || autana->front() == '.') {
            project.autana = resolved(absolute.parent_path(), from_utf8(*autana));
        }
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
    const toml::table table{{NAME_KEY, project.name}, {ROOTS_KEY, std::move(roots)}};
    std::ostringstream text;
    text << table;
    std::vector<std::string> lines;
    std::istringstream split(text.str());
    for (std::string line; std::getline(split, line);) {
        lines.push_back(line);
    }
    if (std::error_code error; !write_lines(absolute, lines, &error)) {
        *why = failure("Not saved", error, absolute);
        return false;
    }
    return true;
}

bool
drop_autana(const fs::path& file, std::string* why) {
    const std::optional<toml::table> table = parse_file(file, why);
    if (!table) {
        return false;
    }
    const auto found = table->find(AUTANA_KEY);
    if (found == table->end()) {
        return true;
    }
    const auto first = found->first.source().begin.line;
    const auto last = std::max(first, found->second.source().end.line);
    const std::string text = read_text(file);
    std::string kept;
    toml::source_index number = 0;
    for (size_t at = 0; at < text.size();) {
        const size_t end = std::min(text.find('\n', at), text.size() - 1) + 1;
        ++number;
        if (number < first || number > last) {
            kept += text.substr(at, end - at);
        }
        at = end;
    }
    if (!write_text(file, kept)) {
        *why = std::format("cannot write {}", utf8(file));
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
    fs::path file = config / UNTITLED_DIR / folder_tag(folder) / PROJECT_FILE;
    std::string why;
    std::error_code error;
    // Kept before by the folder's path as spelled, before folder_tag(): moved
    // once; opened where it is while it cannot be, the move tried again later.
    if (const fs::path before = config / UNTITLED_DIR / path_tag(utf8(folder));
        before != file.parent_path() && !fs::exists(file, error) && fs::exists(before / PROJECT_FILE, error)) {
        fs::rename(before, file.parent_path(), error);
        if (error) {
            log::warn(std::format("cannot move {} to {}: {}", utf8(before), utf8(file.parent_path()), error.message()));
            file = before / PROJECT_FILE;
        }
    }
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
    return std::ranges::any_of(project.roots, [&path](const fs::path& root) { return within(root, path); });
}

fs::path
resolved(const fs::path& file) {
    std::error_code error;
    const fs::path found = fs::weakly_canonical(file, error);
    return error ? file.lexically_normal() : found;
}

bool
within(const fs::path& target, const fs::path& file) {
    return under(target, file).has_value();
}

fs::path
moved(const fs::path& file, const Renamed& renamed) {
    const std::optional<fs::path> rest = under(renamed.from, file);
    if (!rest) {
        return file;
    }
    return rest->empty() ? renamed.to : renamed.to / *rest;
}

std::vector<fs::path>
users(const std::vector<Asset>& assets, const fs::path& target) {
    std::set<fs::path> found;
    for (const Asset& asset : assets) {
        if (!within(target, asset.path)) {
            continue;
        }
        for (const std::vector<fs::path>* naming : {&asset.imports, &asset.used_by}) {
            std::ranges::copy_if(*naming, std::inserter(found, found.end()),
                                 [&target](const fs::path& user) { return !within(target, user); });
        }
    }
    return {found.begin(), found.end()};
}

std::vector<Asset>
scan(const Project& project, std::vector<std::vector<fs::path>>* folders) {
    std::vector<Asset> assets;
    std::vector<std::vector<fs::path>> under(project.roots.size());
    for (size_t i = 0; i < project.roots.size(); i++) {
        std::vector<Asset> found = files_under(project.roots[i], i, under[i]);
        assets.insert(assets.end(), std::make_move_iterator(found.begin()), std::make_move_iterator(found.end()));
    }
    for (const Link& link : LINKS) {
        make_link(assets, link);
    }
    if (folders != nullptr) {
        *folders = std::move(under);
    }
    return assets;
}

std::vector<fs::path>
scene_imports(const fs::path& scene) {
    return scene_meshes(scene);
}

std::vector<DrawnMesh>
drawn_meshes(const fs::path& scene) {
    std::vector<DrawnMesh> drawn;
    for (const Rendered& each : scene_renderers(scene)) {
        for (fs::path& source : import_source(each.import)) {
            drawn.push_back({.object = each.object, .source = drawn_file(std::move(source))});
        }
    }
    return drawn;
}

} // namespace loupe::project
