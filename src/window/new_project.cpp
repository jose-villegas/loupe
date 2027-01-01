#include "window/new_project.hpp"

#include <format>
#include <system_error>

#include "imgui.h"
#include "paths.hpp"
#include "project/authoring.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "window/demo_project.hpp"
#include "window/visuals.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The dialog's text wraps at this many of the font's heights.
constexpr float DIALOG_WIDTH = 30.0F;
constexpr const char FIRST_NAME[] = "My project";

// `text` into `field`, cut to what it holds.
template <size_t N>
void
fill(std::array<char, N>& field, const std::string& text) {
    field = {};
    text.copy(field.data(), field.size() - 1);
}

} // namespace

void
ask_new_project(NewProject& dialog) {
    dialog = {};
    dialog.ask = true;
    const fs::path location = demos_folder().parent_path();
    set_location(dialog, location);
    std::string name = FIRST_NAME;
    std::error_code error;
    for (int i = 2; fs::exists(location / from_utf8(name), error); i++) {
        name = std::format("{} {}", FIRST_NAME, i);
    }
    fill(dialog.name, name);
}

void
set_location(NewProject& dialog, const fs::path& folder) {
    fill(dialog.location, utf8(fs::path(folder).make_preferred()));
}

fs::path
new_project_folder(const NewProject& dialog) {
    return from_utf8(dialog.location.data()) / from_utf8(dialog.name.data());
}

void
draw_new_project(NewProject& dialog) {
    dialog.browse = false;
    dialog.go = false;
    if (dialog.ask) {
        ImGui::OpenPopup(NEW_PROJECT.title.data());
        dialog.ask = false;
    }
    const ui::DialogType type = dialog.why.empty() ? ui::DialogType::None : ui::DialogType::Error;
    if (ui::begin_modal(NEW_PROJECT.title.data(), type) != ui::Modal::Open) {
        return;
    }
    const float width = ImGui::GetFontSize() * DIALOG_WIDTH;
    if (!dialog.why.empty()) {
        ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + width);
        ImGui::TextUnformatted(dialog.why.c_str());
        ImGui::PopTextWrapPos();
        ImGui::Spacing();
    }
    const float field = width - ImGui::CalcTextSize("Location").x - ImGui::GetStyle().ItemInnerSpacing.x;
    ImGui::SetNextItemWidth(field);
    bool typed = ImGui::InputText("Name", dialog.name.data(), dialog.name.size());
    ImGui::SetNextItemWidth(field);
    typed |= ImGui::InputText("Location", dialog.location.data(), dialog.location.size());
    if (typed) {
        dialog.why.clear();
    }
    dialog.browse = ImGui::Button(ui::labeled(ui::icon::OPEN, "Browse...").data());
    const std::string refused = dialog.location.front() == '\0' ? std::string("Give the folder the project goes in")
                                                                : project::folder_name_refused(dialog.name.data());
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + width);
    if (dialog.why.empty()) {
        if (!refused.empty()) {
            ImGui::TextDisabled("%s", refused.c_str());
        } else {
            ImGui::TextDisabled("Makes %s with an empty scene",
                                utf8(new_project_folder(dialog).make_preferred()).c_str());
        }
    }
    ImGui::PopTextWrapPos();
    ui::modal_actions({"Cancel", "Create"});
    const bool cancelled = ImGui::Button("Cancel");
    ImGui::SameLine();
    ImGui::BeginDisabled(!refused.empty());
    dialog.go = ui::accent_button("Create");
    ImGui::EndDisabled();
    if (cancelled || dialog.close) {
        ImGui::CloseCurrentPopup();
        dialog.close = false;
    }
    ImGui::EndPopup();
}

} // namespace loupe::window
