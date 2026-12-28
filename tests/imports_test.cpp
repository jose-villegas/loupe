// Which autana makes a project's meshes (src/window/imports.cpp over
// src/window/autana_choice.cpp), without a window: the one the user chose and
// trusts; none while they have not answered; and not one they left, or whose
// trust went, meanwhile. Each autana here is a folder whose importer writes the
// autana's name as the mesh.
#include <chrono>
#include <filesystem>
#include <functional>
#include <string>
#include <thread>

#include "checks.hpp"
#include "engine/autana.hpp"
#include "imgui.h"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/project.hpp"
#include "tools.hpp"
#include "window/autana_choice.hpp"
#include "window/imports.hpp"
#include "window/project_panel.hpp"

namespace fs = std::filesystem;
using loupe::project::ImportStage;
using loupe::window::AutanaChoice;

namespace {

constexpr const char TEST[] = "imports_test";
constexpr loupe::test::Checks check{TEST};
constexpr auto LANDS_WITHIN = std::chrono::seconds(60);
// Longer than a source's files take to settle, so an import not held would have run.
constexpr auto HELD_FOR = loupe::project::ImportQueue::SETTLE * 3;

// Notes that it ran, in a file it keeps open, waits while a file `hold` is beside its autana, then writes the autana's name as the mesh.
constexpr const char IMPORTER[] = R"(import pathlib, sys, time
autana = pathlib.Path(__file__).resolve().parents[3]
ran = open(autana / "ran", "w")
while (autana / "hold").exists():
    time.sleep(0.01)
out = pathlib.Path(sys.argv[sys.argv.index("--out") + 1])
mesh = next(arg for arg in sys.argv if arg.startswith("--mesh=")).removeprefix("--mesh=")
(out / (mesh + ".bundle")).write_text(autana.name)
)";

// Two autanas, settings, and a project whose file names the first of them.
struct Case {
    fs::path out, one, two, assets;
    AutanaChoice choice;
    loupe::window::ProjectView view;
    std::string why;

    explicit Case(const fs::path& folder, const std::string& named = "../one")
        : out(loupe::real_path(folder)), one(autana("one")), two(autana("two")), assets(out / "project" / "assets"),
          choice(out / "config") {
        const fs::path file = out / "project" / "loupe.project.toml";
        fs::create_directories(assets);
        loupe::test::write_file(file, "name = 'meshes'\nroots = ['assets']\nautana = '" + named + "'\n");
        if (const auto project = loupe::project::read_project(file, &why)) {
            choice.open(*project);
            loupe::window::open_view(view, *project, true);
        }
    }

    fs::path
    autana(const std::string& name) const {
        const fs::path folder = loupe::real_path(out) / name;
        const fs::path tools = folder / "launcher" / "tools";
        loupe::test::put(tools / "render" / "render_library.h",
                         "#define AUTANA_RENDER_INTERFACE " + std::to_string(AUTANA_RENDER_INTERFACE) + "u\n");
        loupe::test::put(tools / "r3d" / "build_pack.py", "");
        loupe::test::put(tools / "r3d" / "mesh_import.py", IMPORTER);
        return folder;
    }

    bool
    use(const fs::path& folder) {
        return choice.trust(folder, {}, &why) && choice.choose(folder, false, &why);
    }

    // A mesh comes into the project, as saved there by another program.
    void
    comes(const std::string& name) {
        loupe::test::write_file(assets / (name + ".mtl"), "newmtl clay\n");
        loupe::test::write_file(assets / (name + ".obj"),
                                "mtllib " + name + ".mtl\nv 0 0 0\nv 1 0 0\nv 0 1 0\nusemtl clay\nf 1 2 3\n");
        loupe::window::rescan(view);
        view.imports.queue.want(assets / (name + ".obj"));
    }

    // One tick, as the window does it.
    void
    tick() {
        (void)choice.poll();
        const auto [made, distrusted] =
            loupe::window::run_imports(view, choice.trusted(), loupe::tool_checkout(), !choice.ready());
        if (distrusted) {
            choice.look();
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(5));
    }

    bool
    until(const std::function<bool()>& holds, std::chrono::steady_clock::duration within = LANDS_WITHIN) {
        const auto end = std::chrono::steady_clock::now() + within;
        while (!holds() && std::chrono::steady_clock::now() < end) {
            tick();
        }
        return holds();
    }

    ImportStage
    stage(const std::string& name) const {
        return view.imports.queue.state(assets / (name + ".obj")).stage;
    }

    bool
    lands(const std::string& name) {
        return until([&] { return stage(name) == ImportStage::Imported || stage(name) == ImportStage::Failed; });
    }

    // Whose importer made `name`'s mesh; empty for none.
    std::string
    maker(const std::string& name) const {
        const fs::path mesh = assets / (name + ".bundle");
        return fs::exists(mesh) ? loupe::test::read_file(mesh) : "";
    }
};

bool
none_before_the_answer(const fs::path& out) {
    Case at(out / "asked");
    at.comes("shape");
    const bool ran = at.until([&] { return at.stage("shape") != ImportStage::Waiting; }, HELD_FOR);
    bool ok = check(at.choice.question().has_value(), "the folder the project names is asked about: " + at.why);
    ok &= check(!ran && at.maker("shape").empty() && !fs::exists(at.one / "ran"),
                "until that is answered a mesh waits, and no autana makes it");
    const bool answered = at.use(at.one) && at.lands("shape");
    ok &= check(answered && at.maker("shape") == "one",
                "answered, the autana chosen makes it: '" + at.maker("shape") + "' " + at.why);
    return ok;
}

// A git address in the project's file, which nothing is fetched from yet.
bool
none_for_an_address(const fs::path& out) {
    Case at(out / "address", "https://host.invalid/autana.git#dev");
    at.comes("shape");
    const bool ran = at.until([&] { return at.stage("shape") != ImportStage::Waiting; }, HELD_FOR);
    return check(at.choice.question() && !ran && at.maker("shape").empty(),
                 "while an address is asked about a mesh waits too: " + at.why);
}

// Packages moves an autana's files, or takes its folder away, with an import running from it.
bool
a_folder_let_go(const fs::path& out) {
    Case at(out / "removed");
    loupe::test::write_file(at.one / "hold", "");
    at.comes("shape");
    bool ok = check(at.use(at.one) && at.until([&] { return fs::exists(at.one / "ran"); }),
                    "an importer runs from a folder: " + at.why);
    loupe::window::let_go(at.view, at.one);
    std::error_code error;
    const bool gone = loupe::rename_retried(at.one, at.out / "taken", error);
    ok &= check(gone, "which can go: " + error.message());
    const bool landed = at.use(at.two) && at.lands("shape");
    ok &= check(landed && at.maker("shape") == "two", "the mesh made after it by '" + at.maker("shape") + "'");
    return ok;
}

bool
the_one_chosen_meanwhile(const fs::path& out) {
    Case at(out / "moved");
    loupe::test::write_file(at.one / "hold", "");
    at.comes("shape");
    bool ok = check(at.use(at.one) && at.until([&] { return fs::exists(at.one / "ran"); }),
                    "the first autana's importer runs: " + at.why);
    ok &= check(at.use(at.two), "and another is chosen: " + at.why);
    // Let go only once the tick that follows the choice has gone by.
    at.tick();
    fs::remove(at.one / "hold");
    const bool landed = at.lands("shape");
    ok &= check(landed && at.maker("shape") == "two",
                "the mesh is made by the one chosen now, not '" + at.maker("shape") + "'");
    return ok;
}

bool
no_trust_no_run(const fs::path& out) {
    Case at(out / "distrusted");
    bool ok = check(at.use(at.one), "a chosen autana: " + at.why);
    ok &= check(at.choice.trusted().remove(at.one), "its trust taken away by another window");
    at.comes("shape");
    (void)at.until([&] { return at.choice.question().has_value() || fs::exists(at.one / "ran"); });
    ok &= check(!fs::exists(at.one / "ran") && at.maker("shape").empty(), "its importer does not run");
    ok &= check(at.choice.question().has_value() && at.stage("shape") == ImportStage::Waiting,
                "it is asked about again, and the mesh waits");
    const bool moved = at.use(at.two) && at.lands("shape");
    ok &= check(moved && at.maker("shape") == "two", "for the one trusted: '" + at.maker("shape") + "' " + at.why);
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    const auto out = loupe::test::out_dir(argc, argv, TEST);
    if (!out) {
        return 2;
    }
    ImGui::CreateContext(); // the view's filter is ImGui's
    bool ok = none_before_the_answer(*out);
    ok &= none_for_an_address(*out);
    ok &= the_one_chosen_meanwhile(*out);
    ok &= a_folder_let_go(*out);
    ok &= no_trust_no_run(*out);
    loupe::set_tool_checkout({});
    ImGui::DestroyContext();
    return ok ? 0 : 1;
}
