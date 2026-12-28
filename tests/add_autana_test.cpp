// Packages' Add... (src/window/add_autana.cpp) without a window: what a press
// of Add leads to for a folder, for an address and for one with a password,
// a repository on this disk standing in for one elsewhere.
#include <chrono>
#include <filesystem>
#include <functional>
#include <string>
#include <thread>
#include <vector>

#include "autana_folder.hpp"
#include "checks.hpp"
#include "engine/autana.hpp"
#include "failure.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "tools.hpp"
#include "window/add_autana.hpp"
#include "window/fonts.hpp"

namespace fs = std::filesystem;
using loupe::window::AddAutana;

namespace {

constexpr const char TEST[] = "add_autana_test";
constexpr loupe::test::Checks check{TEST};
constexpr auto LANDS_WITHIN = std::chrono::seconds(60);
// Longer than a wait goes without its bar, and Cancel.
constexpr auto BAR_SHOWN = std::chrono::milliseconds(600);
constexpr float DISPLAY = 512;

struct Case {
    loupe::packages::Fetched store;
    loupe::packages::RendererTrust trust;
    AddAutana add;

    // Presses Add, and steps until `done` or a folder, which it gives.
    fs::path
    pressed(const std::function<bool()>& done) {
        add.add();
        const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
        while (std::chrono::steady_clock::now() < until) {
            if (const auto folder = add.step(store, trust)) {
                return *folder;
            }
            if (done()) {
                break;
            }
            std::this_thread::sleep_for(std::chrono::milliseconds(1));
        }
        return {};
    }

    bool
    refused() const {
        return !add.why().empty();
    }
};

bool
git(const fs::path& in, const std::vector<std::vector<std::string>>& steps) {
    std::string why;
    for (std::vector<std::string> args : steps) {
        args.insert(args.begin(), {"-c", "user.name=Test", "-c", "user.email=test@example.invalid"});
        if (!loupe::git_in(in, args, in / "git.log", &why)) {
            return check(false, why);
        }
    }
    return true;
}

bool
a_password_leaves_the_field(Case& at) {
    at.add.show("https://me:hunter2@127.0.0.1:1/autana.git#dev");
    (void)at.pressed([&] { return at.refused(); });
    bool ok = check(at.add.text() == "https://127.0.0.1:1/autana.git#dev", "the field: " + std::string(at.add.text()));
    ok &= check(loupe::headline(at.add.why()) == "Nothing answers at 127.0.0.1", "Git was asked: " + at.add.why());
    at.add.show();
    return check(at.add.text().empty() && !at.refused(), "shown anew, it is empty") && ok;
}

// One frame of Add..., with Cancel pressed if asked for: whether the field is there.
bool
field_drawn(AddAutana& add, bool cancel) {
    ImGui::NewFrame();
    ImGui::Begin("add", nullptr, ImGuiWindowFlags_NoDecoration);
    if (cancel) {
        ImGui::ActivateItemByID(ImGui::GetID("Cancel")); // at the next frame
    }
    ImGui::LogToBuffer();
    add.draw();
    const std::string text = ImGui::GetCurrentContext()->LogBuffer.c_str();
    ImGui::LogFinish();
    ImGui::End();
    ImGui::EndFrame();
    return text.find("Browse...") != std::string::npos;
}

// Steps until the field is drawn, or is not.
bool
stepped_until(Case& at, bool field) {
    const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
    while (field_drawn(at.add, false) != field && std::chrono::steady_clock::now() < until) {
        (void)at.add.step(at.store, at.trust);
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    return field_drawn(at.add, false) == field;
}

// An address that would be refused, cancelled before it is: back to the field, with nothing called a failure.
bool
cancelled_is_no_failure(Case& at) {
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = ImVec2(DISPLAY, DISPLAY);
    loupe::window::load_fonts();
    at.add.show("https://127.0.0.1:1/autana.git");
    at.add.add();
    bool ok = check(stepped_until(at, false), "Git is asked");
    std::this_thread::sleep_for(BAR_SHOWN);
    (void)field_drawn(at.add, true);
    (void)field_drawn(at.add, false);
    ok &= check(stepped_until(at, true) && !at.refused(), "cancelled, it says nothing: " + at.add.why());
    ImGui::DestroyContext();
    return ok;
}

bool
an_address(Case& at, const fs::path& autana) {
    const std::string url = loupe::utf8(autana);
    at.add.show(url + "#main");
    bool ok = check(at.pressed([&] { return at.refused() || !at.add.offered().empty(); }).empty(), "Add only asks");
    ok &=
        check(at.add.offered() == "main dev v1 (tag)", "what is there is offered: " + at.add.offered() + at.add.why());
    const fs::path folder = at.pressed([&] { return at.refused(); });
    ok &= check(!folder.empty() && at.store.source(folder), "Fetch brings it: " + at.add.why());
    ok &= check(at.add.offered().empty(), "and Add closes");
    at.add.show(url + "#main");
    (void)at.pressed([&] { return at.refused() || !at.add.offered().empty(); });
    ok &= check(at.pressed([&] { return at.refused(); }) == folder, "fetched again, it is the one already there");
    return ok;
}

bool
a_folder(Case& at, const fs::path& out, // NOLINT(bugprone-easily-swappable-parameters): the folder, then what is in it
         const fs::path& autana) {
    at.add.show(loupe::utf8(autana));
    bool ok = check(at.pressed([&] { return at.refused(); }) == autana, "an autana's folder at once: " + at.add.why());
    at.add.show(loupe::utf8(out / "plain"));
    ok &= check(at.pressed([&] { return at.refused(); }).empty()
                    && at.add.why().find("is not an autana: it has no") != std::string::npos,
                "a folder that is neither says what it lacks: " + at.add.why());
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    const auto made = loupe::test::out_dir(argc, argv, TEST);
    if (!made) {
        return 2;
    }
    const fs::path out = loupe::real_path(*made);
    const fs::path autana = loupe::test::autana_folder(out / "autana");
    const fs::path header = autana / fs::path(loupe::packages::RENDER_HEADER);
    fs::create_directories(header.parent_path());
    fs::create_directories(out / "plain");
    loupe::test::write_file(header,
                            "#define AUTANA_RENDER_INTERFACE " + std::to_string(AUTANA_RENDER_INTERFACE) + "u\n");
    if (!git(autana, {{"init", "-q", "-b", "main"},
                      {"add", "launcher"},
                      {"commit", "-q", "-m", "one"},
                      {"branch", "dev"},
                      {"tag", "v1"}})) {
        return 1;
    }
    Case at{.store = loupe::packages::Fetched(out / "fetched"), .trust = {.config = out / "config"}, .add = {}};
    bool ok = a_password_leaves_the_field(at);
    ok &= cancelled_is_no_failure(at);
    ok &= a_folder(at, out, autana);
    ok &= an_address(at, autana);
    return ok ? 0 : 1;
}
