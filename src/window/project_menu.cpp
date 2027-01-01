#include "window/project_menu.hpp"

#include <SDL3/SDL.h>

#include <algorithm>
#include <format>
#include <utility>

#include "imgui.h"
#include "log/log.hpp"
#include "pack.hpp"
#include "paths.hpp"
#include "project/authoring.hpp"
#include "project/demos.hpp"
#include "project/file_ops.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "window/visuals.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The dialog's text wraps at this many of the font's heights.
constexpr float DIALOG_WIDTH = 26.0F;
// What a new scene and a new folder are called until they are given a name.
constexpr const char NEW_SCENE[] = "scene";
constexpr const char NEW_FOLDER[] = "folder";

// Shows `folder` in the system's file manager.
void
show_folder(const fs::path& folder) {
    if (!SDL_OpenURL(project::file_url(folder).c_str())) {
        log::error(std::format("cannot show {}: {}", utf8(folder), SDL_GetError()));
    }
}

// The last menu item's tooltip, when it is greyed: why it is `held`.
void
say_held(const std::string& held) {
    if (!held.empty() && ImGui::IsItemHovered(ImGuiHoveredFlags_AllowWhenDisabled)) {
        ImGui::SetTooltip("%s", held.c_str());
    }
}

// What names `target`, or a file under it, from outside: their names, comma-separated.
std::string
names_of_users(const std::vector<project::Asset>& assets, const fs::path& target) {
    std::string out;
    for (const fs::path& file : project::users(assets, target)) {
        out += (out.empty() ? "" : ", ") + utf8(file.filename());
    }
    return out;
}

// Says that `named_by` will lose the file; nothing when no file names it.
void
say_named(const std::string& named_by) {
    if (!named_by.empty()) {
        ui::hint(std::format("Named by {}, which will not find it", named_by).c_str());
    }
}

// Why `target`, a scene or a folder of `assets`, keeps its name: a scene's baked
// meshes go by it, and in the demos by its folder's too. Empty when it can have another.
std::string
bakes_kept(const fs::path& target, const std::vector<project::Asset>& assets) {
    for (const project::Asset& asset : assets) {
        const bool named = asset.path == target || !project::demos_around(target).empty();
        if (asset.kind != project::AssetKind::Scene || !named || !project::within(target, asset.path)) {
            continue;
        }
        if (const std::string baked = project::baked_object(asset.path); !baked.empty()) {
            return std::format("{} keeps its name: the baked lighting of {} goes by it", utf8(target.filename()),
                               baked);
        }
    }
    return "";
}

// Edits the name of `made`, new and named by nothing, in its row.
void
name_made(ProjectMenu& menu, const fs::path& made) {
    menu.done.any = true;
    menu.reveal = true;
    rename_file(menu, made, {}, {});
}

void
make_folder(ProjectMenu& menu, const fs::path& folder) {
    menu.why.clear();
    if (const auto made = project::make_folder(folder, project::free_name(folder, NEW_FOLDER, ""), &menu.why)) {
        name_made(menu, *made);
    }
}

// Rename and Delete, of a file or a folder.
void
change_items(ProjectMenu& menu, const fs::path& target, const std::vector<project::Asset>& assets,
             const OpenScene& open) {
    const std::string kept = held_by_open(FileTask::Rename, target, open);
    if (ImGui::MenuItem("Rename", nullptr, false, kept.empty())) {
        rename_file(menu, target, assets, open);
    }
    say_held(kept);
    const std::string held = held_by_open(FileTask::Delete, target, open);
    if (ImGui::MenuItem("Delete...", nullptr, false, held.empty())) {
        menu.ask = true;
        menu.deleting = target;
        menu.named_by = names_of_users(assets, target);
        menu.why.clear();
    }
    say_held(held);
}

void
folder_items(ProjectMenu& menu, const fs::path& folder, bool root, const std::vector<project::Asset>& assets,
             const OpenScene& open) {
    const std::string held = held_by_open(FileTask::NewScene, folder, open);
    if (ImGui::MenuItem("New Scene", nullptr, false, held.empty())) {
        menu.new_scene = folder;
    }
    say_held(held);
    if (ImGui::MenuItem("New Folder")) {
        make_folder(menu, folder);
    }
    ImGui::Separator();
    if (!root) {
        change_items(menu, folder, assets, open);
        ImGui::Separator();
    }
    if (ImGui::MenuItem("Show in file manager")) {
        show_folder(folder);
    }
}

// Renames `menu.renaming` to what its field holds; false, with `menu.why` set, when it keeps its name.
bool
give_name(ProjectMenu& menu, const OpenScene& open) {
    menu.why = held_by_open(FileTask::Rename, menu.renaming, open);
    if (!menu.why.empty()) {
        return false;
    }
    const std::optional<fs::path> to = project::rename_in_place(menu.renaming, menu.field.text.data(), &menu.why);
    if (to) {
        menu.done.any = true;
        menu.done.renamed = {.from = menu.renaming, .to = *to};
    }
    return to.has_value();
}

} // namespace

std::optional<fs::path>
make_scene(ProjectMenu& menu, const fs::path& folder) {
    menu.why.clear();
    const std::string name = project::free_name(folder, NEW_SCENE, SCENE_SUFFIX);
    const auto made = project::create_scene(folder, name, &menu.why);
    if (made) {
        menu.reveal = true;
        rename_file(menu, *made, {}, {});
    }
    return made;
}

std::string
unsaved_refused(const fs::path& open) {
    return std::format("{} has changes not saved: save or undo them first", utf8(open.filename()));
}

std::string
saving_refused(const fs::path& open) {
    return std::format("{} is being saved: try again once it is", utf8(open.filename()));
}

std::string
held_by_open(FileTask task, const fs::path& target, const OpenScene& open) {
    if (task == FileTask::NewScene) {
        return open.refreshing ? open.busy : "";
    }
    // Through a link too: what it stands in is moved, not what it leads to.
    const fs::path itself = project::resolved(target.parent_path()) / target.filename();
    const auto stands = [&](const fs::path& file) {
        return !file.empty() && (project::within(target, file) || project::within(itself, project::resolved(file)));
    };
    if (const auto at = std::ranges::find_if(open.project, stands); at != open.project.end()) {
        return std::format("the project is opened from {}: it stays as it is", utf8(at->filename()));
    }
    // scene_edit.py gives real paths; the panel's are as its roots are spelled.
    const auto holds = [real = project::resolved(target)](const fs::path& file) {
        return project::within(real, project::resolved(file));
    };
    if (!project::within(target, open.file)) {
        const auto edited = std::ranges::find_if(open.edited, holds);
        return edited == open.edited.end() ? ""
                                           : std::format("{} is open with {}: open another scene first",
                                                         utf8(edited->filename()), utf8(open.file.filename()));
    }
    return task == FileTask::Rename ? open.busy
                                    : std::format("{} is open: open another scene first", utf8(open.file.filename()));
}

void
folder_menu(ProjectMenu& menu, const fs::path& folder, bool root, const std::vector<project::Asset>& assets,
            const OpenScene& open) {
    if (ImGui::BeginPopupContextItem()) {
        folder_items(menu, folder, root, assets, open);
        ImGui::EndPopup();
    }
}

void
background_menu(ProjectMenu& menu, const fs::path& root, const std::vector<project::Asset>& assets,
                const OpenScene& open) {
    if (ImGui::BeginPopupContextWindow("files", ImGuiPopupFlags_MouseButtonRight | ImGuiPopupFlags_NoOpenOverItems)) {
        folder_items(menu, root, true, assets, open);
        ImGui::EndPopup();
    }
}

bool
file_menu(ProjectMenu& menu, const project::Asset& asset, const std::vector<project::Asset>& assets,
          const OpenScene& open, bool imports) {
    if (!ImGui::BeginPopupContextItem()) {
        return false;
    }
    const bool picked = project::opens(asset.kind) && ImGui::MenuItem("Open");
    if (imports && ImGui::MenuItem("Import")) {
        menu.import = asset.path;
    }
    ImGui::BeginDisabled(asset.path.filename() == project::PROJECT_FILE);
    change_items(menu, asset.path, assets, open);
    ImGui::EndDisabled();
    ImGui::Separator();
    if (ImGui::MenuItem("Show in file manager")) {
        show_folder(asset.path.parent_path());
    }
    ImGui::EndPopup();
    return picked;
}

void
rename_file(ProjectMenu& menu, const fs::path& target, const std::vector<project::Asset>& assets,
            const OpenScene& open) {
    menu.why = held_by_open(FileTask::Rename, target, open);
    if (!menu.why.empty() || target.filename() == project::PROJECT_FILE) {
        return;
    }
    if (menu.why = bakes_kept(target, assets); !menu.why.empty()) {
        return;
    }
    std::error_code error;
    const std::string name = utf8(target.filename());
    menu.renaming = target;
    menu.suffix = fs::is_directory(target, error) ? std::string() : project::kept_suffix(target);
    menu.was = name.substr(0, name.size() - menu.suffix.size());
    menu.named_by = names_of_users(assets, target);
    ui::edit_name(menu.field, menu.was);
}

void
draw_file_name(ProjectMenu& menu, const OpenScene& open) {
    menu.drawn = true;
    const ui::NameDone done = ui::draw_name_field(menu.field, menu.was, menu.suffix);
    say_named(menu.named_by);
    if (!menu.why.empty()) {
        ui::hint(menu.why.c_str());
    }
    if (done == ui::NameDone::No) {
        return;
    }
    if (done == ui::NameDone::Dropped) {
        menu.why.clear();
    } else if (!give_name(menu, open) && done == ui::NameDone::Entered) {
        menu.field.take_keys = true; // to be tried again
        return;
    }
    menu.renaming.clear();
}

void
draw_delete_dialog(ProjectMenu& menu, const OpenScene& open) {
    if (std::exchange(menu.ask, false)) {
        ImGui::OpenPopup(DELETE_FILE.title.data());
    }
    const ui::Modal modal = ui::begin_modal(DELETE_FILE.title.data(), ui::DialogType::Warning);
    if (modal == ui::Modal::Dismissed) {
        menu.why.clear();
    }
    if (modal != ui::Modal::Open) {
        return;
    }
    const float width = ImGui::GetFontSize() * DIALOG_WIDTH;
    ui::modal_message(std::format("Delete {}? It goes to the system's trash.", utf8(menu.deleting.filename())).c_str(),
                      width);
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + width);
    if (!menu.named_by.empty()) {
        ImGui::TextDisabled("%s", std::format("Named by {}, which will not find it", menu.named_by).c_str());
    }
    if (!menu.why.empty()) {
        ImGui::TextUnformatted(menu.why.c_str());
    }
    ImGui::PopTextWrapPos();
    ui::modal_actions({"Cancel", "Delete"});
    const bool cancelled = ImGui::Button("Cancel");
    ImGui::SameLine();
    bool gone = false;
    if (ui::accent_button("Delete")) {
        menu.why = held_by_open(FileTask::Delete, menu.deleting, open);
        gone = menu.why.empty() && project::move_to_trash(menu.deleting, &menu.why);
        menu.done.any |= gone;
    }
    if (gone || cancelled) {
        menu.why.clear();
        ImGui::CloseCurrentPopup();
    }
    ImGui::EndPopup();
}

} // namespace loupe::window
