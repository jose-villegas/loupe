// The pack tool's programs as a build finds them: a source build's are the
// ones it was configured with; a download finds the autana checkout around
// the scene, Python of autana's minimum version and git on PATH, and keeps its
// packs in a per-user folder, and says what is missing and how to get it.
//
// usage: tools_test OUT_DIR AUTANA_DIR
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <optional>
#include <string>

#include "checks.hpp"
#include "paths.hpp"
#include "project/project.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace {

constexpr const char TEST[] = "tools_test";
constexpr loupe::test::Checks check{TEST};

bool
same(const fs::path& a, const fs::path& b) {
    std::error_code error;
    return fs::equivalent(a, b, error);
}

bool
contains(const std::string& text, const std::string& part) {
    return text.find(part) != std::string::npos;
}

// The nearest folder holding launcher/tools/r3d/build_pack.py is the scene's checkout.
bool
checkouts(const fs::path& out, const fs::path& autana) {
    const fs::path outer = out / "outer";
    const fs::path inner = outer / "nested" / "autana";
    for (const fs::path& checkout : {outer, inner}) {
        fs::create_directories(checkout / "launcher" / "tools" / "r3d");
        loupe::test::write_file(checkout / "launcher" / "tools" / "r3d" / "build_pack.py", "");
    }
    const fs::path scene = inner / "launcher" / "demo" / "s" / "s.scene.toml";
    fs::create_directories(scene.parent_path());
    loupe::test::write_file(scene, "");
    bool ok = check(same(loupe::checkout_of(scene), inner), "a scene's checkout: the nearest one around it");
    ok &= check(same(loupe::checkout_of(outer / "nested" / "x.scene.toml"), outer), "a file not yet there");
    ok &= check(loupe::checkout_of(out / "x.scene.toml").empty(), "no checkout around: none");
    const fs::path sponza = autana / "launcher" / "demo" / "sponza" / "sponza.scene.toml";
    ok &= check(same(loupe::checkout_of(sponza), autana), "sponza's: the autana checkout");
    return ok;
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

// A download's tools: found for sponza, a scene outside a checkout told how to get one.
bool
found(const fs::path& out, const fs::path& autana) {
    const fs::path sponza = autana / "launcher" / "demo" / "sponza" / "sponza.scene.toml";
    // The window's untitled project runs the tools of the checkout found
    // around its file, and never writes it into a project file.
    const fs::path config = out / "config";
    const loupe::project::Project untitled = loupe::project::untitled(config, sponza);
    const fs::path saved = out / "saved" / "loupe.project.toml";
    std::string why;
    bool ok = check(untitled.autana.empty() && !names_checkout(untitled.file)
                        && loupe::project::write_project(untitled, saved, &why) && !names_checkout(saved),
                    "an untitled project names no checkout, kept or saved: " + why);
    if (loupe::pinned_tools()) {
        ok &= check(loupe::missing_tools(out / "x.scene.toml", true).empty(), "a source build misses nothing");
        ok &= check(same(loupe::tool_checkout(), loupe::autana_dir()), "and runs the pinned checkout's tools");
        ok &= check(loupe::project::checkout(untitled).empty(), "an untitled project runs the pinned one");
        return ok;
    }
    ok &= check(same(loupe::project::checkout(untitled), autana),
                "a download's untitled project runs the scene's checkout");
    const fs::path around = out / "around";
    fs::create_directories(around / "launcher" / "tools" / "r3d");
    fs::create_directories(around / "demo");
    loupe::test::write_file(around / "launcher" / "tools" / "r3d" / "build_pack.py", "");
    const fs::path inside = around / "demo" / "loupe.project.toml";
    loupe::test::write_file(inside, "name = 'demo'\nroots = ['.']\n");
    const std::optional<loupe::project::Project> read = loupe::project::read_project(inside, &why);
    ok &= check(read && read->autana.empty() && same(loupe::project::checkout(*read), around),
                "a project file naming none runs the checkout it is in: " + why);
    const fs::path outside_file = out / "elsewhere" / "loupe.project.toml";
    fs::create_directories(outside_file.parent_path());
    loupe::test::write_file(outside_file, "name = 'saved'\nroots = ['" + loupe::utf8(around / "demo") + "']\n");
    const std::optional<loupe::project::Project> saved_away = loupe::project::read_project(outside_file, &why);
    ok &= check(saved_away && same(loupe::project::checkout(*saved_away), around),
                "saved outside any checkout, it runs the one its root is in: " + why);
    const fs::path at_root = out / "elsewhere_root" / "loupe.project.toml";
    fs::create_directories(at_root.parent_path());
    loupe::test::write_file(at_root, "name = 'whole'\nroots = ['" + loupe::utf8(around) + "']\n");
    const std::optional<loupe::project::Project> whole = loupe::project::read_project(at_root, &why);
    ok &= check(whole && same(loupe::project::checkout(*whole), around),
                "saved outside any checkout, it runs the checkout that is its root: " + why);
    const std::string sponza_missing = loupe::missing_tools(sponza, true);
    ok &= check(sponza_missing.empty(), "sponza's checkout, Python and git found on PATH: " + sponza_missing);
    const std::string outside = loupe::missing_tools(out / "x.scene.toml", false);
    ok &= check(contains(outside, "launcher/tools/r3d/build_pack.py") && contains(outside, "autana.git"),
                "outside a checkout, how to get one: " + outside);
    // tests/CMakeLists.txt points LOCALAPPDATA and XDG_CACHE_HOME at the build tree.
#if defined(_WIN32)
    const char* user = std::getenv("LOCALAPPDATA");
#else
    const char* user = std::getenv("XDG_CACHE_HOME");
#endif
    const fs::path cache = loupe::pack_cache();
    ok &= check(user != nullptr && cache == fs::path(user) / "autana" / "loupe" / "packs",
                "packs kept in the per-user cache folder: " + loupe::utf8(cache));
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

} // namespace

int
main(int argc, char** argv) {
    if (argc != 3) {
        std::fprintf(stderr, "usage: %s OUT_DIR AUTANA_DIR\n", TEST);
        return 2;
    }
    char* args[] = {argv[0], argv[1]};
    const std::optional<fs::path> out = loupe::test::out_dir(2, args, TEST);
    if (!out) {
        return 2;
    }
    const fs::path autana = fs::absolute(argv[2]);
    bool ok = checkouts(*out, autana);
    ok &= versions();
    ok &= found(*out, autana);
    ok &= formats(autana);
    return ok ? 0 : 1;
}
