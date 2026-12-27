// Projects: a loupe.project.toml read (relative roots, a root outside its
// folder, the checkout) and refused (an unknown key, a missing root, a wrong
// type); every kind from its file name; a scan's order, a source linked to
// the imports that name it, and an import to the scenes that use it; an
// untitled project kept in the settings folder; Save Project As; and the
// checkout a project names running autana's tools.
#include <algorithm>
#include <cstdio>
#include <filesystem>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/project.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;
using loupe::project::AssetKind;

namespace {

constexpr const char TEST[] = "project_test";
constexpr loupe::test::Checks check{TEST};

void
put(const fs::path& file, const std::string& text) {
    fs::create_directories(file.parent_path());
    loupe::test::write_file(file, text);
}

bool
same(const fs::path& a, const fs::path& b) {
    std::error_code error;
    return fs::equivalent(a, b, error);
}

// The project file `text` at `file`, read: none, with `why`, when refused.
std::optional<loupe::project::Project>
read(const fs::path& file, const std::string& text, std::string* why) {
    put(file, text);
    return loupe::project::read_project(file, why);
}

bool
kinds() {
    const std::vector<std::pair<const char*, AssetKind>> named = {
        {"a.scene.toml", AssetKind::Scene},
        {"a.import.toml", AssetKind::Import},
        {"a.fbx", AssetKind::Source},
        {"a.obj", AssetKind::Source},
        {"a.glb", AssetKind::Source},
        {"a.gltf", AssetKind::Source},
        {"a.blend", AssetKind::Source},
        {"a.png", AssetKind::Texture},
        {"A.PNG", AssetKind::Texture},
        {"a.jpg", AssetKind::Texture},
        {"a.textures.toml", AssetKind::Texture},
        {"a.anim.toml", AssetKind::Animation},
        {"a.keys.toml", AssetKind::Animation},
        {"a.probes.toml", AssetKind::Probes},
        {"a.apak", AssetKind::Pack},
        {"a.framerec", AssetKind::Recording},
        {"a.toml", AssetKind::Other},
        {"a.mtl", AssetKind::Other},
        {"scene.toml", AssetKind::Other},
        {"loupe.project.toml", AssetKind::Other},
        {"README.md", AssetKind::Other},
    };
    bool ok = true;
    for (const auto& [name, kind] : named) {
        ok &= check(loupe::project::kind_of(fs::path("x") / name) == kind,
                    std::string(name) + " is " + loupe::project::kind_name(kind));
        const bool opens = kind == AssetKind::Scene || kind == AssetKind::Pack || kind == AssetKind::Recording
                           || kind == AssetKind::Source;
        ok &= check(loupe::project::opens(kind) == opens,
                    std::string(name) + (opens ? " opens on a double-click" : " only selects"));
    }
    return ok;
}

bool
parsing(const fs::path& out) {
    bool ok = true;
    const fs::path file = out / "here" / "loupe.project.toml";
    fs::create_directories(out / "here" / "assets");
    fs::create_directories(out / "outside");
    fs::create_directories(out / "checkout");
    std::string why;
    const std::optional<loupe::project::Project> read_back =
        read(file, "name = \"demo\"\nroots = [\"assets\", \"../outside\"]\nautana = \"../checkout\"\n", &why);
    ok &= check(read_back.has_value(), "a project reads: " + why);
    if (read_back) {
        ok &= check(read_back->name == "demo" && read_back->file == file, "its name and file");
        ok &= check(read_back->roots.size() == 2 && same(read_back->roots[0], out / "here" / "assets")
                        && same(read_back->roots[1], out / "outside") && read_back->roots[1].is_absolute(),
                    "its roots, relative to the file, one outside its folder");
        ok &= check(same(read_back->autana, out / "checkout"), "its checkout, relative to the file");
    }
    const std::string named = "# mine\r\nname = \"demo\"\r\nautana = \"../checkout\" # old\r\nroots = [\"assets\"]\r\n";
    loupe::test::write_file(file, named);
    ok &= check(loupe::project::drop_autana(file, &why)
                    && loupe::test::read_file(file) == "# mine\r\nname = \"demo\"\r\nroots = [\"assets\"]\r\n",
                "dropping its autana takes that line alone: " + why);
    const auto versioned = read(file, "name = \"demo\"\nroots = [\"assets\"]\nautana = \"0.1\"\n", &why);
    ok &= check(versioned && versioned->autana.empty() && versioned->autana_version == "0.1",
                "a version is no folder: " + why);
    ok &= check(versioned && loupe::project::write_project(*versioned, file, &why)
                    && loupe::test::read_file(file).find("autana = '0.1'") != std::string::npos,
                "and is written back: " + loupe::test::read_file(file));
    const std::optional<loupe::project::Project> pinned = read(file, "name = \"demo\"\nroots = [\"assets\"]\n", &why);
    ok &= check(pinned && pinned->autana.empty(), "without autana, the pinned checkout");

    why.clear();
    ok &= check(!read(file, "name = \"demo\"\nroots = [\"assets\"]\ncolour = 3\n", &why)
                    && why.find("colour") != std::string::npos,
                "an unknown key is refused by name: " + why);
    why.clear();
    ok &= check(!read(file, "name = \"demo\"\nroots = [\"assets\", \"gone\"]\n", &why)
                    && why.find("gone") != std::string::npos,
                "a missing root is refused by name: " + why);
    why.clear();
    ok &= check(!read(file, "name = \"demo\"\nroots = \"assets\"\n", &why) && why.find("roots") != std::string::npos,
                "roots must be a list: " + why);
    why.clear();
    ok &= check(!read(file, "roots = [\"assets\"]\n", &why) && why.find("name") != std::string::npos,
                "a project needs a name: " + why);
    why.clear();
    const auto gone = read(file, "name = \"demo\"\nroots = [\"assets\"]\nautana = \"nowhere\"\n", &why);
    ok &= check(gone && loupe::same_folder(gone->autana, out / "here" / "nowhere"),
                "a missing checkout does not keep the project from opening: " + why);
    ok &= check(!read(file, "name = \"demo\"\nroots = [\"assets\"]\nautana = 3\n", &why)
                    && why.find("autana") != std::string::npos,
                "an autana that is no string is refused: " + why);
    why.clear();
    ok &=
        check(!read(file, "name = \"demo\"\nroots = [\n", &why) && !why.empty(), "a file that does not parse: " + why);
    why.clear();
    ok &= check(!loupe::project::read_project(out / "no" / "loupe.project.toml", &why) && !why.empty(),
                "a file that is not there: " + why);
    return ok;
}

bool
scanning(const fs::path& out) {
    const fs::path assets = out / "scan" / "assets";
    const fs::path outside = out / "scan" / "outside";
    put(assets / "b" / "town.scene.toml",
        "[[objects]]\nname = \"m\"\n[objects.mesh_renderer]\nmesh = \"../a/mesh.import.toml\"\n"
        "[[objects]]\nname = \"s\"\n[objects.skinned_renderer]\nmesh = \"../a/far.import.toml\"\n");
    put(assets / "b" / "village.scene.toml",
        "[[objects]]\nname = \"m\"\n[objects.mesh_renderer]\nmesh = \"../a/mesh.import.toml\"\n"
        "[[objects]]\nname = \"again\"\n[objects.mesh_renderer]\nmesh = \"../a/mesh.import.toml\"\n");
    put(assets / "b" / "broken.scene.toml", "[[objects\n");
    put(assets / "b" / "far.glb", "");
    put(assets / "a" / "mesh.obj", "");
    put(assets / "a" / "mesh.import.toml", "[source]\npath = \"mesh.obj\"\ncredit = \"x\"\n");
    put(assets / "a" / "far.import.toml", "[source]\npath = \"../b/far.glb\"\n");
    put(assets / "a" / "mesh_lite.import.toml", "[source]\npath = \"mesh.obj\"\n");
    put(assets / "a" / "broken.import.toml", "[source\n");
    put(assets / "a" / "Wall.png", "");
    put(assets / "top.apak", "");
    put(outside / "run.framerec", "");
    put(assets / ".git" / "HEAD", "");
    put(assets / "b" / ".hidden.apak", "");
    const loupe::project::Project project = {.file = out / "scan" / "loupe.project.toml",
                                             .name = "scan",
                                             .roots = {assets, outside},
                                             .autana = {},
                                             .autana_version = {}};

    const std::vector<loupe::project::Asset> assets_found = loupe::project::scan(project);
    std::vector<fs::path> paths;
    paths.reserve(assets_found.size());
    for (const loupe::project::Asset& asset : assets_found) {
        paths.push_back(asset.path);
    }
    const std::vector<fs::path> expected = {
        assets / "top.apak",
        assets / "a" / "Wall.png",
        assets / "a" / "broken.import.toml",
        assets / "a" / "far.import.toml",
        assets / "a" / "mesh.import.toml",
        assets / "a" / "mesh.obj",
        assets / "a" / "mesh_lite.import.toml",
        assets / "b" / "broken.scene.toml",
        assets / "b" / "far.glb",
        assets / "b" / "town.scene.toml",
        assets / "b" / "village.scene.toml",
        outside / "run.framerec",
    };
    bool ok = check(
        paths.size() == expected.size()
            && std::ranges::equal(paths, expected,
                                  [](const fs::path& a, const fs::path& b) { return same(a, b) && a.is_absolute(); }),
        "every file but the hidden ones, root by root, by folder then name");
    const auto find = [&assets_found](const fs::path& path) {
        return std::ranges::find_if(assets_found,
                                    [&path](const loupe::project::Asset& asset) { return same(asset.path, path); });
    };
    const auto mesh = find(assets / "a" / "mesh.obj");
    ok &= check(mesh != assets_found.end() && mesh->kind == AssetKind::Source && mesh->imports.size() == 2
                    && same(mesh->imports[0], assets / "a" / "mesh.import.toml")
                    && same(mesh->imports[1], assets / "a" / "mesh_lite.import.toml"),
                "a source lists every import that names it, by path");
    const auto import = find(assets / "a" / "mesh.import.toml");
    ok &= check(import != assets_found.end() && import->used_by.size() == 2
                    && same(import->used_by[0], assets / "b" / "town.scene.toml")
                    && same(import->used_by[1], assets / "b" / "village.scene.toml"),
                "an import lists each scene whose mesh renderers name it once, by path");
    const auto skinned = find(assets / "a" / "far.import.toml");
    ok &= check(skinned != assets_found.end() && skinned->used_by.size() == 1
                    && same(skinned->used_by[0], assets / "b" / "town.scene.toml"),
                "and those whose skinned renderers do");
    const auto lite = find(assets / "a" / "mesh_lite.import.toml");
    ok &= check(lite != assets_found.end() && lite->used_by.empty(), "an import no scene names is used by none");
    const auto far = find(assets / "b" / "far.glb");
    ok &= check(far != assets_found.end() && far->imports.size() == 1
                    && same(far->imports[0], assets / "a" / "far.import.toml"),
                "an import names its source from its own folder");
    const auto run = find(outside / "run.framerec");
    ok &= check(run != assets_found.end() && run->root == 1 && run->kind == AssetKind::Recording,
                "an asset knows its root");
    ok &= check(loupe::project::contains(project, assets / "b" / "town.scene.toml")
                    && !loupe::project::contains(project, out / "scan" / "elsewhere.apak"),
                "contains: under a root or not");
    return ok;
}

bool
untitled(const fs::path& out) {
    const fs::path config = out / "config";
    const fs::path folder = out / "lone";
    const fs::path scene = folder / "lone.scene.toml";
    put(scene, "");
    const loupe::project::Project project = loupe::project::untitled(config, scene);
    bool ok = check(!project.file.empty() && same(project.file.parent_path().parent_path(), config / "projects")
                        && project.file.filename() == loupe::project::PROJECT_FILE && fs::is_regular_file(project.file),
                    "an untitled project is kept in <config>/projects/<id>/");
    ok &= check(project.name == "lone" && project.roots.size() == 1 && same(project.roots[0], folder),
                "named after its file's folder, its one root");
    ok &= check(std::distance(fs::directory_iterator(folder), fs::directory_iterator()) == 1,
                "nothing is written beside the file");
    ok &= check(loupe::project::untitled(config, folder / "other.apak").file == project.file,
                "another file of the folder opens the same project");
    std::string why;
    const std::optional<loupe::project::Project> read_back = loupe::project::read_project(project.file, &why);
    ok &= check(read_back && read_back->name == project.name && read_back->roots.size() == 1
                    && same(read_back->roots[0], folder),
                "it reads back: " + why);
    // An edit to the kept file, here a checkout, survives the folder opening again.
    const std::string edited = loupe::test::read_file(project.file) + "autana = '" + loupe::utf8(config) + "'\n";
    loupe::test::write_file(project.file, edited);
    ok &= check(same(loupe::project::untitled(config, scene).autana, config)
                    && loupe::test::read_file(project.file) == edited,
                "its own edits are kept when it opens again");
    const loupe::project::Project in_memory = loupe::project::untitled({}, scene);
    ok &= check(in_memory.file.empty() && in_memory.roots.size() == 1 && same(in_memory.roots[0], folder),
                "without a config folder, in memory alone");

    // Save Project As: the roots still name the same folders from the new file.
    const fs::path moved = out / "saved" / "deep" / "loupe.project.toml";
    ok &= check(loupe::project::write_project(project, moved, &why), "saved as: " + why);
    const std::optional<loupe::project::Project> saved = loupe::project::read_project(moved, &why);
    ok &=
        check(saved && saved->roots.size() == 1 && same(saved->roots[0], folder), "saved as, its roots follow: " + why);
    loupe::project::Project naming = project;
    naming.autana = config;
    ok &= check(loupe::project::write_project(naming, moved, &why)
                    && loupe::test::read_file(moved).find("autana") == std::string::npos,
                "a folder of this disk is never written into a project file");
    return ok;
}

// An untitled project kept before its id was folder_tag()'s, by its folder's
// path as spelled: it opens with its own edits and is moved, once, to the id.
// On Linux the two ids are one, so this proves the move on Windows alone.
bool
untitled_kept_before(const fs::path& out) {
    const fs::path config = out / "before" / "config";
    const fs::path folder = fs::absolute(out / "before" / "Lone").lexically_normal();
    const fs::path scene = folder / "lone.scene.toml";
    put(scene, "");
    const fs::path before = config / "projects" / loupe::path_tag(loupe::utf8(folder));
    put(before / loupe::project::PROJECT_FILE, "name = 'kept'\nroots = ['" + loupe::utf8(folder) + "']\n");
    const loupe::project::Project opened = loupe::project::untitled(config, scene);
    const fs::path id = config / "projects" / loupe::folder_tag(folder);
    bool ok = check(opened.name == "kept" && same(opened.file, id / loupe::project::PROJECT_FILE)
                        && (same(before, id) || !fs::exists(before)),
                    "kept before by its path as spelled: opened with its edits, moved to its folder's id: "
                        + loupe::utf8(opened.file));
    // Where it cannot move (its id's folder there, not empty), it opens where it is.
    const fs::path stuck_folder = fs::absolute(out / "before" / "Stuck").lexically_normal();
    put(stuck_folder / "stuck.scene.toml", "");
    const fs::path stuck = config / "projects" / loupe::path_tag(loupe::utf8(stuck_folder));
    const fs::path stuck_id = config / "projects" / loupe::folder_tag(stuck_folder);
    put(stuck / loupe::project::PROJECT_FILE, "name = 'stuck'\nroots = ['" + loupe::utf8(stuck_folder) + "']\n");
    put(stuck_id / "in_the_way", "");
    const loupe::project::Project held = loupe::project::untitled(config, stuck_folder / "stuck.scene.toml");
    ok &= check(held.name == "stuck",
                "one that cannot move opens where it is, its edits kept: " + loupe::utf8(held.file));
    return ok;
}

// A project's checkout runs autana's tools: a stand-in tool there answers.
bool
checkout(const fs::path& out) {
    const fs::path fake = out / "fake_autana";
    put(fake / "launcher" / "tools" / "hello.py", "print('from the project checkout')\n");
    std::string why;
    loupe::set_tool_checkout(fake);
    const std::optional<std::string> said = loupe::autana_tool("hello.py", {}, out / "hello.log", &why);
    bool ok = check(said == "from the project checkout", "a project's checkout runs the tools: " + why);
    loupe::set_tool_checkout({});
    ok &= check(loupe::tool_checkout() == loupe::packages::bundled_folder(), "no checkout given: the bundled autana");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT_DIR\n", TEST);
        return 2;
    }
    const fs::path out = fs::absolute(argv[1]);
    fs::remove_all(out);
    bool ok = kinds();
    ok &= parsing(out);
    ok &= scanning(out);
    ok &= untitled(out);
    ok &= untitled_kept_before(out);
    ok &= checkout(out);
    return ok ? 0 : 1;
}
