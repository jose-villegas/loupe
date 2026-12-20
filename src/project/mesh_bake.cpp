#include "project/mesh_bake.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <format>
#include <map>
#include <optional>
#include <set>
#include <sstream>
#include <system_error>
#include <toml++/toml.hpp>
#include <vector>

#include "log/log.hpp"
#include "pack.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/demos.hpp"
#include "project/project.hpp"
#include "project/toml_file.hpp"
#include "scratch.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr std::string_view BUNDLE_SUFFIX = ".bundle";
// What a mesh was last made from, and as what, in its folder of the logs.
constexpr const char MADE_FROM[] = "made-from";
constexpr const char IMPORT_LOG[] = "mesh_import.log";
// A mesh being made is in a hidden folder beside its import, which no scan or watch reads.
constexpr const char MAKING[] = ".loupe-import-";
// One this old is no import still running.
constexpr auto LEFT_AFTER = std::chrono::hours(24);
constexpr std::array<std::string_view, 2> RENDERERS = {"mesh_renderer", "skinned_renderer"};

// A mesh a scene draws: its import, and the variant of it, empty for one without.
struct Drawn {
    fs::path import;
    std::string variant;
    auto operator<=>(const Drawn&) const = default;
};

// One mesh to be made: its name, its file beside its import, and the files it is
// made from: the import, its source, and the materials and textures an .obj names.
struct Made {
    std::string name;
    fs::path mesh;
    std::vector<fs::path> inputs;
};

// Whether `file` lies in an autana checkout, whose meshes its bake cache holds.
bool
in_checkout(const fs::path& file) {
    std::error_code error;
    for (fs::path folder = file.parent_path();; folder = folder.parent_path()) {
        if (fs::exists(folder / "launcher" / "bakes.lock", error)) {
            return true;
        }
        if (folder == folder.parent_path()) { // a drive's root, looked in too
            return false;
        }
    }
}

// `name` as autana reads a material file: each byte a character, \ a /.
fs::path
texture_path(const std::string& name) {
    std::string text;
    for (const char c : name) {
        const auto byte = static_cast<unsigned char>(c);
        if (byte < 0x80) {
            text += c == '\\' ? '/' : c;
        } else {
            text += static_cast<char>(0xC0 | (byte >> 6));
            text += static_cast<char>(0x80 | (byte & 0x3F));
        }
    }
    return from_utf8(text);
}

// Adds what the .obj `source` is drawn with: the .mtl beside it, and the textures that names.
void
add_materials(const fs::path& source, std::vector<fs::path>& inputs) {
    const fs::path materials = fs::path(source).replace_extension(".mtl");
    inputs.push_back(materials);
    for (const std::string& line : read_lines(materials)) {
        std::istringstream words(line);
        std::string key;
        std::string name;
        if (words >> key >> name && (key == "map_Kd" || key == "map_d")) {
            inputs.push_back(source.parent_path() / texture_path(name));
        }
    }
}

// Whether the lock of an autana checkout, or of the demos, gives the meshes of `file`.
bool
locked(const fs::path& file) {
    return in_checkout(file) || !demos_around(file).empty();
}

// The meshes `scene` draws that its project's own imports make, each once.
// None, with `why` set, when it draws a baked one that is not there: only a
// checkout's bakes make those.
std::optional<std::set<Drawn>>
drawn_by(const fs::path& scene, std::string* why) {
    std::string unread; // the pack tool's to refuse, which says where
    const std::optional<toml::table> table = parse_file(scene, &unread);
    const toml::array* objects = table ? (*table)["objects"].as_array() : nullptr;
    const std::string name = utf8(scene.filename());
    std::set<Drawn> drawn;
    for (size_t i = 0; objects != nullptr && i < objects->size(); i++) {
        const std::string object = (*objects)[i].at_path("name").value_or(std::string());
        for (const std::string_view kind : RENDERERS) {
            const auto renderer = (*objects)[i].at_path(kind);
            const auto import = renderer["mesh"].value<std::string>();
            if (!import) {
                continue;
            }
            if (!renderer["bake"].value_or(false)) {
                // Through any link: an import's mesh lies beside the file itself.
                drawn.insert({.import = resolved(scene.parent_path() / from_utf8(*import)),
                              .variant = renderer["variant"].value_or(std::string())});
                continue;
            }
            const fs::path baked = scene.parent_path()
                                   / from_utf8(name.substr(0, name.size() - SCENE_SUFFIX.size()) + "." + object
                                               + std::string(BUNDLE_SUFFIX));
            std::error_code error;
            if (!locked(scene) && !fs::is_regular_file(baked, error)) {
                *why = std::format("{} has bake = true, and lighting is baked only for scenes in an autana checkout: "
                                   "take it out of {}",
                                   object, name);
                return std::nullopt;
            }
        }
    }
    return drawn;
}

// What makes `drawn`; none for an import that does not parse, which the pack tool refuses.
std::optional<Made>
made_by(const Drawn& drawn) {
    std::string why;
    const std::optional<toml::table> table = parse_file(drawn.import, &why);
    const auto path = table ? (*table)["source"]["path"].value<std::string>() : std::nullopt;
    const auto name = !drawn.variant.empty() ? std::optional(drawn.variant)
                      : table                ? (*table)["output"]["name"].value<std::string>()
                                             : std::nullopt;
    if (!path || !name) {
        return std::nullopt;
    }
    const fs::path folder = drawn.import.parent_path();
    const fs::path source = resolved(folder / from_utf8(*path)); // its materials lie beside the file itself
    Made made = {.name = *name,
                 .mesh = folder / from_utf8(*name + std::string(BUNDLE_SUFFIX)),
                 .inputs = {drawn.import, source}};
    if (lowered(utf8(source.extension())) == ".obj") {
        add_materials(source, made.inputs);
    }
    return made;
}

// `file` as its file system tells it from others: Windows by its letters, not their case.
std::string
told_apart(const fs::path& file) {
#if defined(_WIN32)
    return lowered(utf8(file.lexically_normal()));
#else
    return utf8(file.lexically_normal());
#endif
}

// Why `a` and `b`, which write the same mesh, are not both made: two imports,
// or two variants of one; empty for one drawn twice.
std::string
clash(const Made& a, const Made& b) {
    const bool same = told_apart(a.inputs.front()) == told_apart(b.inputs.front());
    if (same && a.name == b.name) {
        return "";
    }
    return std::format("{} and {} both make {}: give one of them another name",
                       same ? a.name : utf8(a.inputs.front().filename()),
                       same ? b.name : utf8(b.inputs.front().filename()), utf8(b.mesh.filename()));
}

// What `scene` draws is made by, each mesh once; none, with `why` set, for a
// baked mesh that is missing, or two imports that would write the same one.
std::optional<std::vector<Made>>
all_made(const fs::path& scene, std::string* why) {
    const std::optional<std::set<Drawn>> drawn = drawn_by(scene, why);
    if (!drawn) {
        return std::nullopt;
    }
    std::vector<Made> all;
    std::map<std::string, size_t> writing; // in `all`, by the mesh written
    for (const Drawn& each : *drawn) {
        std::optional<Made> made = locked(each.import) ? std::nullopt : made_by(each);
        if (!made) {
            continue;
        }
        const auto [at, first] = writing.try_emplace(told_apart(made->mesh), all.size());
        if (first) {
            all.push_back(std::move(*made));
            continue;
        }
        if (*why = clash(all[at->second], *made); !why->empty()) {
            return std::nullopt;
        }
    }
    return all;
}

// `file` as it stands: its size and time, which change with it, as when an
// older file is copied over a newer.
std::string
stands(const fs::path& file) {
    std::error_code error;
    const auto size = fs::file_size(file, error);
    const fs::file_time_type at = fs::last_write_time(file, error);
    return error ? "none" : std::format("{} {}", size, static_cast<long long>(at.time_since_epoch().count()));
}

// What makes the meshes: a checkout, and the line it stands by.
struct Importer {
    fs::path checkout;
    std::string line;
};

// `checkout`'s importer, its line the folder, and the commit too when it can be
// updated where it is. Git's output goes in `folder`.
Importer
importer_of(const fs::path& checkout, const fs::path& folder) {
    Importer importer = {.checkout = checkout, .line = utf8(checkout)};
    std::error_code error;
    // The bundled one's folder is named by its commit, and one that is no
    // repository of its own would give the commit of the one around it.
    if (!packages::is_bundled(checkout) && fs::exists(checkout / ".git", error)) {
        fs::create_directories(folder, error);
        if (const std::optional<Head> head = head_of(checkout, folder / "checkout.log")) {
            importer.line += " " + head->commit;
        }
    }
    return importer;
}

// Removes the folders in `folder` that a Loupe stopped while making a mesh left there.
void
clear_left(const fs::path& folder) {
    std::error_code error;
    std::vector<fs::path> left;
    for (fs::directory_iterator it(folder, error), end; !error && it != end; it.increment(error)) {
        std::error_code unread;
        const fs::file_time_type at = it->last_write_time(unread);
        if (!unread && utf8(it->path().filename()).starts_with(MAKING)
            && fs::file_time_type::clock::now() - at > LEFT_AFTER) {
            left.push_back(it->path());
        }
    }
    for (const fs::path& each : left) {
        fs::remove_all(each, error);
    }
}

// Makes `made` in a folder of its own and puts it in place whole, so one that
// cannot be made leaves the last as it was. Its log goes in `kept`. The line
// the mesh stands by; none with `why` set.
std::optional<std::string>
make(const Made& made, const Importer& importer, const fs::path& kept, std::string* why, const std::stop_token& stop) {
    const fs::path folder = made.mesh.parent_path();
    clear_left(folder);
    const Scratch making(folder, MAKING);
    if (making.path().empty()) {
        *why = std::format("cannot write in {}", utf8(folder));
        return std::nullopt;
    }
    const fs::path log = making.path() / IMPORT_LOG;
    const bool ok = import_mesh(
        importer.checkout, {.import = made.inputs.front(), .mesh = made.name, .out = making.path()}, log, why, stop);
    std::error_code error;
    fs::create_directories(kept, error);
    fs::copy_file(log, kept / IMPORT_LOG, fs::copy_options::overwrite_existing, error);
    if (!ok) {
        return std::nullopt;
    }
    const fs::path mesh = making.path() / made.mesh.filename();
    std::string line = stands(mesh);
    if (!rename_retried(mesh, made.mesh, error)) {
        *why = std::format("cannot write {}: {}", utf8(made.mesh), error.message());
        return std::nullopt;
    }
    return line;
}

// Makes `made` unless it is the one last made from the same files by the same
// importer, as `kept` says. False, with `why` set, when it cannot be made and
// none is there from before.
bool
follow(const Made& made, const Importer& importer, const fs::path& kept, std::string* why,
       const std::stop_token& stop) {
    std::vector<std::string> now = {importer.line};
    for (const fs::path& input : made.inputs) {
        now.push_back(stands(input) + " " + told_apart(input));
    }
    now.push_back(stands(made.mesh));
    std::error_code error;
    const bool there = fs::is_regular_file(made.mesh, error);
    if (there && read_lines(kept / MADE_FROM) == now) {
        return true;
    }
    const std::string source = utf8(made.inputs[1].filename());
    log::info(std::format("importing {}", source));
    std::string failed;
    if (const std::optional<std::string> line = make(made, importer, kept, &failed, stop)) {
        now.back() = *line;
        write_lines(kept / MADE_FROM, now);
        return true;
    }
    if (stop.stop_requested() || !there) {
        *why = failed;
        return false;
    }
    log::warn(std::format("{} is as it was last imported: {}", source, failed));
    return true;
}

} // namespace

bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the scene, the checkout, then the logs' folder.
make_meshes(const fs::path& scene, const fs::path& checkout, const fs::path& folder, std::string* why,
            const std::stop_token& stop) {
    const std::optional<std::vector<Made>> all = all_made(scene, why);
    if (!all) {
        return false;
    }
    if (all->empty()) {
        return true;
    }
    const Importer importer = importer_of(checkout, folder);
    return std::ranges::all_of(*all, [&](const Made& made) {
        const fs::path kept = folder / path_tag(told_apart(made.inputs.front()) + '\n' + made.name);
        return follow(made, importer, kept, why, stop);
    });
}

} // namespace loupe::project
