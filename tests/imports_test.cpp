// Which autana makes a project's meshes (src/window/imports.cpp over
// src/window/autana_choice.cpp), without a window: the one the user chose and
// trusts; none while they have not answered; and not one they left, or whose
// trust went, meanwhile. Each autana here is a folder whose importer writes the
// autana's name as the mesh. And a drop's copy cancelled in its folder's row, or
// failed, as the Project panel then says it, its rows where they were.
#include <algorithm>
#include <chrono>
#include <cstddef>
#include <filesystem>
#include <functional>
#include <optional>
#include <string>
#include <thread>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "engine/autana.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/project.hpp"
#include "tools.hpp"
#include "window/autana_choice.hpp"
#include "window/fonts.hpp"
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

    // The mesh `shape` comes, and `one`'s importer runs for it until `hold` beside it is removed.
    bool
    held_import() {
        loupe::test::write_file(one / "hold", "");
        comes("shape");
        return use(one) && until([&] { return fs::exists(one / "ran"); });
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
    bool ok = check(at.held_import(), "an importer runs from a folder: " + at.why);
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
    bool ok = check(at.held_import(), "the first autana's importer runs: " + at.why);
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

constexpr float PANEL_WIDTH = 280.0F; // the Project panel's in the window as it first opens
constexpr float DISPLAY = 600.0F;

// One frame of `view`'s panel under the mouse at `mouse`: the item under it, 0 for none.
ImGuiID
panel_frame(loupe::window::ProjectView& view, ImVec2 mouse, bool down, float width = PANEL_WIDTH) {
    ImGui::GetIO().AddMousePosEvent(mouse.x, mouse.y);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, down);
    ImGui::NewFrame();
    ImGui::SetNextWindowPos({0, 0});
    ImGui::SetNextWindowSize({width, DISPLAY});
    ImGui::Begin("Project", nullptr, ImGuiWindowFlags_NoDecoration);
    (void)loupe::window::draw_project(view, {});
    ImGui::End();
    ImGui::EndFrame();
    return ImGui::GetHoveredID();
}

// Where the first item is that a folder's row in `view` has beside it; none for rows alone.
std::optional<ImVec2>
beside_row(loupe::window::ProjectView& view, float width = PANEL_WIDTH) {
    constexpr float STEP = 4.0F;
    std::optional<ImVec2> found;
    for (float y = 0; y < DISPLAY / 4; y += STEP * 2) {
        ImGuiID row = 0;
        for (float x = 0; x < width; x += STEP) {
            (void)panel_frame(view, {x, y}, false, width);
            const ImGuiID at = panel_frame(view, {x, y}, false, width); // an overlapped item is hovered a frame later
            if (!found && row != 0 && at != 0 && at != row) {
                found = ImVec2(x + STEP, y);
            }
            row = at != 0 && row == 0 ? at : row;
        }
    }
    return found;
}

// A copy that goes on until it is stopped, having finished `files`, into the folder `into`.
void
held_copy(Case& at, std::vector<fs::path> files, const std::string& into = "props") {
    at.view.imports.taking_into = at.assets / into;
    at.view.imports.taking.start([files = std::move(files)](const std::stop_token& stop) {
        while (!stop.stop_requested()) {
            std::this_thread::sleep_for(std::chrono::milliseconds(1));
        }
        return loupe::window::Copied{.taken = {.files = files, .left = {}}, .refused = {}};
    });
    std::this_thread::sleep_for(std::chrono::milliseconds(600)); // as long as a wait is not shown
}

bool
a_copy_cancelled(const fs::path& out) {
    Case at(out / "cancelled");
    fs::create_directories(at.assets / "props");
    loupe::window::rescan(at.view);
    bool ok = check(!beside_row(at.view), "a folder's row alone has nothing beside it");
    held_copy(at, {at.assets / "props" / "a.bin", at.assets / "props" / "b.bin"});
    const std::optional<ImVec2> cancel = beside_row(at.view);
    ok &= check(cancel.has_value() && !at.view.imports.taking.cancelled(), "with a copy into it, a button that waits");
    if (!cancel) {
        return false;
    }
    (void)panel_frame(at.view, *cancel, true);
    (void)panel_frame(at.view, *cancel, false);
    ok &= check(at.view.imports.taking.cancelled(), "a click on it ends the copy");
    (void)at.until([&] { return !at.view.imports.taking.running(); });
    const loupe::window::CopyEnd& end = at.view.imports.copy_end;
    ok &= check(end.failed.empty() && end.note == "Copy cancelled: 2 files already copied stay in props", end.note);
    held_copy(at, {});
    at.view.imports.taking.cancel();
    (void)at.until([&] { return !at.view.imports.taking.running(); });
    return check(end.note == "Copy cancelled: nothing was copied", end.note) && ok;
}

// Which row of `view`'s panel, `width` wide, is at each pixel down from its top, 0 for none.
std::vector<ImGuiID>
rows_down(loupe::window::ProjectView& view, float width) {
    constexpr float ARROW = 30.0F; // in from the left, where the folders of a root have their arrow
    std::vector<ImGuiID> rows;
    for (float y = 0; y < DISPLAY / 2; y++) {
        (void)panel_frame(view, {ARROW, y}, false, width);
        rows.push_back(panel_frame(view, {ARROW, y}, false, width));
    }
    return rows;
}

// A copy into a folder whose name leaves its row little room, or none: no row moves, and Cancel is on that row.
bool
rows_stay_put(const fs::path& out) {
    bool ok = true;
    const std::string longest = "a_folder_with_a_name_far_longer_than_the_panel_is_wide";
    for (const std::string& name : {std::string("props"), std::string("brick_wall_textures"), longest}) {
        for (const float width : {PANEL_WIDTH, 200.0F, 160.0F}) {
            const std::string what = name + " in " + std::to_string(static_cast<int>(width)) + " px";
            Case at(out / "rows" / (name.substr(0, 5) + std::to_string(static_cast<int>(width))));
            for (const std::string& folder : {std::string("above"), name, std::string("under")}) {
                fs::create_directories(at.assets / folder);
            }
            loupe::window::rescan(at.view);
            const std::vector<ImGuiID> before = rows_down(at.view, width);
            ok &= check(std::ranges::count(before, 0U) < static_cast<std::ptrdiff_t>(before.size()), what + ": rows");
            held_copy(at, {}, name);
            at.view.imports.copied.expect(4);
            at.view.imports.copied.add(1);
            ok &= check(rows_down(at.view, width) == before, what + ": no row moves for a copy into it");
            const std::optional<ImVec2> cancel = beside_row(at.view, width);
            ok &= check(cancel.has_value(), what + ": Cancel is on its row");
            if (cancel) {
                (void)panel_frame(at.view, *cancel, true, width);
                (void)panel_frame(at.view, *cancel, false, width);
            }
            ok &= check(at.view.imports.taking.cancelled(), what + ": and takes a click");
            ok &= check(rows_down(at.view, width) == before, what + ": nor as it is cancelled");
        }
    }
    return ok;
}

bool
a_copy_failed(const fs::path& out) {
    Case at(out / "failed");
    at.view.imports.drops.push_back({.files = {at.out / "gone.bin"}, .into = at.assets});
    (void)at.until([&] { return !at.view.imports.copy_end.failed.empty(); });
    const loupe::window::CopyEnd& end = at.view.imports.copy_end;
    bool ok = check(end.failed == "Not copied: it is not there (gone.bin)", end.failed);
    ok &= check(end.paths.find(loupe::utf8(at.out / "gone.bin")) != std::string::npos, "its tooltip: " + end.paths);
    (void)panel_frame(at.view, {}, false);
    return check(!end.failed.empty(), "it stays once shown, until a row is clicked") && ok;
}

} // namespace

int
main(int argc, char** argv) {
    const auto out = loupe::test::out_dir(argc, argv, TEST);
    if (!out) {
        return 2;
    }
    ImGui::CreateContext(); // the view's filter is ImGui's
    ImGui::GetIO().BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    ImGui::GetIO().IniFilename = nullptr;
    ImGui::GetIO().DisplaySize = {DISPLAY, DISPLAY};
    loupe::window::load_fonts();
    bool ok = none_before_the_answer(*out);
    ok &= none_for_an_address(*out);
    ok &= the_one_chosen_meanwhile(*out);
    ok &= a_folder_let_go(*out);
    ok &= no_trust_no_run(*out);
    ok &= a_copy_cancelled(*out);
    ok &= a_copy_failed(*out);
    ok &= rows_stay_put(*out);
    loupe::set_tool_checkout({});
    ImGui::DestroyContext();
    return ok ? 0 : 1;
}
