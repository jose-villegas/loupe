// The user's autanas (src/packages/autanas.cpp): what Add takes and refuses,
// what is kept between runs, and that Remove leaves the folder alone.
#include <filesystem>
#include <string>
#include <vector>

#if !defined(_WIN32)
#include <csignal>
#include <sys/resource.h>
#endif

#include "checks.hpp"
#include "packages/autanas.hpp"
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "paths.hpp"
#include "project/project.hpp"

namespace fs = std::filesystem;
using loupe::packages::Autanas;

namespace {

constexpr const char TEST[] = "autanas_test";
constexpr loupe::test::Checks check{TEST};

// The folder an Add of `text` takes; empty with `why` set for none.
fs::path
autana_at(const std::string& text, std::string* why) {
    auto named = loupe::packages::named_autana(text);
    *why = named.why;
    return named.address ? fs::path() : named.folder;
}

// Whether an Add of `text` is refused with a sentence that says `says`.
bool
refused(const std::string& text, const char* says) {
    const auto named = loupe::packages::named_autana(text);
    return check(named.folder.empty() && !named.address && named.why.find(says) != std::string::npos,
                 "\"" + text + "\" is refused: " + named.why);
}

// Whether an Add of `text` asks Git for `url` at `ref`.
bool
asked(const std::string& text, const std::string& url, const std::string& ref) {
    const auto named = loupe::packages::named_autana(text);
    return check(named.folder.empty() && named.address && named.address->url == url && named.address->ref == ref,
                 "\"" + text + "\" is for Git to look at");
}

bool
what_add_takes(const fs::path& out, const fs::path& autana) {
    std::string why;
    const std::string text = loupe::utf8(autana);
    bool ok = check(loupe::same_folder(autana_at(text, &why), autana), "a folder: " + why);
    ok &= check(loupe::same_folder(autana_at(" \"" + text + "\" ", &why), autana),
                "as Explorer copies it, in quotes: " + why);
    ok &= refused("", "Give the folder");
    ok &= refused("autana", "neither a git address nor a whole path");
    ok &= refused(loupe::utf8(out / "gone"), "There is no folder");
    ok &= refused(loupe::utf8(out / "gone") + "#main", "There is no folder");
    ok &= asked(" https://host/autana.git#feature/name ", "https://host/autana.git", "feature/name");
    ok &= asked("git@host:OWNER/autana.git", "git@host:OWNER/autana.git", "");
    ok &= asked("ext::sh -c id", "ext::sh -c id", "");
    ok &= asked(loupe::utf8(out), loupe::utf8(out), "");
    ok &= check(loupe::packages::named_autana(loupe::utf8(out))
                        .why.find("is not an autana: it has no "
                                  "launcher/tools/r3d/build_pack.py")
                    != std::string::npos,
                "a folder that is none may be a repository, and is refused as none when it is not");
    ok &= asked(text + "#main", text, "main");
    const fs::path sharp = out / "c#";
    fs::create_directories(sharp);
    return asked(loupe::utf8(sharp) + "#v1", loupe::utf8(sharp), "v1")
           && asked(loupe::utf8(sharp), loupe::utf8(sharp), "") && ok;
}

bool
what_is_kept(const fs::path& out, const fs::path& autana) {
    const fs::path config = out / "config";
    const fs::path project = out / "one" / "loupe.project.toml";
    const fs::path other = out / "other" / "loupe.project.toml";
    std::string why;
    Autanas first(config);
    bool ok = check(first.added().empty() && !first.choice(project), "a first run knows none and chose none");
    ok &= check(first.add(autana, &why) && first.add(loupe::real_path(autana / ""), &why) && first.added().size() == 1,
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

    Autanas unkept({});
    ok &= check(!unkept.add(autana, &why) && unkept.added().empty(), "without a settings folder nothing is kept");
    return ok;
}

bool
a_failed_write_changes_nothing(
    const fs::path& out, // NOLINT(bugprone-easily-swappable-parameters): the test's folder first
    const fs::path& autana) {
    const fs::path config = out / "unwritable";
    const fs::path project = out / "one" / "loupe.project.toml";
    std::string why;
    Autanas autanas(config);
    bool ok = check(autanas.choose(project, autana, &why), "chosen: " + why);
    // Loupe writes beside the file, then renames: a folder in that place stops it.
    fs::create_directories(config / "autana.json.tmp");
    ok &= check(!autanas.remove(autana, &why) && !why.empty(), "Remove cannot write: " + why);
    ok &= check(autanas.added().size() == 1 && loupe::same_folder(autanas.choice(project).value_or(""), autana),
                "so the folder and the choice are as the file has them");
    ok &= check(!autanas.choose(project, {}, &why) && autanas.choice(project) != fs::path(), "nor is a choice moved");
    ok &= check(!autanas.add(out, &why) && autanas.added().size() == 1, "nor a folder added");
    return ok;
}

bool
a_corrupt_file_is_kept_aside(
    const fs::path& out, // NOLINT(bugprone-easily-swappable-parameters): the test's folder first
    const fs::path& autana) {
    const fs::path config = out / "corrupt";
    fs::create_directories(config);
    std::string why;
    bool ok = true;
    for (const std::string text : {"[ not what Loupe wrote", "{\"added\": 3}"}) {
        loupe::test::write_file(config / "autana.json", text);
        Autanas autanas(config);
        ok &= check(autanas.added().empty() && autanas.add(autana, &why), "a file that does not read is none: " + why);
        bool aside = false;
        for (const auto& entry : fs::directory_iterator(config)) {
            aside |= entry.path().filename() != "autana.json" && loupe::test::read_file(entry.path()) == text;
        }
        ok &= check(aside, "and is kept aside whole: " + text);
    }
    fs::remove_all(config / "autana.json");
    fs::create_directories(config / "autana.json");
    Autanas unread(config);
    return check(!unread.add(autana, &why) && !why.empty(), "one that cannot be opened is not written over: " + why)
           && ok;
}

// A link's folder is the one it leads to: trust is of that one, so a link moved to another needs it again.
bool
a_link_is_its_target(const fs::path& out, // NOLINT(bugprone-easily-swappable-parameters): the test's folder first
                     const fs::path& autana) {
    const fs::path link = out / "link";
    const fs::path other = out / "other-autana";
    fs::create_directories(other);
    bool ok = check(loupe::test::link_folder(autana, link), "a link to the autana");
    std::string why;
    ok &= check(autana_at(loupe::utf8(link), &why).filename() == "autana",
                "Add takes the folder a link leads to: " + why);
    ok &= check(loupe::same_folder(link, autana), "the two are one folder");
    const loupe::packages::RendererTrust trust{.config = out / "trust"};
    ok &= check(trust.add(link) && trust.contains(autana) && trust.contains(link), "trusting either is of both");
    fs::remove(link);
    ok &= check(loupe::test::link_folder(other, link) && !trust.contains(link), "the link moved is not trusted");
    return ok;
}

// A header from a folder nobody vouched for.
bool
a_header_is_read_in_part(const fs::path& out) {
    constexpr size_t MANY = size_t{1} << 19;
    const fs::path file = out / "header.h";
    std::string text = "#define ONE 1\r\n#define TWO 2\n";
    loupe::test::write_file(file, text);
    bool ok = check(loupe::header_lines(file) == std::vector<std::string>{"#define ONE 1", "#define TWO 2"},
                    "a header's lines, without their ends");
    for (size_t n = 0; n < MANY; ++n) {
        text += "//\n";
    }
    loupe::test::write_file(file, text + "#define LAST 3\n");
    const auto lines = loupe::header_lines(file);
    ok &= check(lines.size() > 2 && lines[1] == "#define TWO 2" && lines.back() != "#define LAST 3",
                "a huge one's start alone");
    ok &= check(loupe::header_lines(out).empty() && loupe::header_lines(out / "none.h").empty(),
                "none of a folder, or of what is not there");
#if !defined(_WIN32)
    fs::create_symlink("/dev/zero", out / "endless.h");
    ok &= check(loupe::header_lines(out / "endless.h").empty(), "nor of a device");
#endif
    return ok;
}

#if defined(_WIN32)
// What a mapped drive leads to is spelled \\\\server\\share, a path std::filesystem takes for one on C:.
bool
a_share_stays_a_share(const fs::path& out) {
    const fs::path share = LR"(\\localhost\loupe-no-such-share\autana)";
    const fs::path local = LR"(C:\localhost\loupe-no-such-share\autana)";
    bool ok =
        check(loupe::real_path(share) == share, "a share's folder is itself: " + loupe::utf8(loupe::real_path(share)));
    ok &= check(loupe::real_path(loupe::from_utf8("//localhost/loupe-no-such-share/x/../autana/")) == share,
                "with either slash, and what is spelled round about");
    ok &= check(loupe::folder_tag(share) != loupe::folder_tag(local), "trusting it is not trusting that name on C:");
    std::string why;
    ok &= check(autana_at(loupe::utf8(share), &why).empty() && why.starts_with("There is no folder"),
                "Add looks for it: " + why);
    const fs::path file = out / "shared" / "loupe.project.toml";
    fs::create_directories(file.parent_path() / "assets");
    loupe::test::write_file(file, "name = 'x'\nroots = ['assets']\nautana = '" + loupe::utf8(share) + "'\n");
    const auto project = loupe::project::read_project(file, &why);
    return check(project && project->autana == share, "and a project's file can name it: " + why) && ok;
}

bool
a_folder_has_one_spelling(const fs::path& autana) {
    std::string why;
    const std::string upper = loupe::utf8(autana.parent_path() / "AUTANA");
    return check(autana_at(upper, &why).filename() == "autana", "a name typed in capitals is the folder's own: " + why);
}
#else
// A disk that fills up fails as the text leaves the buffer, not as it is written.
bool
a_full_disk_keeps_the_old_file(const fs::path& out) {
    const fs::path file = out / "full" / "kept.txt";
    bool ok = check(loupe::write_lines(file, {"the old text"}), "a file");
    (void)std::signal(SIGXFSZ, SIG_IGN);
    rlimit had{};
    getrlimit(RLIMIT_FSIZE, &had);
    const rlimit none{.rlim_cur = 4, .rlim_max = had.rlim_max};
    setrlimit(RLIMIT_FSIZE, &none);
    const bool wrote = loupe::write_lines(file, {"the new text"});
    setrlimit(RLIMIT_FSIZE, &had);
    ok &= check(!wrote, "a write cut short says so");
    return check(loupe::test::read_file(file) == "the old text\n", "and leaves the old file") && ok;
}

bool
a_name_that_is_not_utf8(const fs::path& out) {
    Autanas autanas(out / "bytes");
    std::string why;
    return check(!autanas.add(out / "caf\xe9", &why) && autanas.added().empty() && !why.empty(),
                 "a folder JSON cannot spell is refused: " + why);
}
#endif

} // namespace

int
main(int argc, char** argv) {
    const auto made = loupe::test::out_dir(argc, argv, TEST);
    if (!made) {
        return 2;
    }
    const fs::path out = loupe::real_path(*made);
    const fs::path autana = out / "autana";
    const fs::path tool = autana / fs::path(loupe::packages::PACK_TOOL);
    fs::create_directories(tool.parent_path());
    loupe::test::write_file(tool, "");
    bool ok = what_add_takes(out, autana);
    ok &= what_is_kept(out, autana);
    ok &= a_failed_write_changes_nothing(out, autana);
    ok &= a_corrupt_file_is_kept_aside(out, autana);
    ok &= a_link_is_its_target(out, autana);
    ok &= a_header_is_read_in_part(out);
#if defined(_WIN32)
    ok &= a_folder_has_one_spelling(autana);
    ok &= a_share_stays_a_share(out);
#else
    ok &= a_full_disk_keeps_the_old_file(out);
    ok &= a_name_that_is_not_utf8(out);
#endif
    return ok ? 0 : 1;
}
