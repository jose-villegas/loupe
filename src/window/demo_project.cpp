#include "window/demo_project.hpp"

#include <SDL3/SDL.h>

#include <algorithm>
#include <format>
#include <stop_token>
#include <string>
#include <system_error>
#include <vector>

#include "failure.hpp"
#include "imgui.h"
#include "paths.hpp"
#include "ui/draw_failure.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "window/panels.hpp"
#include "window/visuals.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The folder in Documents a person's Loupe projects go in.
constexpr const char LOUPE_FOLDER[] = "Loupe";
// The dialog's text wraps at this many of the font's heights.
constexpr float DIALOG_WIDTH = 30.0F;

// `files` named up to the first few, then counted.
std::string
named(const std::vector<std::string>& files) {
    constexpr size_t NAMED = 3;
    std::string text;
    for (size_t i = 0; i < std::min(files.size(), NAMED); i++) {
        text += "\n" + files[i];
    }
    if (files.size() > NAMED) {
        text += std::format("\nand {} more", files.size() - NAMED);
    }
    return text;
}

} // namespace

fs::path
demos_folder() {
    const char* base = SDL_GetUserFolder(SDL_FOLDER_DOCUMENTS);
    base = base != nullptr ? base : SDL_GetUserFolder(SDL_FOLDER_HOME);
    // SDL ends a folder with a separator.
    return (base != nullptr ? from_utf8(base) : fs::current_path()) / LOUPE_FOLDER / from_utf8(project::DEMOS_NAME);
}

void
ask_folder(DemoProject& demos, const fs::path& folder) {
    demos.ask = true;
    demos.why.clear();
    const std::string text = utf8(fs::path(folder).make_preferred());
    demos.folder = {};
    text.copy(demos.folder.data(), demos.folder.size() - 1);
}

fs::path
asked_folder(const DemoProject& demos) {
    return from_utf8(demos.folder.data());
}

void
start_demos(DemoProject& demos, const fs::path& folder, bool from_dialog) {
    demos.why.clear();
    demos.from_dialog = from_dialog;
    demos.job.start([folder = folder.has_filename() ? folder : folder.parent_path()](const std::stop_token& stop) {
        DemoProject::Landed landed{.folder = folder, .why = "", .opened = {}};
        if (project::read_demos(folder) || project::copy_demos(folder, &landed.why, stop)) {
            landed.opened = project::refresh_demos(folder, stop);
        }
        return landed;
    });
}

std::optional<DemoProject::Landed>
DemoProject::take(bool closing) {
    if (closing) {
        return std::nullopt;
    }
    if (job.cancelled()) {
        (void)job.take();
        return std::nullopt;
    }
    return job.take();
}

void
draw_demo_dialog(DemoProject& demos) {
    demos.browse = false;
    demos.go = false;
    if (demos.ask) {
        demos.close = false;
        ImGui::OpenPopup(DEMO_PROJECT.title.data());
        demos.ask = false;
    }
    const ui::DialogType type = demos.why.empty() ? ui::DialogType::None : ui::DialogType::Error;
    const ui::Modal modal = ui::begin_modal(DEMO_PROJECT.title.data(), type);
    const bool copying = demos.job.running() && demos.from_dialog && !demos.job.cancelled();
    if (modal == ui::Modal::Dismissed && copying) {
        demos.job.cancel();
    }
    if (modal != ui::Modal::Open) {
        return;
    }
    const float width = ImGui::GetFontSize() * DIALOG_WIDTH;
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + width);
    if (!demos.why.empty()) {
        ui::draw_failure(headline(demos.why), detail(demos.why), /*highlight=*/false);
        ImGui::Spacing();
    }
    ImGui::TextUnformatted("Open Sponza, Bistro and Capybara in Sponza as a project. "
                           "The copy in this folder is yours to edit and save.");
    ImGui::TextDisabled("Nothing else needs installing to play or edit a demo.");
    ImGui::PopTextWrapPos();
    ImGui::BeginDisabled(copying);
    ImGui::SetNextItemWidth(width - ImGui::CalcTextSize("Folder").x - ImGui::GetStyle().ItemInnerSpacing.x);
    ImGui::InputText("Folder", demos.folder.data(), demos.folder.size());
    demos.browse = ImGui::Button(ui::labeled(ui::icon::OPEN, "Browse...").data());
    ImGui::EndDisabled();
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + width);
    if (copying) {
        ui::draw_wait_notice(ui::wait_notice("Copying the demo project", demos.job.elapsed_s()), false, width);
    }
    ImGui::PopTextWrapPos();
    std::error_code error;
    const bool exists = fs::exists(asked_folder(demos) / project::DEMOS_FILE, error);
    ui::modal_actions({"Cancel", exists ? "Open" : "Copy and open"});
    const bool cancelled = ImGui::Button("Cancel");
    ImGui::SameLine();
    ImGui::BeginDisabled(copying || demos.folder.front() == '\0');
    demos.go = ui::accent_button(exists ? "Open" : "Copy and open");
    ImGui::EndDisabled();
    if (cancelled) {
        if (copying) {
            demos.job.cancel();
        }
        ImGui::CloseCurrentPopup();
    }
    if (demos.close) {
        ImGui::CloseCurrentPopup();
    }
    ImGui::EndPopup();
}

bool
draw_demo_notice(const project::DemosOpened& opened) {
    switch (opened.refresh) {
        case project::DemoRefresh::Edited:
            ui::hint(
                std::format("This Loupe carries other demos than this copy, which was edited and so is left as it is. "
                            "Edited:{}",
                            named(opened.edited))
                    .c_str());
            break;
        case project::DemoRefresh::Failed:
            ui::draw_failure(headline(opened.why), detail(opened.why));
            ui::hint("This Loupe carries other demos than this copy, which is left as it is.");
            break;
        case project::DemoRefresh::Current:
        case project::DemoRefresh::Refreshed: return false;
    }
    return ImGui::Button("Open a fresh copy");
}

std::optional<fs::path>
draw_demo_scenes(const fs::path& root) {
    ImGui::SeparatorText("Demo scenes");
    if (ImGui::Button("Capybara in Sponza")) {
        return root / project::WALK_FOLDER / "sponza.scene.toml";
    }
    ImGui::TextWrapped("Scrub the run in Timeline. Select capybara.position and open Curves to edit the motion.");
    ImGui::Spacing();
    if (ImGui::Button("Sponza")) {
        return root / "sponza" / "sponza.scene.toml";
    }
    ui::flow(ui::button_width("Bistro"));
    if (ImGui::Button("Bistro")) {
        return root / "bistro" / "bistro.scene.toml";
    }
    return std::nullopt;
}

} // namespace loupe::window
