#include "window/project_panel.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include "imgui_internal.h"
#include "log/log.hpp"
#include "paths.hpp"
#include "window/icons.hpp"
#include "window/outliner_menu.hpp"
#include "window/panels.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// `parent`'s subfolder `name`, made when it has none.
Folder&
subfolder(Folder& parent, const std::string& name) {
    const auto found = std::ranges::find(parent.folders, name, &Folder::name);
    if (found != parent.folders.end()) {
        return *found;
    }
    return parent.folders.emplace_back(
        Folder{.name = name, .path = parent.path / from_utf8(name), .folders = {}, .files = {}, .shown = true});
}

// The display name of a root folder: its last part.
std::string
root_name(const fs::path& root) {
    return utf8(root.filename());
}

// The folder `path` in `root`'s tree, it and those on the way made when missing.
Folder&
folder_at(Folder& root, const fs::path& path) {
    Folder* folder = &root;
    for (const fs::path& part : path.lexically_relative(root.path)) {
        if (part != ".") {
            folder = &subfolder(*folder, utf8(part));
        }
    }
    return *folder;
}

// Each root's tree of its `folders` and the assets under it.
std::vector<Folder>
build_tree(const project::Project& project, const std::vector<project::Asset>& assets,
           const std::vector<std::vector<fs::path>>& folders) {
    std::vector<Folder> roots;
    roots.reserve(project.roots.size());
    for (size_t i = 0; i < project.roots.size(); i++) {
        const fs::path& root = project.roots[i];
        roots.push_back({.name = root_name(root), .path = root, .folders = {}, .files = {}, .shown = true});
        for (const fs::path& folder : folders[i]) {
            (void)folder_at(roots.back(), folder);
        }
    }
    for (size_t i = 0; i < assets.size(); i++) {
        folder_at(roots[assets[i].root], assets[i].path.parent_path()).files.push_back(i);
    }
    return roots;
}

// The asset's path under its root, with forward slashes: what the filter reads.
std::string
filter_text(const project::Project& project, const project::Asset& asset) {
    const std::u8string text = asset.path.lexically_relative(project.roots[asset.root]).generic_u8string();
    return {text.begin(), text.end()};
}

// Marks `folder` and those under it shown when they hold a file `kept`, or `all` of them; whether it is.
bool
mark_shown(Folder& folder, const std::vector<bool>& kept, bool all) {
    bool shown = all || std::ranges::any_of(folder.files, [&kept](size_t file) { return kept[file]; });
    for (Folder& sub : folder.folders) {
        shown |= mark_shown(sub, kept, all);
    }
    folder.shown = shown;
    return shown;
}

// The view's assets, their texts and tree from a fresh scan, a selection that went dropped.
void
scan_into(ProjectView& view) {
    std::vector<std::vector<fs::path>> folders;
    view.assets = project::scan(view.work.docs.project, &folders);
    view.texts.clear();
    view.texts.reserve(view.assets.size());
    for (const project::Asset& asset : view.assets) {
        view.texts.push_back(filter_text(view.work.docs.project, asset));
    }
    view.roots = build_tree(view.work.docs.project, view.assets, folders);
    view.filtered_for.reset();
    view.imports.clear();
    if (std::ranges::find(view.assets, view.selected, &project::Asset::path) == view.assets.end()) {
        view.selected.clear();
    }
}

// Which files and folders the filter keeps, worked out again only when the filter or the files changed.
void
apply_filter(ProjectView& view) {
    if (view.filtered_for == view.filter.InputBuf) {
        return;
    }
    view.kept.assign(view.assets.size(), false);
    for (size_t i = 0; i < view.assets.size(); i++) {
        view.kept[i] = view.filter.PassFilter(view.texts[i].c_str());
    }
    for (Folder& root : view.roots) {
        mark_shown(root, view.kept, !view.filter.IsActive());
    }
    view.filtered_for = view.filter.InputBuf;
}

// A folder's row, `name` its ID, open when `force_open`; its icon open or
// closed as the node is, read as TreeNodeEx reads it; whether it is open.
bool
folder_node(const std::string& name, ImGuiTreeNodeFlags flags, bool force_open) {
    if (force_open) {
        ImGui::SetNextItemOpen(true);
    }
    const bool open = ImGui::TreeNodeUpdateNextOpen(ImGui::GetID(name.c_str()), flags);
    // manual: data, the project's folders
    return ImGui::TreeNodeEx(name.c_str(), flags, "%s %s", open ? icon::FOLDER_OPEN : icon::FOLDER, name.c_str());
}

// One file's row: its name, dimmed for a kind Loupe does not use, then its kind.
void
draw_file(ProjectView& view, size_t index, ProjectAsk& ask) {
    const project::Asset& asset = view.assets[index];
    const std::string name = utf8(asset.path.filename());
    ImGuiTreeNodeFlags flags =
        ImGuiTreeNodeFlags_Leaf | ImGuiTreeNodeFlags_NoTreePushOnOpen | ImGuiTreeNodeFlags_SpanAvailWidth;
    if (view.selected == asset.path) {
        flags |= ImGuiTreeNodeFlags_Selected;
    }
    const bool other = asset.kind == project::AssetKind::Other;
    if (other) {
        ImGui::PushStyleColor(ImGuiCol_Text, ImGui::GetStyleColorVec4(ImGuiCol_TextDisabled));
    }
    // manual: data, the project's files
    ImGui::TreeNodeEx(name.c_str(), flags, "%s %s", icon::of(asset.kind), name.c_str());
    if (other) {
        ImGui::PopStyleColor();
    }
    if (ImGui::IsItemClicked()) {
        view.selected = asset.path;
        ask.selected = true;
    }
    if (ImGui::IsItemHovered() && ImGui::IsMouseDoubleClicked(ImGuiMouseButton_Left) && project::opens(asset.kind)) {
        ask.open = asset.path;
    }
    drag_asset(asset.path);
    if (file_menu(view.menu, asset)) {
        ask.open = asset.path;
    }
    if (!other) {
        ImGui::SameLine();
        ImGui::TextDisabled("%s", project::kind_name(asset.kind));
    }
}

// `folder`'s subfolders, then its files, those the filter keeps; every folder open while it filters.
void
draw_folder(ProjectView& view, const Folder& folder, ProjectAsk& ask) {
    const bool filtering = view.filter.IsActive();
    for (const Folder& sub : folder.folders) {
        if (!sub.shown) {
            continue;
        }
        const bool open =
            folder_node(sub.name, ImGuiTreeNodeFlags_OpenOnArrow | ImGuiTreeNodeFlags_SpanAvailWidth, filtering);
        folder_menu(view.menu, sub.path, false);
        if (open) {
            draw_folder(view, sub, ask);
            ImGui::TreePop();
        }
    }
    for (const size_t file : folder.files) {
        if (view.kept[file]) {
            draw_file(view, file, ask);
        }
    }
}

} // namespace

void
open_view(ProjectView& view, project::Project opened) {
    view.watcher = std::make_unique<project::Watcher>(opened.roots);
    view.work.docs.project = std::move(opened);
    scan_into(view);
}

bool
refresh(ProjectView& view) {
    if (view.watcher->take().empty()) {
        return false;
    }
    scan_into(view);
    log::info(std::format("{}: {} files", view.work.docs.project.name, view.assets.size()));
    return true;
}

ProjectAsk
draw_project(ProjectView& view, const OpenScene& open_scene) {
    ImGui::TextDisabled("%s", view.work.docs.project.name.c_str());
    if (!view.work.docs.project.file.empty()) {
        ImGui::SetItemTooltip("%s", utf8(view.work.docs.project.file).c_str());
    }
    filter_box(view.filter);
    apply_filter(view);
    ProjectAsk ask;
    for (size_t i = 0; i < view.roots.size(); i++) {
        const Folder& root = view.roots[i];
        // Two roots may share a folder name: each keeps its own IDs and open state.
        ImGui::PushID(static_cast<int>(i));
        const bool open = folder_node(root.name, ImGuiTreeNodeFlags_DefaultOpen | ImGuiTreeNodeFlags_SpanAvailWidth,
                                      view.filter.IsActive());
        folder_menu(view.menu, root.path, true);
        if (open) {
            draw_folder(view, root, ask);
            ImGui::TreePop();
        }
        ImGui::PopID();
    }
    background_menu(view.menu, view.roots.front().path);
    FileTaskDone done = draw_file_dialog(view.menu, view.assets, open_scene);
    if (done.made_scene) {
        ask.open = std::move(done.made_scene);
    }
    if (done.renamed && view.selected == view.menu.target) {
        view.selected = *done.renamed;
    }
    if (done.changed) { // shown at once: the watch hears it a moment later
        scan_into(view);
    }
    return ask;
}

} // namespace loupe::window
