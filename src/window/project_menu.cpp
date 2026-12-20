#include "window/project_menu.hpp"

#include <SDL3/SDL.h>

#include <format>
#include <string>
#include <utility>
#include <vector>

#include "imgui.h"
#include "log/log.hpp"
#include "paths.hpp"
#include "project/authoring.hpp"
#include "project/file_ops.hpp"
#include "window/icons.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The dialog's text wraps at this many of the font's heights.
constexpr float DIALOG_WIDTH = 26.0F;

// The dialog for `task` on `target`, its field holding `name`.
void
ask(ProjectMenu& menu, FileTask task, const fs::path& target, const std::string& name = {}) {
    menu = {};
    menu.ask = true;
    menu.task = task;
    menu.target = target;
    name.copy(menu.name.data(), menu.name.size() - 1);
}

// Shows `folder` in the system's file manager.
void
show_folder(const fs::path& folder) {
    if (!SDL_OpenURL(project::file_url(folder).c_str())) {
        log::error(std::format("cannot show {}: {}", utf8(folder), SDL_GetError()));
    }
}

void
folder_items(ProjectMenu& menu, const fs::path& folder, bool root) {
    if (ImGui::MenuItem("New Scene...")) {
        ask(menu, FileTask::NewScene, folder);
    }
    if (ImGui::MenuItem("New Folder...")) {
        ask(menu, FileTask::NewFolder, folder);
    }
    ImGui::Separator();
    if (!root) {
        if (ImGui::MenuItem("Rename...")) {
            ask(menu, FileTask::Rename, folder, utf8(folder.filename()));
        }
        if (ImGui::MenuItem("Delete...")) {
            ask(menu, FileTask::Delete, folder);
        }
        ImGui::Separator();
    }
    if (ImGui::MenuItem("Show in file manager")) {
        show_folder(folder);
    }
}

// The files' names, comma-separated.
std::string
names_of(const std::vector<fs::path>& files) {
    std::string out;
    for (const fs::path& file : files) {
        out += (out.empty() ? "" : ", ") + utf8(file.filename());
    }
    return out;
}

// What the dialog says it will do, above its field.
std::string
says(const ProjectMenu& menu) {
    std::string name = utf8(menu.target.filename());
    switch (menu.task) {
        case FileTask::NewScene: return std::format("New scene in {}", name);
        case FileTask::NewFolder: return std::format("New folder in {}", name);
        case FileTask::Rename: return std::format("Rename {}", name);
        case FileTask::Delete: return std::format("Delete {}? It goes to the system's trash.", name);
    }
    return name;
}

const char*
button(FileTask task) {
    switch (task) {
        case FileTask::NewScene:
        case FileTask::NewFolder: return "Create";
        case FileTask::Rename: return "Rename";
        case FileTask::Delete: return "Delete";
    }
    return "Create";
}

// Does the dialog's task, what it made or moved in `done`; false, with `why` set, when it did not.
bool
run(ProjectMenu& menu, FileTaskDone& done) {
    const std::string name = menu.name.data();
    switch (menu.task) {
        case FileTask::NewScene:
            done.made_scene = project::create_scene(menu.target, name, &menu.why);
            return done.made_scene.has_value();
        case FileTask::NewFolder: return project::make_folder(menu.target, name, &menu.why).has_value();
        case FileTask::Rename:
            done.renamed = project::rename_in_place(menu.target, name, &menu.why);
            return done.renamed.has_value();
        case FileTask::Delete: return project::move_to_trash(menu.target, &menu.why);
    }
    return false;
}

// Opens the dialog when `menu` asks for it, with what names the file or folder it is to rename or delete.
void
open_asked(ProjectMenu& menu, const std::vector<project::Asset>& assets) {
    if (!std::exchange(menu.ask, false)) {
        return;
    }
    if (menu.task == FileTask::Rename || menu.task == FileTask::Delete) {
        menu.named_by = names_of(project::users(assets, menu.target));
    }
    ImGui::OpenPopup(PROJECT_FILES.title.data());
}

} // namespace

std::string
unsaved_refused(const fs::path& open) {
    return std::format("{} has changes not saved: save or undo them first", utf8(open.filename()));
}

std::string
held_by_open(const ProjectMenu& menu, const OpenScene& open) {
    if (menu.task == FileTask::NewScene) {
        return open.unsaved ? unsaved_refused(open.file) : std::string();
    }
    return menu.task != FileTask::NewFolder && project::within(menu.target, open.file)
               ? std::format("{} is open: open another scene first", utf8(open.file.filename()))
               : std::string();
}

void
folder_menu(ProjectMenu& menu, const fs::path& folder, bool root) {
    if (ImGui::BeginPopupContextItem()) {
        folder_items(menu, folder, root);
        ImGui::EndPopup();
    }
}

void
background_menu(ProjectMenu& menu, const fs::path& root) {
    if (ImGui::BeginPopupContextWindow("files", ImGuiPopupFlags_MouseButtonRight | ImGuiPopupFlags_NoOpenOverItems)) {
        folder_items(menu, root, true);
        ImGui::EndPopup();
    }
}

bool
file_menu(ProjectMenu& menu, const project::Asset& asset) {
    if (!ImGui::BeginPopupContextItem()) {
        return false;
    }
    const bool open = project::opens(asset.kind) && ImGui::MenuItem("Open");
    // The project's own file stays by its name: that is what opens it.
    ImGui::BeginDisabled(asset.path.filename() == project::PROJECT_FILE);
    const std::string name = utf8(asset.path.filename());
    if (ImGui::MenuItem("Rename...")) {
        ask(menu, FileTask::Rename, asset.path, name.substr(0, name.size() - project::kept_suffix(asset.path).size()));
    }
    if (ImGui::MenuItem("Delete...")) {
        ask(menu, FileTask::Delete, asset.path);
    }
    ImGui::EndDisabled();
    ImGui::Separator();
    if (ImGui::MenuItem("Show in file manager")) {
        show_folder(asset.path.parent_path());
    }
    ImGui::EndPopup();
    return open;
}

FileTaskDone
draw_file_dialog(ProjectMenu& menu, const std::vector<project::Asset>& assets, const OpenScene& open) {
    open_asked(menu, assets);
    FileTaskDone done;
    if (!ImGui::BeginPopupModal(PROJECT_FILES.title.data(), nullptr, ImGuiWindowFlags_AlwaysAutoResize)) {
        return done;
    }
    const std::string held = held_by_open(menu, open);
    ImGui::PushTextWrapPos(ImGui::GetFontSize() * DIALOG_WIDTH);
    ImGui::TextUnformatted(says(menu).c_str());
    if (!menu.named_by.empty()) {
        ImGui::TextDisabled("%s", std::format("Named by {}, which will not find it", menu.named_by).c_str());
    }
    ImGui::PopTextWrapPos();
    bool go = false;
    if (menu.task != FileTask::Delete) {
        if (ImGui::IsWindowAppearing()) {
            ImGui::SetKeyboardFocusHere();
        }
        go = ImGui::InputText("Name", menu.name.data(), menu.name.size(), ImGuiInputTextFlags_EnterReturnsTrue);
        if (ImGui::IsItemEdited()) {
            menu.why.clear();
        }
    }
    const std::string& why = held.empty() ? menu.why : held;
    if (!why.empty()) {
        ImGui::PushTextWrapPos(ImGui::GetFontSize() * DIALOG_WIDTH);
        ImGui::TextUnformatted(why.c_str());
        ImGui::PopTextWrapPos();
    }
    ImGui::BeginDisabled(!held.empty());
    // manual: data, Create, Rename or Delete, by the task
    go |= ImGui::Button(button(menu.task));
    ImGui::EndDisabled();
    ImGui::SameLine();
    const bool cancelled = ImGui::Button("Cancel");
    done.changed = !cancelled && go && held.empty() && run(menu, done);
    if (cancelled || done.changed) {
        ImGui::CloseCurrentPopup();
    }
    ImGui::EndPopup();
    return done;
}

} // namespace loupe::window
