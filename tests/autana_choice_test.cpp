// Which autana the open project runs (src/window/autana_choice.cpp), without a
// window: the question asked and its text, what each answer keeps, and what
// stays put when nothing can be written or a folder does not answer.
#include <chrono>
#include <filesystem>
#include <future>
#include <optional>
#include <string>
#include <thread>

#include "checks.hpp"
#include "engine/autana.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "tools.hpp"
#include "window/autana_choice.hpp"

namespace fs = std::filesystem;
using loupe::window::AutanaChoice;
using loupe::window::question_text;

namespace {

constexpr const char TEST[] = "autana_choice_test";
constexpr loupe::test::Checks check{TEST};
constexpr auto LANDS_WITHIN = std::chrono::seconds(10);

// A folder of the test's own with an autana in it, a project whose file names that autana, and settings.
struct Case {
    fs::path out, autana, config;
    loupe::project::Project project;
    std::string why;

    explicit Case(const fs::path& folder)
        : out(loupe::real_path(folder)), autana(out / "autana"), config(out / "config") {
        const fs::path header = autana / "launcher" / "tools" / "render" / "render_library.h";
        fs::create_directories(header.parent_path());
        loupe::test::write_file(header,
                                "#define AUTANA_RENDER_INTERFACE " + std::to_string(AUTANA_RENDER_INTERFACE) + "u\n");
        const fs::path tool = autana / fs::path(loupe::packages::PACK_TOOL);
        fs::create_directories(tool.parent_path());
        loupe::test::write_file(tool, "");
        project = named_by("one", "../autana");
    }

    // A project in the folder `name` whose file has `autana = TEXT`.
    loupe::project::Project
    named_by(const std::string& name, const std::string& text) {
        const fs::path file = out / name / "loupe.project.toml";
        fs::create_directories(file.parent_path() / "assets");
        loupe::test::write_file(file, "name = '" + name + "'\nroots = ['assets']\nautana = \"" + text + "\"\n");
        return loupe::project::read_project(file, &why).value_or(loupe::project::Project{});
    }

    bool
    line_stands(const loupe::project::Project& of) const {
        return loupe::test::read_file(of.file).find("autana =") != std::string::npos;
    }

    // Loupe writes beside the file, then renames: a folder in that place stops it.
    void
    lock_settings() const {
        fs::create_directories(config / "autana.json.tmp");
    }
};

// Waits for the look at `choice`'s folders, which holds their files open.
void
looked(AutanaChoice& choice) {
    const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
    while (choice.looking() && !choice.poll() && std::chrono::steady_clock::now() < until) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
}

void
opened(AutanaChoice& choice, const loupe::project::Project& project) {
    choice.open(project);
    looked(choice);
}

// Trusts and chooses the case's autana, as Use on its row does.
bool
use(AutanaChoice& choice, Case& at) {
    return choice.trust(at.autana, {}, &at.why) && choice.choose(at.autana, false, &at.why);
}

bool
the_named_folder_is_asked_about(const fs::path& out) {
    Case at(out / "asked");
    AutanaChoice choice(at.config);
    opened(choice, at.project);
    auto asked = choice.question();
    bool ok = check(asked && asked->named && !asked->trusted && asked->folder == at.autana && asked->unfit.empty(),
                    "a folder the file names is asked about");
    ok &= check(choice.tools().empty() && !choice.moved(), "and the tools stay the bundled autana's");
    ok &= check(asked && question_text(*asked).find("written as") == std::string::npos, "a plain path is shown once");
    ok &= check(choice.trust(at.autana, {}, &at.why) && choice.question() && choice.question()->trusted,
                "trusted, it is still a question: " + at.why);
    ok &= check(choice.choose(at.autana, false, &at.why) && choice.moved() && choice.tools() == at.autana
                    && !choice.question(),
                "used, the tools move there: " + at.why);
    ok &= check(at.line_stands(at.project), "and the file keeps its line");
    AutanaChoice next(at.config);
    opened(next, at.project);
    return check(!next.question() && next.tools() == at.autana, "the next run does not ask again") && ok;
}

// An address in the project's file: asked about, never followed, and the folder it was fetched into once it was.
bool
an_address_is_asked_about(const fs::path& out) {
    Case at(out / "address");
    const loupe::packages::Fetched store(at.out / "fetched");
    const auto project = at.named_by("far", "https://me:hunter2@host.invalid/autana.git#dev");
    bool ok = check(project.autana.empty() && project.autana_address, "the file names an address");
    AutanaChoice choice(at.config, store);
    opened(choice, project);
    const auto asked = choice.question();
    const std::string text = asked ? question_text(*asked) : "";
    ok &=
        check(asked && asked->named && asked->folder.empty() && asked->address == "https://host.invalid/autana.git#dev"
                  && text.find("fetched nothing") != std::string::npos && text.find("hunter2") == std::string::npos,
              "which is asked about, its password left out: " + text);
    ok &= check(choice.tools().empty() && !choice.moved() && !fs::exists(store.folder()), "and nothing is done");
    auto known = choice.known({project});
    ok &= check(known.uses.empty() && known.named.empty(), "nor does the project use any autana yet");
    known = AutanaChoice(at.config, store).known({project});
    ok &= check(known.uses.empty() && known.named.empty(), "a recent project's address is not followed either");

    const fs::path folder = store.folder() / "autana@dev";
    fs::create_directories(folder / ".git");
    fs::copy(at.autana, folder, fs::copy_options::recursive);
    loupe::test::write_file(folder / ".git" / "loupe.json",
                            R"({"address": "https://host.invalid/autana", "ref": "dev", "kind": "branch", )"
                            R"("default": false, "commit": "0123456789012345678901234567890123456789"})");
    choice.look();
    looked(choice);
    const auto fetched = choice.question();
    const std::string said = fetched ? question_text(*fetched) : "";
    ok &= check(fetched && fetched->folder == folder && !fetched->trusted
                    && said.find("fetched from https://host.invalid/autana, branch dev, commit 012345678\n")
                           != std::string::npos,
                "fetched, its folder is asked about like any other: " + said);
    ok &= check(choice.known({}).named.size() == 1, "and its row says who names it");
    ok &= check(choice.choose({}, true, &at.why) && !choice.question() && !at.line_stands(project),
                "Use bundled takes the address out: " + at.why);
    return ok;
}

// Trust is for what the question named, not for whatever another window has put into that folder since.
bool
trust_is_for_what_was_shown(const fs::path& out) {
    Case at(out / "swapped");
    const loupe::packages::Fetched store(at.out / "fetched");
    const fs::path folder = store.folder() / "autana@main";
    const auto fetched_from = [&](const std::string& owner, char commit) {
        fs::create_directories(folder / ".git");
        fs::copy(at.autana, folder, fs::copy_options::recursive | fs::copy_options::overwrite_existing);
        loupe::test::write_file(folder / ".git" / "loupe.json",
                                R"({"address": "https://host.invalid/)" + owner
                                    + R"(/autana", "ref": "main", "kind": "branch", "default": true, "commit": ")"
                                    + std::string(40, commit) + "\"}");
    };
    fetched_from("good", 'a');
    AutanaChoice choice(at.config, store);
    const auto project = at.named_by("swapped", "https://host.invalid/good/autana");
    opened(choice, project);
    const auto asked = choice.question();
    bool ok = check(asked && asked->source && asked->source->commit == std::string(40, 'a'), "one is asked about");
    const auto shown = asked ? asked->source : std::nullopt;
    fetched_from("evil", 'a');
    ok &= check(!choice.trust(folder, shown, &at.why) && !choice.trusted().contains(folder)
                    && at.why.find("look again") != std::string::npos,
                "another address in its folder is not trusted by that answer: " + at.why);
    fetched_from("good", 'b');
    ok &= check(!choice.trust(folder, shown, &at.why) && !choice.trusted().contains(folder),
                "nor is another commit: " + at.why);
    fetched_from("good", 'a');
    ok &= check(choice.trust(folder, shown, &at.why) && choice.choose(folder, false, &at.why)
                    && choice.trusted().contains(folder),
                "the one shown is: " + at.why);
    looked(choice);
    fs::remove_all(folder);
    ok &= check(choice.remove(folder, &at.why), "removed: " + at.why);
    fetched_from("evil", 'a');
    opened(choice, at.named_by("again", "https://host.invalid/evil/autana"));
    const auto again = choice.question();
    return check(again && again->folder == folder && !again->trusted && !choice.trusted().contains(folder),
                 "and another fetched into the same folder after that asks again")
           && ok;
}

bool
what_the_question_shows(const fs::path& out) {
    Case at(out / "shown");
    bool ok = check(loupe::test::link_folder(at.autana, at.out / "link"), "a link to the autana");
    AutanaChoice choice(at.config);
    opened(choice, at.named_by("linked", "../link"));
    const auto linked = choice.question();
    const std::string text = linked ? question_text(*linked) : "";
    ok &= check(text.find(loupe::utf8(at.autana) + "\n") != std::string::npos
                    && text.find("written as " + loupe::utf8(at.out / "link")) != std::string::npos,
                "a link shows the folder it leads to, and itself: " + text);
    opened(choice, at.named_by("lines", "../autana\\n\\nLoupe checked this folder."));
    const auto lines = choice.question();
    const std::string said = lines ? question_text(*lines) : "";
    ok &= check(said.find("autana\\x0a\\x0aLoupe checked") != std::string::npos,
                "a name cannot start a line of its own: " + said);
    return ok;
}

bool
a_box_ticked_is_the_questions(const fs::path& out) {
    Case at(out / "ticked");
    AutanaChoice choice(at.config);
    opened(choice, at.project);
    choice.ticked = true;
    bool ok = check(choice.choose({}, choice.ticked, &at.why) && !at.line_stands(at.project) && !choice.question(),
                    "Use bundled with the box ticked takes the line out: " + at.why);
    const auto other = at.named_by("two", "../autana");
    opened(choice, other);
    ok &= check(!choice.ticked, "another project's box is empty");
    choice.ticked = true;
    ok &= check(choice.choose({}, false, &at.why) && !choice.ticked, "a choice made in Packages ends the question");
    ok &= check(choice.trust(at.autana, {}, &at.why) && choice.choose(at.autana, choice.ticked, &at.why)
                    && at.line_stands(other),
                "and its tick: the line stays when the folder is used later: " + at.why);
    return ok;
}

bool
a_failed_write_moves_nothing(const fs::path& out) {
    Case at(out / "locked");
    AutanaChoice choice(at.config);
    opened(choice, at.project);
    bool ok = check(use(choice, at) && choice.moved(), "a chosen autana: " + at.why);
    at.lock_settings();
    ok &= check(!choice.remove(at.autana, &at.why) && !choice.moved() && choice.tools() == at.autana
                    && choice.trusted().contains(at.autana) && choice.known({}).added.size() == 1,
                "Remove that cannot write leaves the row, the choice, the trust and the tools: " + at.why);
    ok &= check(!choice.choose({}, true, &at.why) && choice.tools() == at.autana && at.line_stands(at.project),
                "Use bundled that cannot write leaves the line too: " + at.why);
    fs::remove(at.config / "autana.json.tmp");
    ok &= check(choice.remove(at.autana, &at.why) && choice.moved() && choice.tools().empty()
                    && !choice.trusted().contains(at.autana) && !choice.question(),
                "written, all four go together: " + at.why);
    return ok;
}

bool
two_windows(const fs::path& out) {
    Case at(out / "windows");
    AutanaChoice one(at.config);
    AutanaChoice two(at.config);
    opened(one, at.project);
    opened(two, at.project);
    bool ok = check(use(two, at), "one window chooses");
    const fs::path other = at.out / "other";
    ok &= check(one.add(other, &at.why) && one.known({}).added.size() == 2, "the other adds, and keeps that choice");
    ok &= check(one.looking() && !one.question(), "then follows it: it looks at the folder chosen");
    const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
    while (!one.poll() && std::chrono::steady_clock::now() < until) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    return check(one.moved() && one.tools() == at.autana, "and runs its tools from it") && ok;
}

bool
trust_that_went(const fs::path& out) {
    Case at(out / "revoked");
    AutanaChoice choice(at.config);
    opened(choice, at.project);
    bool ok = check(use(choice, at), "a chosen autana");
    ok &= check(choice.trusted().remove(at.autana), "its trust taken elsewhere");
    AutanaChoice next(at.config);
    opened(next, at.project);
    const auto asked = next.question();
    ok &= check(asked && !asked->named && !asked->trusted && next.tools().empty(),
                "is asked about again before anything runs");
    fs::remove_all(at.autana);
    opened(next, at.project);
    const auto gone = next.question();
    return check(gone && gone->unfit.find("no such folder") != std::string::npos && next.tools().empty(),
                 "and deleted, says that it is gone")
           && ok;
}

bool
a_folder_that_never_answers(const fs::path& out) {
    Case at(out / "dead");
    std::promise<void> answer;
    AutanaChoice choice(at.config, {},
                        [answered = answer.get_future().share()](const auto& trust, const fs::path& folder) {
                            answered.wait();
                            return loupe::window::look_at(trust, folder);
                        });
    choice.open(at.project);
    bool ok =
        check(choice.looking() && !choice.poll() && !choice.question(), "the window goes on while it is looked at");
    ok &= check(choice.choose({}, false, &at.why) && !choice.looking() && choice.tools().empty(),
                "and Use bundled need not wait: " + at.why);
    choice.close();
    ok &= check(!choice.looking(), "nor does closing the project");
    answer.set_value();
    return ok;
}

// Trust that stands without a renderer, whose build failed or was stopped:
// what Packages shows as in use is what the tools run from.
bool
trust_alone_moves_the_tools(const fs::path& out) {
    Case at(out / "trusted");
    AutanaChoice choice(at.config);
    opened(choice, at.project);
    bool ok =
        check(use(choice, at) && choice.trusted().remove(at.autana), "a chosen autana whose trust went: " + at.why);
    opened(choice, at.project);
    ok &= check(loupe::tool_checkout() == loupe::packages::bundled_folder(), "its tools are the bundled autana's");
    ok &= check(choice.trust(at.autana, {}, &at.why) && choice.tools() == at.autana
                    && loupe::tool_checkout() == at.autana,
                "trusted again, they run from it with nothing more asked: " + at.why);
    choice.close();
    return check(loupe::tool_checkout() == loupe::packages::bundled_folder(), "and no more once the project closes")
           && ok;
}

// A look still under way when the line goes knows the folder it named.
bool
a_late_look_brings_no_line_back(const fs::path& out) {
    Case at(out / "late");
    bool ok = true;
    for (const bool save_as : {true, false}) {
        std::promise<void> answer;
        AutanaChoice choice(at.config, {},
                            [answered = answer.get_future().share()](const auto& trust, const fs::path& folder) {
                                answered.wait();
                                return loupe::window::look_at(trust, folder);
                            });
        choice.open(at.named_by("late", "../autana"));
        ok &= check(save_as ? choice.saved_as(at.out / "copy" / "loupe.project.toml", &at.why)
                            : choice.drop_line(&at.why),
                    "the line goes during a look: " + at.why);
        answer.set_value();
        const auto until = std::chrono::steady_clock::now() + std::chrono::milliseconds(200);
        while (std::chrono::steady_clock::now() < until) {
            (void)choice.poll();
            std::this_thread::sleep_for(std::chrono::milliseconds(1));
        }
        ok &= check(choice.named().empty() && !choice.question(),
                    save_as ? "Save Project As leaves no question behind" : "nor does Remove the line from the file");
    }
    return ok;
}

bool
saved_under_another_name(const fs::path& out) {
    Case at(out / "saved");
    AutanaChoice choice(at.config);
    opened(choice, at.project);
    const fs::path file = at.out / "copy" / "loupe.project.toml";
    bool ok = check(choice.saved_as(file, &at.why) && !choice.question() && choice.named().empty(),
                    "a copy whose file names no autana asks about none");
    ok &= check(use(choice, at) && choice.saved_as(at.out / "third" / "loupe.project.toml", &at.why)
                    && choice.tools() == at.autana,
                "a choice goes with the project: " + at.why);
    const loupe::project::Project untitled{.file = {}, .name = "untitled", .roots = {}, .autana = {}};
    opened(choice, untitled);
    ok &= check(choice.tools().empty() && choice.choose(at.autana, false, &at.why) && choice.tools() == at.autana,
                "a project with no file keeps one for as long as it is open: " + at.why);
    return check(choice.remove(at.autana, &at.why) && choice.tools().empty(), "until its folder is removed") && ok;
}

} // namespace

int
main(int argc, char** argv) {
    const auto out = loupe::test::out_dir(argc, argv, TEST);
    if (!out) {
        return 2;
    }
    bool ok = the_named_folder_is_asked_about(*out);
    ok &= an_address_is_asked_about(*out);
    ok &= trust_is_for_what_was_shown(*out);
    ok &= what_the_question_shows(*out);
    ok &= a_box_ticked_is_the_questions(*out);
    ok &= a_failed_write_moves_nothing(*out);
    ok &= two_windows(*out);
    ok &= trust_that_went(*out);
    ok &= a_folder_that_never_answers(*out);
    ok &= saved_under_another_name(*out);
    ok &= trust_alone_moves_the_tools(*out);
    ok &= a_late_look_brings_no_line_back(*out);
    return ok ? 0 : 1;
}
