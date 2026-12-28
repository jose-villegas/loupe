// Demo projects (src/project/demos.cpp), on the demo scenes this build carries,
// copied into a folder of the test's own (OUT): a copy is every demo file byte
// for byte and lists itself, so it has no edits; a change, a removal and an
// addition are each seen; a folder holding anything else is refused and left
// alone. An older copy is refreshed when nobody edited it, left when someone
// did, and left when the system will not let it move. With --edited FOLDER, the
// files of that copy that differ from its list, one a line, and 1 when any do.
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <iterator>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <system_error>
#include <vector>

#include "checks.hpp"
#include "failure.hpp"
#include "no_write.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/demos.hpp"
#include "project/project.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;
namespace project = loupe::project;
using loupe::test::read_file;
using loupe::test::write_file;

namespace {

constexpr const char TEST[] = "demos_test";
constexpr loupe::test::Checks check{TEST};
const fs::path DEMOS = fs::path("launcher") / "demo";
const fs::path SPONZA = DEMOS / "sponza" / "sponza.scene.toml";
const fs::path WALK = DEMOS / "capybara_sponza" / "sponza.scene.toml";
const fs::path BISTRO = DEMOS / "bistro" / "street.keys.toml";

// The copy in `folder`'s edited files; one nothing lists for a folder that is no copy.
std::vector<std::string>
edited(const fs::path& folder) {
    const std::optional<project::DemoCopy> copy = project::read_demos(folder);
    return copy ? project::edited_files(folder, *copy) : std::vector<std::string>{"not a copy"};
}

bool
copied(const fs::path& folder) {
    std::string why;
    const bool ok = project::copy_demos(folder, &why);
    if (!ok) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
    }
    return ok;
}

// Makes the copy in `folder` the unedited copy of an older autana, whose
// Sponza read differently: the file and its line in the list.
void
age(const fs::path& folder) {
    const std::string now = loupe::update::sha256_file(folder / SPONZA);
    write_file(folder / SPONZA, "# older\n");
    std::string list = read_file(folder / project::DEMOS_FILE);
    list.replace(list.find(now), now.size(), loupe::update::sha256_file(folder / SPONZA));
    write_file(folder / project::DEMOS_FILE, list);
}

// How many files lie beside `folder` besides it: what a copy or a refresh left.
size_t
beside(const fs::path& folder) {
    return static_cast<size_t>(std::distance(fs::directory_iterator(folder.parent_path()), fs::directory_iterator()))
           - 1;
}

// Keeps `folder` from being moved while it lives, as another program does: an
// open file in it on Windows; elsewhere, a parent that takes no change.
class Held {
  public:
    explicit Held(const fs::path& folder) : parent_(folder.parent_path()), open_(folder / SPONZA) {
#if !defined(_WIN32)
        fs::permissions(parent_, fs::perms::owner_write, fs::perm_options::remove);
#endif
    }

    Held(const Held&) = delete;
    Held& operator=(const Held&) = delete;
    Held(Held&&) = delete;
    Held& operator=(Held&&) = delete;

    ~Held() {
        std::error_code error;
        fs::permissions(parent_, fs::perms::owner_write, fs::perm_options::add, error);
    }

  private:
    fs::path parent_;
    std::ifstream open_;
};

bool
copies(const fs::path& out) {
    const fs::path folder = out / "copies" / project::DEMOS_NAME;
    bool ok = check(copied(folder), "the demos copied into a new folder");
    ok &= check(edited(folder).empty() && beside(folder) == 0, "as listed, with nothing left beside it");

    std::string why;
    const std::optional<project::Project> read = project::read_project(folder / project::PROJECT_FILE, &why);
    ok &= check(read && read->autana.empty() && read->roots == std::vector<fs::path>{folder / DEMOS},
                "its project names its own demos and no autana: " + why);
    // The archive's files, as git keeps them: no line end made the system's.
    const fs::path from = loupe::packages::cached(loupe::packages::bundled_demos());
    size_t files = 0, scenes = 0;
    bool same = true;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(from / DEMOS)) {
        if (entry.is_regular_file()) {
            files++;
            if (entry.path().filename().string().ends_with(".scene.toml")) {
                ++scenes;
            }
            same &= read_file(entry.path()) == read_file(folder / entry.path().lexically_relative(from));
        }
    }
    ok &= check(files > 0 && same, "every demo file byte for byte");
    ok &= check(read_file(folder / WALK).find('\r') == std::string::npos, "a text file's lines end in LF");
    ok &= check(scenes == 3 && project::as_shipped(folder / SPONZA) && project::as_shipped(folder / WALK)
                    && project::as_shipped(folder / DEMOS / "bistro" / "bistro.scene.toml"),
                "three shipped scenes");
    ok &= check(project::demos_around(folder / SPONZA) == folder && project::demos_around(out / "x").empty(),
                "a file's copy found from under it, none outside");
    ok &= check(project::free_folder(folder) == folder.parent_path() / "Autana demos (2)", "a free folder beside it");

    write_file(folder / SPONZA, read_file(folder / SPONZA) + "# mine\n");
    ok &= check(!project::as_shipped(folder / WALK), "a change in the shared atrium invalidates the walk pack");
    ok &= check(project::as_shipped(folder / DEMOS / "bistro" / "bistro.scene.toml"), "another still is");
    fs::remove(folder / BISTRO);
    write_file(folder / DEMOS / "mine.txt", "mine\n");
    ok &= check(edited(folder)
                    == std::vector<std::string>{"launcher/demo/bistro/street.keys.toml", "launcher/demo/mine.txt",
                                                "launcher/demo/sponza/sponza.scene.toml"},
                "a removed, an added and a changed file are its edits");
    ok &= check(!project::as_shipped(folder / SPONZA), "the changed scene is not as shipped");

    write_file(out / "a file", "");
    ok &= check(!project::copy_demos(out / "a file", &why) && fs::is_regular_file(out / "a file"),
                "a file is no folder to take them: " + why);
    const fs::path other = out / "other" / "photos";
    fs::create_directories(other);
    write_file(other / "cat.txt", "cat\n");
    ok &= check(!project::copy_demos(other, &why) && !why.empty() && read_file(other / "cat.txt") == "cat\n"
                    && !project::read_demos(other) && beside(other) == 0,
                "a folder with other files refused and left alone: " + why);
    const fs::path empty = out / loupe::from_utf8("leer \xC3\xA9\xE6\xBC\xA2") / "demos";
    fs::create_directories(empty);
    ok &= check(copied(empty) && edited(empty).empty(), "an empty folder takes them, its path in any script");
    return ok;
}

bool
no_permission(const fs::path& out) {
    const loupe::test::NoWrite denied(out / "denied");
    const fs::path folder = out / "denied" / "demos";
    if (!denied.holds()) {
        return check(true, "this user may write in any folder: not tried");
    }
    std::string why;
    const bool copied = project::copy_demos(folder, &why);
    return check(!copied && loupe::headline(why) == "Not copied: no permission"
                     && loupe::detail(why) == loupe::shown(folder),
                 "a folder nobody may write in: " + why);
}

bool
refreshes(const fs::path& out) {
    const fs::path folder = out / "refresh" / project::DEMOS_NAME;
    bool ok = copied(folder);
    const std::string original = read_file(folder / SPONZA);
    ok &= check(project::refresh_demos(folder).refresh == project::DemoRefresh::Current, "a current copy stays");

    age(folder);
    ok &= check(edited(folder).empty(), "an older copy has no edits");
    {
        const Held held(folder);
        const project::DemosOpened opened = project::refresh_demos(folder);
        ok &= check(opened.refresh == project::DemoRefresh::Failed && !opened.why.empty(),
                    "a held copy is not refreshed: " + opened.why);
        ok &= check(edited(folder).empty() && read_file(folder / SPONZA) == "# older\n" && beside(folder) == 0,
                    "it is whole, as it was, with nothing left beside it");
    }
    ok &= check(project::refresh_demos(folder).refresh == project::DemoRefresh::Refreshed, "let go, it is refreshed");
    ok &= check(edited(folder).empty() && read_file(folder / SPONZA) == original && beside(folder) == 0,
                "to this Loupe's demos, the old ones gone");

    age(folder);
    const std::string mine = read_file(folder / BISTRO) + "# mine\n";
    write_file(folder / BISTRO, mine);
    const project::DemosOpened opened = project::refresh_demos(folder);
    ok &= check(opened.refresh == project::DemoRefresh::Edited
                    && opened.edited == std::vector<std::string>{"launcher/demo/bistro/street.keys.toml"},
                "an edited copy is not refreshed, its edited file named");
    ok &= check(read_file(folder / BISTRO) == mine && read_file(folder / SPONZA) == "# older\n" && beside(folder) == 0,
                "every file of it as it was");

    const std::stop_source stop;
    stop.request_stop();
    std::string why;
    const fs::path stopped = out / "stopped" / "demos";
    ok &= check(!project::copy_demos(stopped, &why, stop.get_token()) && !fs::exists(stopped)
                    && fs::is_empty(stopped.parent_path()),
                "a copy stopped leaves nothing");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    if (argc == 3 && std::string_view(argv[1]) == "--edited") {
        const std::vector<std::string> files = edited(loupe::from_utf8(argv[2]));
        for (const std::string& file : files) {
            std::printf("%s\n", file.c_str());
        }
        return files.empty() ? 0 : 1;
    }
    const std::optional<fs::path> out = loupe::test::out_dir(argc, argv, TEST);
    if (!out) {
        return 2;
    }
    bool ok = copies(*out);
    ok &= no_permission(*out);
    ok &= refreshes(*out);
    return ok ? 0 : 1;
}
