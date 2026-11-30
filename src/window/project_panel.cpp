#include "window/project_panel.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include "log/log.hpp"
#include "paths.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"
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
    return parent.folders.emplace_back(Folder{.name = name, .folders = {}, .files = {}, .shown = true});
}

// The display name of a root folder: its last part.
std::string
root_name(const fs::path& root) {
    return utf8(root.filename());
}

// Each root's tree of the assets under it.
std::vector<Folder>
build_tree(const project::Project& project, const std::vector<project::Asset>& assets) {
    std::vector<Folder> roots;
    roots.reserve(project.roots.size());
    for (const fs::path& root : project.roots) {
        roots.push_back({.name = root_name(root), .folders = {}, .files = {}, .shown = true});
    }
    for (size_t i = 0; i < assets.size(); i++) {
        const project::Asset& asset = assets[i];
        Folder* folder = &roots[asset.root];
        const fs::path relative = asset.path.parent_path().lexically_relative(project.roots[asset.root]);
        for (const fs::path& part : relative) {
            if (part != ".") {
                folder = &subfolder(*folder, utf8(part));
            }
        }
        folder->files.push_back(i);
    }
    return roots;
}

// The asset's path under its root, with forward slashes: what the filter reads.
std::string
filter_text(const project::Project& project, const project::Asset& asset) {
    const std::u8string text = asset.path.lexically_relative(project.roots[asset.root]).generic_u8string();
    return {text.begin(), text.end()};
}

// Marks `folder` and those under it shown when they hold a file `kept`; whether it does.
bool
mark_shown(Folder& folder, const std::vector<bool>& kept) {
    bool shown = std::ranges::any_of(folder.files, [&kept](size_t file) { return kept[file]; });
    for (Folder& sub : folder.folders) {
        shown |= mark_shown(sub, kept);
    }
    folder.shown = shown;
    return shown;
}

// The view's assets, their texts and tree from a fresh scan.
void
scan_into(ProjectView& view) {
    view.assets = project::scan(view.project);
    view.texts.clear();
    view.texts.reserve(view.assets.size());
    for (const project::Asset& asset : view.assets) {
        view.texts.push_back(filter_text(view.project, asset));
    }
    view.roots = build_tree(view.project, view.assets);
    view.filtered_for.reset();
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
        mark_shown(root, view.kept);
    }
    view.filtered_for = view.filter.InputBuf;
}

// A folder's row, `name` its ID, its icon open or closed as the node is
// (`opened` when the caller set it open this frame); whether it is open.
bool
folder_node(const std::string& name, ImGuiTreeNodeFlags flags, bool opened) {
    const int default_open = (flags & ImGuiTreeNodeFlags_DefaultOpen) != 0 ? 1 : 0;
    const bool open = opened || ImGui::GetStateStorage()->GetInt(ImGui::GetID(name.c_str()), default_open) != 0;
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
    ImGui::TreeNodeEx(name.c_str(), flags, "%s %s", icon::of(asset.kind), name.c_str());
    if (other) {
        ImGui::PopStyleColor();
    }
    if (ImGui::IsItemClicked()) {
        view.selected = asset.path;
        ask.selected = true;
    }
    if (ImGui::IsItemHovered() && ImGui::IsMouseDoubleClicked(ImGuiMouseButton_Left) && opens(asset.kind)) {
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
        if (filtering) {
            ImGui::SetNextItemOpen(true);
        }
        if (folder_node(sub.name, ImGuiTreeNodeFlags_OpenOnArrow | ImGuiTreeNodeFlags_SpanAvailWidth, filtering)) {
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
    view.project = std::move(opened);
    scan_into(view);
}

bool
refresh(ProjectView& view) {
    if (view.watcher->take().empty()) {
        return false;
    }
    scan_into(view);
    if (std::ranges::find(view.assets, view.selected, &project::Asset::path) == view.assets.end()) {
        view.selected.clear();
    }
    log::info(std::format("{}: {} files", view.project.name, view.assets.size()));
    return true;
}

bool
opens(project::AssetKind kind) {
    return kind == project::AssetKind::Scene || kind == project::AssetKind::Pack;
}

ProjectAsk
draw_project(ProjectView& view) {
    ImGui::TextDisabled("%s", view.project.name.c_str());
    if (!view.project.file.empty()) {
        ImGui::SetItemTooltip("%s", utf8(view.project.file).c_str());
    }
    filter_box(view.filter);
    apply_filter(view);
    ProjectAsk ask;
    for (size_t i = 0; i < view.roots.size(); i++) {
        const Folder& root = view.roots[i];
        // Two roots may share a folder name: each keeps its own IDs and open state.
        ImGui::PushID(static_cast<int>(i));
        if (view.filter.IsActive()) {
            ImGui::SetNextItemOpen(true);
        }
        if (folder_node(root.name, ImGuiTreeNodeFlags_DefaultOpen | ImGuiTreeNodeFlags_SpanAvailWidth,
                        view.filter.IsActive())) {
            draw_folder(view, root, ask);
            ImGui::TreePop();
        }
        ImGui::PopID();
    }
    return ask;
}

void
draw_asset_inspector(const ProjectView& view) {
    const auto asset = std::ranges::find(view.assets, view.selected, &project::Asset::path);
    if (asset == view.assets.end()) {
        return;
    }
    ImGui::TextUnformatted(utf8(asset->path.filename()).c_str());
    ImGui::SameLine();
    ImGui::TextDisabled("%s", project::kind_name(asset->kind));
    const FontScope mono(FontRole::Mono);
    ImGui::TextWrapped("%s", utf8(asset->path).c_str());
}

} // namespace loupe::window
