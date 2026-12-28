// Projects: a loupe.project.toml read (relative roots, a root outside its
// folder, the checkout) and refused (an unknown key, a missing root, a wrong
// type); every kind from its file name; a scan's order, a source linked to
// the imports that name it, and an import to the scenes that use it; an
// untitled project kept in the settings folder; Save Project As; and the
// checkout a project names running autana's tools; a new project and a new scene
// made, and neither written over.
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <memory>
#include <string>
#include <thread>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "editor/doc.hpp"
#include "editor/file_edit.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/authoring.hpp"
#include "project/file_ops.hpp"
#include "project/new_import.hpp"
#include "project/project.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;
using loupe::project::AssetKind;
using loupe::test::put;

namespace {

constexpr const char TEST[] = "project_test";
constexpr loupe::test::Checks check{TEST};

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
    const std::string mixed = "name = \"demo\"\r\nautana = \"../checkout\"\nroots = [\"assets\"]\n# last, no line end";
    loupe::test::write_file(file, mixed);
    ok &= check(loupe::project::drop_autana(file, &why)
                    && loupe::test::read_file(file) == "name = \"demo\"\r\nroots = [\"assets\"]\n# last, no line end",
                "each other line keeps the end it had: " + why);
    const auto versioned = read(file, "name = \"demo\"\nroots = [\"assets\"]\nautana = \"0.1\"\n", &why);
    ok &= check(versioned && versioned->autana.empty(), "a version is no folder: " + why);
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
    const loupe::project::Project project = {
        .file = out / "scan" / "loupe.project.toml", .name = "scan", .roots = {assets, outside}, .autana = {}};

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

// A new project reads back, its folder its root, and is never written over.
bool
new_project(const fs::path& out) {
    const fs::path folder = out / "authoring" / "My project";
    std::string why;
    const std::optional<fs::path> file = loupe::project::create_project(folder, "My project", &why);
    bool ok = check(file && same(*file, folder / loupe::project::PROJECT_FILE), "a new project is made: " + why);
    if (!ok || !file) {
        return false;
    }
    const std::optional<loupe::project::Project> read = loupe::project::read_project(*file, &why);
    ok &= check(read && read->name == "My project" && read->roots.size() == 1 && same(read->roots[0], folder),
                "it reads back, its folder its one root: " + why);

    why.clear();
    ok &= check(!loupe::project::create_project(folder, "Other", &why)
                    && why.find("already holds a project") != std::string::npos,
                "a folder that holds a project is refused: " + why);
    const std::optional<loupe::project::Project> kept = loupe::project::read_project(*file, &why);
    ok &= check(kept && kept->name == "My project", "and its project is kept: " + why);

    const fs::path in_the_way = out / "authoring" / "a file";
    put(in_the_way, "kept");
    why.clear();
    ok &= check(!loupe::project::create_project(in_the_way, "a file", &why) && !why.empty(),
                "a file where the folder goes is refused: " + why);

    ok &= check(loupe::project::folder_name_refused("My project").empty(), "a name with a space is taken");
    for (const char* name :
         {"", "a/b", "a\\b", "a:b", "a\tb", ".hidden", "ends.", " lead", "trail ", "nul", "COM1.old"}) {
        ok &= check(!loupe::project::folder_name_refused(name).empty(), std::string("refused as a folder: ") + name);
    }
    return ok;
}

// A new scene holds one camera, draws nothing, and is never written over; a
// scene with a renderer draws.
bool
new_scene(const fs::path& out) {
    const fs::path folder = out / "authoring" / "scenes";
    std::string why;
    const std::optional<fs::path> file = loupe::project::create_scene(folder, "main", &why);
    bool ok = check(file && same(*file, folder / "main.scene.toml"), "a new scene is made: " + why);
    if (!ok || !file) {
        return false;
    }
    std::optional<loupe::project::Outline> outline = loupe::project::read_outline(*file, &why);
    ok &= check(outline && !outline->draws && outline->objects.size() == 1 && outline->objects[0].name == "camera"
                    && outline->objects[0].kind == "camera",
                "it holds one camera and draws no mesh: " + why);
    why.clear();
    ok &=
        check(!loupe::project::create_scene(folder, "main", &why) && why.find("is there already") != std::string::npos,
              "a scene there already is refused: " + why);
    for (const char* name : {"", "2nd", "two words", "a-b", "abcdefghijklmnopqrstuvwxyz_12345", "con"}) {
        ok &= check(!loupe::project::create_scene(folder, name, &why), std::string("refused as a scene: ") + name);
    }
    ok &= check(loupe::project::is_identifier("abcdefghijklmnopqrstuvwxyz_1234"), "31 characters name a scene");

    const fs::path drawn = folder / "drawn.scene.toml";
    put(drawn, "[[objects]]\nname = 'room'\n[[objects]]\nname = 'box'\nparent = 'room'\n"
               "[objects.mesh_renderer]\nmesh = 'box.import.toml'\n");
    outline = loupe::project::read_outline(drawn, &why);
    ok &= check(outline && outline->draws && outline->objects.size() == 2 && outline->objects[1].parent == "room",
                "a scene with a renderer draws, its objects in order: " + why);
    ok &= check(loupe::project::baked_object(drawn).empty(), "none of it baked");
    put(folder / "baked.scene.toml", "[[objects]]\nname = 'a'\n[[objects]]\nname = 'wall'\n"
                                     "[objects.mesh_renderer]\nmesh = 'b.import.toml'\nbake = true\n");
    ok &= check(loupe::project::baked_object(folder / "baked.scene.toml") == "wall", "a baked object is named");
    const fs::path broken = folder / "broken.scene.toml";
    put(broken, "[[objects]\n");
    why.clear();
    ok &= check(!loupe::project::read_outline(broken, &why) && !why.empty(), "one that does not parse says why");
    return ok;
}

// What loses a file or a folder renamed or deleted: what names it from outside.
bool
users(const fs::path& out) {
    const fs::path root = out / "users" / "root";
    put(root / "town.scene.toml",
        "[[objects]]\nname = \"m\"\n[objects.mesh_renderer]\nmesh = \"meshes/a.import.toml\"\n"
        "[[objects]]\nname = \"d\"\n[objects.director]\ntimeline = \"moves/walk\"\n");
    put(root / "meshes" / "a.import.toml", "[source]\npath = \"a.obj\"\n");
    put(root / "meshes" / "a.obj", "");
    put(root / "moves" / "walk.anim.toml", "source = \"walk.keys.toml\"\n");
    put(root / "moves" / "walk.keys.toml", "");
    const loupe::project::Project project{.file = {}, .name = "users", .roots = {root}, .autana = {}};
    const std::vector<loupe::project::Asset> assets = loupe::project::scan(project);
    const auto only = [&assets](const fs::path& target, const fs::path& user) {
        const std::vector<fs::path> found = loupe::project::users(assets, target);
        return found.size() == 1 && same(found[0], user);
    };
    const fs::path scene = root / "town.scene.toml";
    bool ok = check(only(root / "meshes" / "a.obj", root / "meshes" / "a.import.toml"), "a source's import");
    ok &= check(only(root / "meshes", scene), "a folder of meshes is named by the scene, not by the import in it");
    ok &= check(only(root / "moves" / "walk.anim.toml", scene), "a timeline is named by the scene that plays it");
    ok &= check(only(root / "moves" / "walk.keys.toml", root / "moves" / "walk.anim.toml"), "keys by their timeline");
    ok &= check(loupe::project::users(assets, scene).empty(), "nothing names a scene");
    const loupe::project::Renamed renamed = {.from = root / "moves", .to = root / "walks"};
    ok &= check(loupe::project::moved(root / "moves" / "walk.keys.toml", renamed) == root / "walks" / "walk.keys.toml"
                    && loupe::project::moved(root / "moves", renamed) == renamed.to
                    && loupe::project::moved(scene, renamed) == scene,
                "a renamed folder takes what is under it, and nothing else");
#if defined(_WIN32)
    const std::string shouted = loupe::utf8(root / "moves").replace(0, 1, "c") + "/WALK.keys.toml";
    const fs::path drive = loupe::from_utf8("C" + loupe::utf8(root / "Moves").substr(1));
    ok &= check(loupe::project::within(drive, loupe::from_utf8(shouted))
                    && loupe::project::moved(loupe::from_utf8(shouted), {.from = drive, .to = root / "walks"})
                           == root / "walks" / "WALK.keys.toml",
                "whatever case a path was typed in");
#endif
    ok &= check(loupe::project::free_name(root, "city", ".scene.toml") == "city"
                    && loupe::project::free_name(root, "town", ".scene.toml") == "town_2"
                    && loupe::project::free_name(root, "moves", "") == "moves_2",
                "a name that is taken is numbered");
    return ok;
}

// The history of a scene's file: an object change, a move saved over it and
// another change are undone one by one, and a file changed elsewhere stays.
bool
file_edits(const fs::path& out) {
    const fs::path file = out / "file_edits" / "a.scene.toml";
    put(file, "one");
    const auto holds = [&file](const std::string& text) { return loupe::test::read_file(file) == text; };
    const auto change = [&file](const char* before, const char* after) {
        return std::make_unique<loupe::editor::SetFileText>(file, before, after);
    };
    loupe::editor::Docs docs;
    loupe::editor::EditStack edits;
    edits.push(change("one", "two"), docs);
    bool ok = check(holds("two") && edits.undo_file() == file && edits.redo_file().empty(), "a change is written");
    put(file, "two, moved");
    edits.saved(file, "two", "two, moved");
    edits.push(change("two, moved", "three"), docs);
    ok &= check(holds("three") && edits.undo(docs) && holds("two, moved"), "the change after the save is undone");
    ok &= check(edits.redo_file() == file && edits.undo(docs) && holds("one"), "and the one the save was over");
    ok &= check(edits.redo(docs) && holds("two, moved"), "which is done again with what was saved");
    const fs::path to = file.parent_path() / "b.scene.toml";
    fs::rename(file, to);
    edits.moved({.from = file, .to = to});
    ok &= check(edits.undo(docs) && loupe::test::read_file(to) == "one" && !fs::exists(file) && edits.redo(docs),
                "a scene renamed keeps its history");
    fs::rename(to, file);
    edits.moved({.from = to, .to = file});
    put(file, "elsewhere");
    ok &= check(edits.undo(docs) && holds("elsewhere"), "a file changed elsewhere is left as it is");
    return ok;
}

// A move saved over an object change is undone by itself once its scene has
// closed, and done again after the change it was over.
bool
saves_outlive_their_scene(const fs::path& out) {
    const fs::path file = out / "saves" / "a.scene.toml";
    put(file, "one");
    const auto holds = [&file](const std::string& text) { return loupe::test::read_file(file) == text; };
    loupe::editor::Docs docs;
    loupe::editor::EditStack edits;
    edits.push(std::make_unique<loupe::editor::SetFileText>(file, "one", "two"), docs);
    put(file, "two, moved");
    edits.saved(file, "two", "two, moved");
    edits.push(std::make_unique<loupe::editor::SetFileText>(file, "two, moved", "three"), docs);
    edits.drop_scene();
    bool ok = check(edits.undo(docs) && holds("two, moved"), "the change after the save is undone");
    edits.drop_scene();
    ok &= check(edits.undo(docs) && holds("two"), "then the save, alone");
    edits.drop_scene();
    ok &= check(edits.undo(docs) && holds("one") && !edits.can_undo(), "then the change it was over");
    edits.drop_scene();
    ok &= check(edits.redo(docs) && edits.redo(docs) && edits.redo(docs) && holds("three") && !edits.can_redo(),
                "and all three are done again");
    return ok;
}

// A save over an older change is undone before a later one to another scene,
// as it was made after it; and one whose moves were undone since is still done.
bool
saves_keep_their_order(const fs::path& out) {
    const fs::path file = out / "order" / "a.scene.toml";
    const fs::path other = out / "order" / "b.scene.toml";
    put(file, "one");
    put(other, "x");
    const auto hold = [&](const std::string& a, const std::string& b) {
        return loupe::test::read_file(file) == a && loupe::test::read_file(other) == b;
    };
    loupe::editor::Docs docs;
    loupe::editor::EditStack edits;
    edits.push(std::make_unique<loupe::editor::SetFileText>(file, "one", "two"), docs);
    edits.push(std::make_unique<loupe::editor::SetFileText>(other, "x", "y"), docs);
    edits.push(std::make_unique<loupe::editor::Place>("lamp", loupe::editor::Move{}), docs);
    put(file, "two, moved");
    edits.saved(file, "two", "two, moved");
    edits.drop_scene();
    bool ok = check(edits.undo(docs) && hold("two", "y"), "the save goes first");
    ok &= check(edits.undo(docs) && hold("two", "x") && edits.undo(docs) && hold("one", "x"), "then the older changes");
    ok &= check(edits.redo(docs) && edits.redo(docs) && edits.redo(docs) && hold("two, moved", "y"), "and back");
    edits.push(std::make_unique<loupe::editor::Place>("lamp", loupe::editor::Move{}), docs);
    put(file, "two, moved on");
    edits.saved(file, "two, moved", "two, moved on");
    (void)edits.undo(docs);
    edits.drop_scene();
    ok &= check(!edits.can_redo() && edits.undo(docs) && hold("two, moved", "y"),
                "a move undone since: its save is done");
    return ok;
}

// A file rewritten at the same size moments later stands by another text.
bool
stamps(const fs::path& out) {
    const fs::path file = out / "stamps" / "a.mtl";
    put(file, "Kd 0.1");
    const std::string first = loupe::file_stamp(file);
    bool ok = check(first != "none" && loupe::file_stamp(file) == first, "a file left alone keeps its stamp");
    std::this_thread::sleep_for(std::chrono::milliseconds(50)); // within one second
    put(file, "Kd 0.9");
    ok &= check(loupe::file_stamp(file) != first, "one written again has another, though its size is the same");
    ok &= check(loupe::file_stamp(out / "stamps" / "no.mtl") == "none", "one that is not there has none");
    return ok;
}

// A folder made is in the scan while empty; a rename keeps the ending and
// writes over nothing; the trash (Linux's, in a folder of its own) keeps the file.
bool
file_ops(const fs::path& out) {
    const fs::path root = out / "file_ops" / "root";
    put(root / "a.scene.toml", "first");
    put(root / "b.scene.toml", "second");
    put(root / "v1.2.png", "picture");
    std::string why;
    const std::optional<fs::path> made = loupe::project::make_folder(root, "new one", &why);
    bool ok = check(made && fs::is_directory(*made), "a folder is made: " + why);
    ok &= check(!loupe::project::make_folder(root, "new one", &why), "one there already is refused: " + why);
    ok &= check(!loupe::project::make_folder(root, "a/b", &why), "one no folder can be named is refused: " + why);
    std::vector<std::vector<fs::path>> folders;
    const loupe::project::Project project{.file = {}, .name = "ops", .roots = {root}, .autana = {}};
    (void)loupe::project::scan(project, &folders);
    ok &= check(folders.size() == 1 && folders[0].size() == 1 && same(folders[0][0], root / "new one"),
                "the scan lists a folder with nothing in it");

    ok &= check(!loupe::project::rename_in_place(root / "a.scene.toml", "b", &why)
                    && loupe::test::read_file(root / "b.scene.toml") == "second",
                "a rename onto another file is refused: " + why);
    ok &= check(!loupe::project::rename_in_place(root / "a.scene.toml", "two words", &why),
                "a scene takes only a scene's name: " + why);
    const std::optional<fs::path> scene = loupe::project::rename_in_place(root / "a.scene.toml", "c", &why);
    ok &= check(scene && same(*scene, root / "c.scene.toml") && !fs::exists(root / "a.scene.toml"),
                "a scene renamed keeps .scene.toml: " + why);
    const std::optional<fs::path> cased = loupe::project::rename_in_place(root / "c.scene.toml", "C", &why);
    const bool listed = std::ranges::any_of(fs::directory_iterator(root), [](const fs::directory_entry& each) {
        return each.path().filename() == "C.scene.toml";
    });
    ok &= check(cased && listed, "a rename that changes the case alone: " + why);
    std::error_code unlinked;
    fs::create_symlink(root / "b.scene.toml", root / "link.scene.toml", unlinked);
    if (!unlinked) { // Windows makes links only for some users
        ok &= check(!loupe::project::rename_in_place(root / "link.scene.toml", "b", &why)
                        && !fs::is_symlink(root / "b.scene.toml")
                        && loupe::test::read_file(root / "b.scene.toml") == "second",
                    "a link does not take the place of the file it leads to: " + why);
        fs::create_symlink(root / "nowhere", root / "lost.scene.toml", unlinked);
        ok &= check(!loupe::project::rename_in_place(root / "link.scene.toml", "lost", &why),
                    "nor of a link that leads nowhere: " + why);
        fs::remove(root / "link.scene.toml");
        fs::remove(root / "lost.scene.toml");
    }
    put(root / "kind.txt", "kind");
    const auto spelled = [&root](const char* name) {
        return std::ranges::any_of(fs::directory_iterator(root), [name](const fs::directory_entry& entry) {
            return loupe::utf8(entry.path().filename()) == name;
        });
    };
    ok &= check(loupe::project::rename_in_place(root / "kind.txt", "Kind", &why) == root / "Kind.txt"
                    && spelled("Kind.txt") && !spelled("kind.txt"),
                "only the case of a name is changed: " + why);
    std::error_code apart;
    fs::create_hard_link(root / "Kind.txt", root / "other.txt", apart);
    if (!apart) { // not every file system has them
        ok &= check(!loupe::project::rename_in_place(root / "Kind.txt", "other", &why) && spelled("Kind.txt")
                        && spelled("other.txt"),
                    "one file's two names stay two: " + why);
    }
    const std::optional<fs::path> picture = loupe::project::rename_in_place(root / "v1.2.png", "v1.3", &why);
    ok &= check(picture && picture->filename() == "v1.3.png", "a picture renamed keeps .png alone: " + why);
    const std::optional<fs::path> folder = loupe::project::rename_in_place(root / "new one", "other.d", &why);
    ok &= check(folder && folder->filename() == "other.d", "a folder renamed takes the whole name: " + why);
    ok &= check(loupe::project::file_url(loupe::from_utf8("/a b/\xC3\xA9#.png")) == "file:///a%20b/%C3%A9%23.png",
                "a file's URL");

    ok &= check(!loupe::project::move_to_trash(root / "gone", &why) && !why.empty(), "nothing to delete: " + why);
#ifndef _WIN32 // Windows has one Recycle Bin, the user's
    setenv("XDG_DATA_HOME", (out / "file_ops" / "data").c_str(), 1);
    const fs::path trash = out / "file_ops" / "data" / "Trash";
    for (const char* kept : {"b.scene.toml", "b.scene.toml.2"}) {
        put(root / "b.scene.toml", "second");
        ok &= check(loupe::project::move_to_trash(root / "b.scene.toml", &why) && !fs::exists(root / "b.scene.toml")
                        && loupe::test::read_file(trash / "files" / kept) == "second"
                        && fs::exists(trash / "info" / (std::string(kept) + ".trashinfo")),
                    std::string("moved to the trash as ") + kept + ": " + why);
    }
#endif
    return ok;
}

// The imports the scan of a project of `source`'s folder alone links to `source`.
std::vector<fs::path>
scanned_imports(const fs::path& source) {
    const loupe::project::Project project{.file = {}, .name = "imports", .roots = {source.parent_path()}, .autana = {}};
    const std::vector<loupe::project::Asset> assets = loupe::project::scan(project);
    const auto found = std::ranges::find(assets, source, &loupe::project::Asset::path);
    return found == assets.end() ? std::vector<fs::path>() : found->imports;
}

// A source's new import names it and reads back linked to it; one autana would
// draw nothing of is refused, saying why; a scene's object names the import.
bool
new_import(const fs::path& out) {
    const fs::path folder = out / "new_import" / "meshes";
    std::string why;
    const auto refused = [&](const char* file, const char* wanted) {
        why.clear();
        return check(!loupe::project::create_import(folder / file, &why) && why.find(wanted) != std::string::npos,
                     std::string(file) + " refused: " + why);
    };
    put(folder / "old one.obj", "v 0 0 0\nusemtl clay\n");
    bool ok = refused("old one.obj", "old one.mtl");
    put(folder / "bare.obj", "v 0 0 0\nf 1 1 1\n");
    put(folder / "bare.mtl", "newmtl clay\n");
    ok &= refused("bare.obj", "no usemtl line");
    put(folder / "model.gltf", "{}");
    ok &= refused("model.gltf", "does not import");
    ok &= refused("gone.glb", "is not there");
    put(folder / "long.mtl", "newmtl clay\n");
    put(folder / "long.obj", std::string((size_t{1} << 20U) - 4, '\n') + "usemtl clay\n");
    ok &= check(loupe::project::import_refused(folder / "long.obj").empty(), "a line across two blocks is found");

    put(folder / "old one.mtl", "newmtl clay\n");
    const std::optional<fs::path> made = loupe::project::create_import(folder / "old one.obj", &why);
    ok &= check(made && made->filename() == "old_one.import.toml", "an import is made by a name autana takes: " + why);
    put(folder / "old one.GLB", "");
    ok &= check(made && loupe::project::create_import(folder / "old one.obj", &why) == made,
                "one that has an import keeps it");
#if defined(_WIN32)
    ok &= check(made && loupe::project::create_import(folder / "Old One.OBJ", &why) == made,
                "however its name is spelled");
#endif
    const fs::path rocks = folder / "rocks";
    put(rocks / "rock.import.toml", "[source]\npath = 'rock.glb'\n[output]\nname = 'rock'\n"
                                    "[[variants]]\nname = 'Rock_small'\n");
    put(rocks / "rock_small.glb", "");
    const std::optional<fs::path> apart = loupe::project::create_import(rocks / "rock_small.glb", &why);
    ok &= check(apart && *apart == rocks / "rock_small_2.import.toml", "a name another import's mesh has is numbered");
    const std::optional<fs::path> second = loupe::project::create_import(folder / "old one.GLB", &why);
    ok &= check(second && second->filename() == "old_one_2.import.toml", "a name taken is numbered: " + why);
    const std::vector<fs::path> linked = scanned_imports(folder / "old one.obj");
    ok &= check(made && linked.size() == 1 && same(linked[0], *made), "the scan links the source to its import");
#if defined(_WIN32)
    const fs::path letters = out / "new_import_letters";
    put(letters / "spelled.obj", "usemtl clay\n");
    put(letters / "spelled.import.toml", "[source]\npath = 'SPELLED.obj'\n[output]\nname = 'spelled'\n");
    ok &= check(scanned_imports(letters / "spelled.obj").size() == 1, "and one that names it in other letters");
#endif

    const std::vector<std::string> object =
        loupe::project::mesh_object("box", folder / "old_one.import.toml", out / "new_import" / "scenes");
    ok &= check(object.size() == 5 && object[0] == "[[objects]]"
                    && object[4].find("../meshes/old_one.import.toml") != std::string::npos,
                "an object names its import from the scene's folder: " + object.back());
    put(folder / "kinds.import.toml", "[source]\npath = 'old one.obj'\n[output]\n[[variants]]\nname = 'near'\n"
                                      "[[variants]]\nname = 'far'\n");
    const std::vector<std::string> varied = loupe::project::mesh_object("box", folder / "kinds.import.toml", folder);
    ok &=
        check(varied.size() == 6 && varied[5].starts_with("variant = ") && varied[5].find("near") != std::string::npos,
              "one of variants is drawn as its first: " + varied.back());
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
    ok &= new_project(out);
    ok &= new_scene(out);
    ok &= file_ops(out);
    ok &= users(out);
    ok &= file_edits(out);
    ok &= saves_outlive_their_scene(out);
    ok &= saves_keep_their_order(out);
    ok &= stamps(out);
    ok &= new_import(out);
    return ok ? 0 : 1;
}
