#include "project/mesh_bake.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <format>
#include <map>
#include <optional>
#include <set>
#include <system_error>
#include <toml++/toml.hpp>
#include <utility>
#include <vector>

#include "log/log.hpp"
#include "pack.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/demos.hpp"
#include "project/new_import.hpp"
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
    for (fs::path& each : materials_of(source)) {
        made.inputs.push_back(std::move(each));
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
    std::string line = file_stamp(mesh);
    if (!rename_retried(mesh, made.mesh, error)) {
        *why = std::format("cannot write {}: {}", utf8(made.mesh), error.message());
        return std::nullopt;
    }
    return line;
}

// Why `made` is not made unasked: another import in its folder writes the same
// mesh, which would go over that one's. Empty for none.
std::string
contested(const Made& made) {
    const fs::path& import = made.inputs.front();
    for (const fs::path& other : imports_in(import.parent_path())) {
        if (told_apart(other) == told_apart(import)) {
            continue;
        }
        for (const std::string& name : mesh_names(other)) {
            const fs::path mesh = import.parent_path() / from_utf8(name + std::string(BUNDLE_SUFFIX));
            if (told_apart(mesh) == told_apart(made.mesh)) {
                return clash(made, {.name = name, .mesh = mesh, .inputs = {other}});
            }
        }
    }
    return "";
}

// What came of one mesh, and whether one is there to draw, made before or now.
struct Followed {
    bool there = false;
    Imported imported;
};

// Makes `made` unless it is the one last made from the same files by the same
// importer, as `folder` keeps for each mesh.
Followed
follow(const Made& made, const Importer& importer, const fs::path& folder, const std::stop_token& stop) {
    const fs::path kept = folder / path_tag(told_apart(made.inputs.front()) + '\n' + made.name);
    std::vector<std::string> now = {importer.line};
    for (const fs::path& input : made.inputs) {
        now.push_back(file_stamp(input) + " " + told_apart(input));
    }
    now.push_back(file_stamp(made.mesh));
    std::error_code error;
    const bool there = fs::is_regular_file(made.mesh, error);
    if (there && read_lines(kept / MADE_FROM) == now) {
        return {.there = true, .imported = {}};
    }
    log::info(std::format("importing {}", utf8(made.inputs[1].filename())));
    std::string why;
    if (const std::optional<std::string> line = make(made, importer, kept, &why, stop)) {
        now.back() = *line;
        write_lines(kept / MADE_FROM, now);
        return {.there = true, .imported = {.made = true, .why = {}}};
    }
    return {.there = there && !stop.stop_requested(), .imported = {.made = false, .why = why}};
}

// The variants of `import`, as its file names them; one without a name for an
// import of none. None, with `why` set, when it does not parse.
std::optional<std::vector<std::string>>
variants_of(const fs::path& import, std::string* why) {
    const std::optional<toml::table> table = parse_file(import, why);
    if (!table) {
        return std::nullopt;
    }
    std::vector<std::string> names;
    const toml::array* variants = (*table)["variants"].as_array();
    for (size_t i = 0; variants != nullptr && i < variants->size(); i++) {
        names.push_back((*variants)[i].at_path("name").value_or(std::string()));
    }
    return names.empty() ? std::vector{std::string()} : names;
}

} // namespace

bool
locked(const fs::path& file) {
    return in_checkout(file) || !demos_around(file).empty();
}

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
        const Followed done = follow(made, importer, folder, stop);
        if (!done.there) {
            *why = done.imported.why;
        } else if (!done.imported.why.empty()) {
            log::warn(
                std::format("{} is as it was last imported: {}", utf8(made.inputs[1].filename()), done.imported.why));
        }
        return done.there;
    });
}

Imported
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the import, the checkout, then the logs' folder.
make_import(const fs::path& import, const fs::path& checkout, const fs::path& folder, const std::stop_token& stop) {
    Imported all;
    const std::optional<std::vector<std::string>> variants = variants_of(import, &all.why);
    if (!variants) {
        return all;
    }
    const Importer importer = importer_of(checkout, folder);
    for (const std::string& variant : *variants) {
        const std::optional<Made> made = made_by({.import = resolved(import), .variant = variant});
        if (!made) {
            all.why = std::format("{} names no source, or no mesh to make of it", utf8(import.filename()));
            return all;
        }
        std::error_code error;
        if (!variant.empty() && !fs::is_regular_file(made->mesh, error)) {
            continue;
        }
        if (std::string both = contested(*made); !both.empty()) {
            all.why = std::move(both);
            continue;
        }
        const Imported one = follow(*made, importer, folder, stop).imported;
        all.made |= one.made;
        if (!one.why.empty()) {
            all.why = one.why;
        }
    }
    return all;
}

} // namespace loupe::project
