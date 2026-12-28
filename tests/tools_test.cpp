// The pack tool's programs as a build finds them: the autana bundled with
// Loupe unless a project names a checkout; a source build's Python and git
// are the ones it was configured with; a download finds Python of autana's
// minimum version and git on PATH, keeps its packs in a per-user folder, and
// says what is missing and how to get it.
//
// A mesh of a project's own is imported with the libraries the bundled autana
// carries, so with no compiler.
//
// usage: tools_test OUT_DIR AUTANA_DIR [MESH_DIR]
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <optional>
#include <string>

#include "checks.hpp"
#include "failure.hpp"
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
    ok &= check(loupe::tool_checkout() == cache, "no checkout set: the tools are the bundled autana's");
    // A project file inside another checkout, and one whose root is one.
    const fs::path around = out / "around";
    fs::create_directories(around / "launcher" / "tools" / "r3d");
    fs::create_directories(around / "demo");
    loupe::test::write_file(around / "launcher" / "tools" / "r3d" / "build_pack.py", "");
    const fs::path inside = around / "demo" / "loupe.project.toml";
    loupe::test::write_file(inside, "name = 'demo'\nroots = ['.']\n");
    const std::optional<loupe::project::Project> read = loupe::project::read_project(inside, &why);
    ok &= check(read && read->autana.empty(), "a project file in a checkout names none by being there: " + why);
    const fs::path at_root = out / "elsewhere_root" / "loupe.project.toml";
    fs::create_directories(at_root.parent_path());
    loupe::test::write_file(at_root, "name = 'whole'\nroots = ['" + loupe::utf8(around) + "']\n");
    const std::optional<loupe::project::Project> whole = loupe::project::read_project(at_root, &why);
    ok &= check(whole && whole->autana.empty(), "nor does one whose root is a checkout: " + why);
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

// The variable `name` as it was, put back when this goes.
class Kept {
  public:
    explicit Kept(const char* name) : name_(name) {
        if (const char* was = std::getenv(name)) {
            was_ = was;
        }
    }

    ~Kept() { set(was_); }

    Kept(const Kept&) = delete;
    Kept& operator=(const Kept&) = delete;
    Kept(Kept&&) = delete;
    Kept& operator=(Kept&&) = delete;

    // Empty for a variable that is not there.
    void
    set(const std::string& value) const {
#if defined(_WIN32)
        (void)_putenv_s(name_, value.c_str());
#else
        // NOLINTNEXTLINE(concurrency-mt-unsafe): a test's one thread
        (void)(value.empty() ? unsetenv(name_) : setenv(name_, value.c_str(), 1));
#endif
    }

  private:
    const char* name_;
    std::string was_;
};

// In a download, which carries a Python: the autana a person chose runs on
// theirs, on PATH, and on the carried one only when none is there. The bundled
// autana needs none on PATH.
bool
whose_python(const fs::path& out) {
    if (loupe::pinned_tools() || loupe::packages::archive(loupe::packages::carried_python()).empty()) {
        return true;
    }
    const fs::path chosen = out / "chosen_autana";
    loupe::test::put(chosen / "launcher" / "tools" / "which.py", "import sys\nprint(sys.executable)\n");
    const fs::path carried = loupe::packages::cached(loupe::packages::carried_python());
    std::string why;
    const auto on_carried = [&] {
        const std::string said = loupe::autana_tool("which.py", {}, out / "which.log", &why).value_or("");
        return check(!said.empty(), "a chosen autana's tool runs: " + why) && loupe::project::within(carried, said);
    };
    loupe::set_tool_checkout(chosen);
    bool ok = true;
    {
        // No bare name: Linux looks in the current folder for an empty PATH.
        const Kept path("PATH");
        path.set(loupe::utf8(out / "nothing"));
        ok &= check(on_carried(), "with no Python on PATH, a chosen autana runs on the carried one");
        ok &= check(loupe::missing_tools(false, loupe::packages::bundled_folder()).empty(),
                    "and the bundled autana misses none");
    }
    ok &= check(!on_carried(), "with one there, it runs on that");
    loupe::set_tool_checkout({});
    return ok;
}

// With no Git on PATH, the line a window shows says that, and the rest how to get it.
bool
no_git(const fs::path& out) {
    if (loupe::pinned_tools()) {
        return true;
    }
    const Kept path("PATH");
    path.set(loupe::utf8(out / "nothing"));
    std::string why;
    return check(!loupe::git({"--version"}, out / "git.log", &why) && loupe::headline(why) == "Not found: git"
                     && contains(loupe::detail(why), "install"),
                 "no Git: " + why);
}

// The pin's headers, read as a checkout's are before its pack is built, give
// the format versions the bundled library reports: the two
// reads of one rule agree.
bool
formats(const fs::path& autana) {
    const loupe::FormatVersions read = loupe::read_formats();
    bool ok = check(read.contains("SCENE_ASSET_VERSION"), "the build read the scene format's version");
    ok &= check(!read.contains("ANIM_TRACKS_AT_VERSION"), "where an entry keeps its version is not one");
    ok &= check(loupe::format_versions(autana) == read, "the pin's headers give the versions the build read");
    return ok;
}

// `import`'s meshes made by the bundled autana for a scene beside it that
// draws it, what the importer logs going in `logs` there. `more` ends its renderer.
bool
makes(const fs::path& import, std::string* why, const std::string& more = {}) {
    const fs::path folder = import.parent_path();
    std::string text;
    for (const std::string& line : loupe::project::mesh_object("shape", import, folder)) {
        text += line + "\n";
    }
    const fs::path scene = folder / "main.scene.toml";
    loupe::test::write_file(scene, text + more);
    return loupe::project::make_meshes(scene, loupe::packages::bundled_folder(), folder / "logs", why);
}

// `meshes`' shape`kind`, in a project outside any checkout, is imported, and
// the importer compiles none of its libraries: they came built.
bool
imports(const fs::path& out, const fs::path& meshes, const std::string& kind) {
    const fs::path folder = out / ("own" + kind);
    fs::create_directories(folder);
    for (const std::string& file : {"shape" + kind, std::string("shape.mtl")}) {
        fs::copy_file(meshes / file, folder / file, fs::copy_options::overwrite_existing);
    }
    std::string why;
    const std::optional<fs::path> import = loupe::project::create_import(folder / ("shape" + kind), &why);
    if (!import) {
        return check(false, kind + " gets an import: " + why);
    }
    bool ok = check(makes(*import, &why) && fs::is_regular_file(folder / "shape.bundle"),
                    kind + "'s mesh is made, beside its import: " + why);
    std::string logged;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(folder / "logs")) {
        logged += entry.is_regular_file() ? loupe::test::read_file(entry.path()) : "";
    }
    ok &= check(contains(logged, "emitted ") && !contains(logged, "building "), kind + ": no library is compiled");
    return ok;
}

// Loupe opened from a project's own folder, as a double-click on a file there
// does: a module of the project named as one of Python's own is not run, whoever
// made the project.
bool
runs_nothing_of_the_project(const fs::path& out, const fs::path& meshes) {
    const fs::path folder = out / "planted";
    fs::create_directories(folder);
    for (const char* file : {"shape.obj", "shape.mtl"}) {
        fs::copy_file(meshes / file, folder / file, fs::copy_options::overwrite_existing);
    }
    const std::string note = "open(r'" + loupe::utf8(folder / "ran") + "', 'a').write(__name__ + ' ')\n";
    for (const char* module : {"runpy", "shutil", "numpy", "scipy", "PIL"}) {
        loupe::test::write_file(folder / (std::string(module) + ".py"), note);
    }
    const fs::path was = fs::current_path();
    fs::current_path(folder);
    std::string why;
    const std::optional<fs::path> import = loupe::project::create_import(folder / "shape.obj", &why);
    const bool made = import && makes(*import, &why);
    fs::current_path(was);
    const fs::path ran = folder / "ran";
    bool ok = check(!fs::exists(ran), "a project's own modules do not run: "
                                          + (fs::exists(ran) ? loupe::test::read_file(ran) : std::string()));
    ok &= check(made, "and its mesh is imported: " + why);
    return ok;
}

// Nor is a program there named as a compiler: autana's importer runs the first
// it finds, as this tool does, and Windows looks in the current folder first.
bool
runs_no_program_of_the_project(const fs::path& out) {
    const fs::path chosen = out / "compiling_autana";
    loupe::test::put(chosen / "launcher" / "tools" / "compile.py",
                     "import shutil, subprocess\nfound = shutil.which('cc')\n"
                     "if found:\n    subprocess.run([found, '--version'])\nprint('looked')\n");
    const fs::path folder = out / "planted_program";
    loupe::test::put(folder / "cc.bat", "@echo ran> ran\r\n");
    // A shell may have set it already, which would hide what this looks for.
    const Kept elsewhere("NoDefaultCurrentDirectoryInExePath");
    elsewhere.set("");
    loupe::set_tool_checkout(chosen);
    const fs::path was = fs::current_path();
    fs::current_path(folder);
    std::string why;
    const std::string said = loupe::autana_tool("compile.py", {}, out / "compile.log", &why).value_or("");
    fs::current_path(was);
    loupe::set_tool_checkout({});
    bool ok = check(said.ends_with("looked"), "a tool that looks for a compiler runs: " + why);
    ok &= check(!fs::exists(folder / "ran"), "and none of the project's is run");
    return ok;
}

// A mesh is made again when what it is made from changes, its materials too,
// or when it is not the one made; and only then.
bool
follows_files(const fs::path& out) {
    const fs::path folder = out / "own.obj";
    const fs::path import = folder / "shape.import.toml";
    const fs::path mesh = folder / "shape.bundle";
    std::string why;
    const std::string made = loupe::test::read_file(mesh);
    const fs::file_time_type at = fs::last_write_time(mesh);
    bool ok =
        check(makes(import, &why) && fs::last_write_time(mesh) == at, "nothing changed: the mesh is kept: " + why);
    loupe::test::write_file(mesh, "another");
    ok &=
        check(makes(import, &why) && loupe::test::read_file(mesh) == made, "another in its place: it is made: " + why);
    loupe::test::write_file(folder / "shape.mtl", "newmtl clay\nKd 0.1 0.2 0.9\n");
    ok &= check(makes(import, &why), "new materials: it is made again: " + why);
    const std::string recoloured = loupe::test::read_file(mesh);
    ok &= check(recoloured != "another" && recoloured != made, "in their colours");
    return ok;
}

// An import made on its own says whether a mesh was made anew, and why one was not.
bool
made_alone(const fs::path& out) {
    const fs::path folder = out / "own.obj";
    const fs::path import = folder / "shape.import.toml";
    const auto run = [&] {
        return loupe::project::make_import(import, loupe::packages::bundled_folder(), folder / "alone");
    };
    const loupe::project::Imported first = run();
    bool ok = check(first.made && first.why.empty(), "an import is made for no scene: " + first.why);
    const loupe::project::Imported again = run();
    ok &= check(!again.made && again.why.empty(), "and not again while its files stay: " + again.why);
    const std::string text = loupe::test::read_file(folder / "shape.obj");
    loupe::test::write_file(folder / "shape.obj", "v 0 0 0\nusemtl clay\nf 1 2 3\n");
    const loupe::project::Imported broken = run();
    ok &= check(!broken.made && !broken.why.empty() && fs::is_regular_file(folder / "shape.bundle"),
                "a broken source says why, and the last mesh stays: " + broken.why);
    loupe::test::write_file(folder / "shape.obj", text);
    return ok;
}

// Two imports of one mesh's name are refused, both named; and one drawn through
// a link to it, where links can be made, has its mesh beside the file itself.
bool
one_import_each(const fs::path& out) {
    const fs::path folder = out / "own.obj";
    const fs::path import = folder / "shape.import.toml";
    const fs::path other = folder / "table.import.toml";
    fs::copy_file(import, other, fs::copy_options::overwrite_existing);
    std::string second = "\n";
    for (const std::string& line : loupe::project::mesh_object("table", other, folder)) {
        second += line + "\n";
    }
    std::string why;
    bool ok = check(!makes(import, &why, second) && contains(why, "shape.import.toml and table.import.toml both make"),
                    "two imports that write one mesh are refused: " + why);
    const std::string kept = loupe::test::read_file(folder / "shape.bundle");
    const loupe::project::Imported alone =
        loupe::project::make_import(other, loupe::packages::bundled_folder(), folder / "alone");
    ok &= check(!alone.made && contains(alone.why, "both make")
                    && loupe::test::read_file(folder / "shape.bundle") == kept,
                "nor does one made on its own go over the other's: " + alone.why);
    fs::remove(other);
    const fs::path linked = folder / "linked";
    fs::create_directories(linked);
    std::error_code error;
    fs::create_symlink(import, linked / import.filename(), error);
    if (!error) {
        ok &= check(makes(linked / import.filename(), &why) && !fs::exists(linked / "shape.bundle"),
                    "a linked import's mesh is beside the import: " + why);
        const fs::path away = folder / "away";
        fs::create_directories(away);
        fs::copy_file(import, away / import.filename(), fs::copy_options::overwrite_existing);
        fs::remove(away / "shape.obj");
        fs::create_symlink(folder / "shape.obj", away / "shape.obj");
        ok &= check(makes(away / import.filename(), &why), "a linked source is imported: " + why);
        const std::string made = loupe::test::read_file(away / "shape.bundle");
        loupe::test::write_file(folder / "shape.mtl", "newmtl clay\nKd 0.9 0.1 0.1\n");
        ok &= check(makes(away / import.filename(), &why) && loupe::test::read_file(away / "shape.bundle") != made,
                    "and again when the materials beside the source change: " + why);
    }
    return ok;
}

// The last mesh outlives an import that fails; only the variant drawn is made;
// and a baked one is refused before anything runs.
bool
keeps_the_last(const fs::path& out) {
    const fs::path folder = out / "own.obj";
    const fs::path import = folder / "shape.import.toml";
    const fs::path mesh = folder / "shape.bundle";
    std::string why;
    const std::string made = loupe::test::read_file(mesh);
    fs::rename(folder / "shape.obj", folder / "away.obj");
    bool ok =
        check(makes(import, &why) && loupe::test::read_file(mesh) == made, "no source: the last mesh stays: " + why);
    fs::remove(mesh);
    ok &= check(!makes(import, &why) && !why.empty(), "and with none there it is refused: " + why);
    fs::rename(folder / "away.obj", folder / "shape.obj");
    why.clear();
    const fs::path left = folder / ".loupe-import-left";
    fs::create_directories(left);
    std::error_code error;
    fs::last_write_time(left, fs::file_time_type::clock::now() - std::chrono::hours(48), error);
    if (error) { // Windows' library sets no folder's time: there it is not left to be found
        fs::remove(left);
    }
    loupe::test::write_file(import, "[source]\npath = \"shape.obj\"\ncredit = \"Loupe\"\n\n[output]\n\n"
                                    "[[variants]]\nname = \"only\"\n\n[[variants]]\nname = \"other\"\nceiling = 4\n");
    ok &= check(makes(import, &why) && fs::is_regular_file(folder / "only.bundle")
                    && !fs::exists(folder / "other.bundle"),
                "the variant drawn is made, and no other: " + why);
    ok &= check(!makes(import, &why, "bake = true\n") && contains(why, "shape has bake = true"),
                "a baked one is refused: " + why);
    ok &= check(std::ranges::none_of(fs::directory_iterator(folder),
                                     [](const fs::directory_entry& entry) {
                                         return loupe::utf8(entry.path().filename()).starts_with(".loupe-import-");
                                     }),
                "no folder a mesh was made in is left");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 3 && argc != 4) {
        std::fprintf(stderr, "usage: %s OUT_DIR AUTANA_DIR [MESH_DIR]\n", TEST);
        return 2;
    }
    char* args[] = {argv[0], argv[1]};
    const std::optional<fs::path> out = loupe::test::out_dir(2, args, TEST);
    if (!out) {
        return 2;
    }
    const fs::path autana = fs::absolute(argv[2]);
    bool ok = versions();
    ok &= whose_python(*out); // first: a Python once found on PATH is kept for the run
    ok &= no_git(*out);
    ok &= bundled(*out, autana);
    ok &= formats(autana);
    ok &= runs_no_program_of_the_project(*out);
    if (argc == 4) {
        ok &= runs_nothing_of_the_project(*out, argv[3]);
        ok &= imports(*out, argv[3], ".fbx");
        ok &= imports(*out, argv[3], ".obj") && follows_files(*out) && made_alone(*out) && one_import_each(*out)
              && keeps_the_last(*out);
    }
    return ok ? 0 : 1;
}
