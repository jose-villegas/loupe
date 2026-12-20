// The pack tool's programs as a build finds them: the autana bundled with
// Loupe unless a project names a checkout; a source build's Python and git
// are the ones it was configured with; a download finds Python of autana's
// minimum version and git on PATH, keeps its packs in a per-user folder, and
// says what is missing and how to get it.
//
// A mesh of a project's own is imported with the libraries the bundled autana
// carries, so with no compiler.
//
// usage: tools_test OUT_DIR AUTANA_DIR MESH_DIR
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <optional>
#include <string>

#include "checks.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "project/new_import.hpp"
#include "project/project.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace {

constexpr const char TEST[] = "tools_test";
constexpr loupe::test::Checks check{TEST};

bool
contains(const std::string& text, const std::string& part) {
    return text.find(part) != std::string::npos;
}

bool
versions() {
    bool ok = check(loupe::version_at_least("3.12.0", "3.12"), "3.12.0 meets 3.12");
    ok &= check(loupe::version_at_least("3.14.6", "3.12"), "3.14.6 meets 3.12");
    ok &= check(loupe::version_at_least("4.0", "3.12"), "4.0 meets 3.12");
    ok &= check(!loupe::version_at_least("3.11.9", "3.12"), "3.11.9 does not");
    ok &= check(!loupe::version_at_least("2.7.18", "3.12"), "2.7.18 does not");
    ok &= check(!loupe::version_at_least("", "3.12"), "no version does not");
    ok &= check(loupe::version_at_least("3.12.4\r\n", "3.12"), "a line end after it is dropped");
    ok &= check(loupe::version_at_least("3.9.1\n", ""), "no minimum: any");
    return ok;
}

// Whether the project file `file` has an autana key.
bool
names_checkout(const fs::path& file) {
    return contains("\n" + loupe::test::read_file(file), "\nautana");
}

// The tools of a project naming no checkout are the autana bundled with
// Loupe, in the package cache, even inside another checkout; in a download,
// Python and git are found on PATH.
bool
bundled(const fs::path& out, const fs::path& autana) {
    const fs::path sponza = autana / "launcher" / "demo" / "sponza" / "sponza.scene.toml";
    const fs::path cache = loupe::packages::bundled_folder();
    // The window's untitled project names no checkout, kept or saved.
    const fs::path config = out / "config";
    const loupe::project::Project untitled = loupe::project::untitled(config, sponza);
    const fs::path saved = out / "saved" / "loupe.project.toml";
    std::string why;
    bool ok = check(untitled.autana.empty() && !names_checkout(untitled.file)
                        && loupe::project::write_project(untitled, saved, &why) && !names_checkout(saved),
                    "an untitled project names no checkout, kept or saved: " + why);
    ok &= check(loupe::project::checkout(untitled) == cache,
                "it runs the bundled autana, though sponza is in a checkout");
    ok &= check(loupe::tool_checkout() == cache, "no checkout set: the tools are the bundled autana's");
    // A project file inside another checkout, and one whose root is one.
    const fs::path around = out / "around";
    fs::create_directories(around / "launcher" / "tools" / "r3d");
    fs::create_directories(around / "demo");
    loupe::test::write_file(around / "launcher" / "tools" / "r3d" / "build_pack.py", "");
    const fs::path inside = around / "demo" / "loupe.project.toml";
    loupe::test::write_file(inside, "name = 'demo'\nroots = ['.']\n");
    const std::optional<loupe::project::Project> read = loupe::project::read_project(inside, &why);
    ok &= check(read && read->autana.empty() && loupe::project::checkout(*read) == cache,
                "a project file in a checkout, naming none, runs the bundled autana: " + why);
    const fs::path at_root = out / "elsewhere_root" / "loupe.project.toml";
    fs::create_directories(at_root.parent_path());
    loupe::test::write_file(at_root, "name = 'whole'\nroots = ['" + loupe::utf8(around) + "']\n");
    const std::optional<loupe::project::Project> whole = loupe::project::read_project(at_root, &why);
    ok &= check(whole && loupe::project::checkout(*whole) == cache,
                "one whose root is a checkout runs the bundled autana too: " + why);
    const std::string missing = loupe::missing_tools(true, loupe::tool_checkout());
    if (loupe::pinned_tools()) {
        ok &= check(missing.empty(), "a source build misses nothing");
        return ok;
    }
    ok &= check(missing.empty(), "Python and git found on PATH: " + missing);
    // tests/CMakeLists.txt points LOCALAPPDATA and XDG_CACHE_HOME at the build tree.
#if defined(_WIN32)
    const char* user = std::getenv("LOCALAPPDATA");
#else
    const char* user = std::getenv("XDG_CACHE_HOME");
#endif
    const fs::path packs = loupe::pack_cache();
    ok &= check(user != nullptr && packs == fs::path(user) / "autana" / "loupe" / "packs",
                "packs kept in the per-user cache folder: " + loupe::utf8(packs));
    // A project's checkout outside autana, with no minimum version: its tools run on the Python found.
    const fs::path fake = out / "fake_autana";
    fs::create_directories(fake / "launcher" / "tools");
    loupe::test::write_file(fake / "launcher" / "tools" / "hello.py", "print('from the checkout')\n");
    loupe::set_tool_checkout(fake);
    const std::optional<std::string> said = loupe::autana_tool("hello.py", {}, out / "hello.log", &why);
    ok &= check(said == "from the checkout", "the found Python runs a checkout's tool: " + why);
    loupe::set_tool_checkout({});
    return ok;
}

// The pin's headers, read as a checkout's are before its pack is built, give
// the format versions the build read from them (cmake/formats.cmake): the two
// reads of one rule agree.
bool
formats(const fs::path& autana) {
    const loupe::FormatVersions read = loupe::read_formats();
    bool ok = check(read.contains("SCENE_ASSET_VERSION"), "the build read the scene format's version");
    ok &= check(!read.contains("ANIM_TRACKS_AT_VERSION"), "where an entry keeps its version is not one");
    ok &= check(loupe::format_versions(autana) == read, "the pin's headers give the versions the build read");
    return ok;
}

// `meshes`' shape.obj, in a scene outside any checkout, is imported by the
// bundled autana, which compiles none of its libraries: they came built.
bool
imports(const fs::path& out, const fs::path& meshes) {
    const fs::path folder = out / "own";
    fs::create_directories(folder);
    for (const char* file : {"shape.obj", "shape.mtl"}) {
        fs::copy_file(meshes / file, folder / file, fs::copy_options::overwrite_existing);
    }
    std::string why;
    const std::optional<fs::path> import = loupe::project::create_import(folder / "shape.obj", &why);
    if (!check(import.has_value(), "shape.obj gets an import: " + why)) {
        return false;
    }
    std::string text;
    for (const std::string& line : loupe::project::mesh_object("shape", *import, folder)) {
        text += line + "\n";
    }
    const fs::path scene = folder / "main.scene.toml";
    loupe::test::write_file(scene, text);
    const fs::path autana = loupe::packages::bundled_folder();
    bool ok = check(loupe::project::make_meshes(scene, autana, out, &why), "its mesh is made: " + why);
    ok &= check(fs::is_regular_file(folder / "shape.bundle"), "beside its import");
    ok &= check(!contains(loupe::test::read_file(out / "mesh_import.log"), "building "), "with no library compiled");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 4) {
        std::fprintf(stderr, "usage: %s OUT_DIR AUTANA_DIR MESH_DIR\n", TEST);
        return 2;
    }
    char* args[] = {argv[0], argv[1]};
    const std::optional<fs::path> out = loupe::test::out_dir(2, args, TEST);
    if (!out) {
        return 2;
    }
    const fs::path autana = fs::absolute(argv[2]);
    bool ok = versions();
    ok &= bundled(*out, autana);
    ok &= formats(autana);
    ok &= imports(*out, argv[3]);
    return ok ? 0 : 1;
}
