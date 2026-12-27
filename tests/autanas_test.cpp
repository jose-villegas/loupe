// The user's autanas (src/packages/autanas.cpp): what Add takes and refuses,
// what is kept between runs, and that Remove leaves the folder alone.
#include <cstdio>
#include <filesystem>
#include <string>

#include "checks.hpp"
#include "packages/autanas.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;
using loupe::packages::Autanas;

namespace {

constexpr const char TEST[] = "autanas_test";
constexpr loupe::test::Checks check{TEST};

// Whether an Add of `text` is refused with a sentence that says `says`.
bool
refused(const std::string& text, const char* says) {
    std::string why;
    const bool none = !loupe::packages::autana_at(text, &why);
    return check(none && why.find(says) != std::string::npos, "\"" + text + "\" is refused: " + why);
}

bool
what_add_takes(const fs::path& out, const fs::path& autana) {
    std::string why;
    const std::string text = loupe::utf8(autana);
    bool ok =
        check(loupe::same_folder(loupe::packages::autana_at(text, &why).value_or(""), autana), "a folder: " + why);
    ok &= check(loupe::same_folder(loupe::packages::autana_at(" \"" + text + "\" ", &why).value_or(""), autana),
                "as Explorer copies it, in quotes: " + why);
    ok &= refused("", "Give the folder");
    ok &= refused("autana", "whole path");
    ok &= refused(loupe::utf8(out / "gone"), "There is no folder");
    ok &= refused(loupe::utf8(out), "is not an autana: it has no launcher/tools/r3d/build_pack.py");
    ok &= refused("https://github.com/OWNER/autana.git#feature/name", "git address");
    ok &= refused("git@github.com:OWNER/autana.git", "git address");
    return ok;
}

bool
what_is_kept(const fs::path& out, const fs::path& autana) {
    const fs::path config = out / "config";
    const fs::path project = out / "one" / "loupe.project.toml";
    const fs::path other = out / "other" / "loupe.project.toml";
    std::string why;
    Autanas first(config);
    bool ok = check(first.added().empty() && !first.choice(project), "a first run knows none and chose none");
    ok &= check(first.add(autana, &why) && first.add(autana / "", &why) && first.added().size() == 1,
                "an autana added twice is one row: " + why);
    ok &= check(first.choose(project, autana, &why) && first.choose(other, {}, &why), "two projects choose: " + why);

    Autanas next(config);
    ok &= check(next.added().size() == 1 && loupe::same_folder(next.added().front(), autana), "the next run has it");
    ok &= check(loupe::same_folder(next.choice(project).value_or(""), autana), "with the project's choice");
    ok &= check(next.choice(other) == fs::path(), "and that the other chose the bundled one");
    ok &= check(!next.choice(out / "third" / "loupe.project.toml"), "a project never asked about has none");

    ok &= check(first.remove(autana, &why) && first.added().empty() && first.choice(project) == fs::path(),
                "Remove takes it off the list and its project back to the bundled one: " + why);
    ok &= check(fs::is_regular_file(autana / fs::path(loupe::packages::PACK_TOOL)), "and leaves the folder alone");
    ok &= check(next.choose(project, autana, &why) && next.added().size() == 1, "choosing one adds it: " + why);

    loupe::test::write_file(config / "autana.json", "[ not what Loupe wrote");
    ok &= check(Autanas(config).added().empty(), "a file that does not read counts as none");
    Autanas unkept({});
    ok &=
        check(!unkept.add(autana, &why) && unkept.added().size() == 1, "without a settings folder, for this run alone");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT\n", TEST);
        return 2;
    }
    const fs::path out = fs::absolute(argv[1]);
    fs::remove_all(out);
    const fs::path autana = out / "autana";
    const fs::path tool = autana / fs::path(loupe::packages::PACK_TOOL);
    fs::create_directories(tool.parent_path());
    loupe::test::write_file(tool, "");
    return what_add_takes(out, autana) && what_is_kept(out, autana) ? 0 : 1;
}
