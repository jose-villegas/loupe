#include "window/project_panel.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include "imgui_internal.h"
#include "log/log.hpp"
#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "ui/filter_box.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "window/outliner_menu.hpp"
#include "window/panels.hpp"
#include "window/visuals.hpp"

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
    view.read_imports.clear();
    view.reading.job.cancel(); // what it brings may be of the files before
    view.probes.job.cancel();
    view.probes.read.reset();
    view.unimported.clear();
    for (const project::Asset& asset : view.assets) {
        if (asset.kind == project::AssetKind::Source && asset.imports.empty() && !project::locked(asset.path)) {
            view.unimported.insert(asset.path);
        }
    }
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

// A folder's row, its name as its ID, open when `force_open` or as `turned`
// has it, which follows it; its icon open or closed as the node is, read as
// TreeNodeEx reads it; the icon alone while its name is `edited`. `kept` is the
// room at the row's end its name leaves. Whether it is open.
bool
folder_node(const Folder& folder, std::set<std::string>& turned, ImGuiTreeNodeFlags flags, bool force_open, bool edited,
            float kept) {
    const std::string& name = folder.name;
    const std::string path = utf8(folder.path);
    const bool starts_open = (flags & ImGuiTreeNodeFlags_DefaultOpen) != 0;
    ImGui::SetNextItemOpen(force_open || starts_open != turned.contains(path));
    const bool open = ImGui::TreeNodeUpdateNextOpen(ImGui::GetID(name.c_str()), flags);
    const std::string icon = std::string(open ? ui::icon::FOLDER_OPEN : ui::icon::FOLDER) + " ";
    std::string shown = edited ? "" : name;
    if (kept > 0) {
        shown = ui::cut_to(shown, ImGui::GetContentRegionAvail().x - ImGui::GetTreeNodeToLabelSpacing()
                                      - ui::text_width(icon.c_str()) - kept);
    }
    ui::begin_tree_row(false);
    // manual: data, the project's folders
    const bool expanded = ImGui::TreeNodeEx(name.c_str(), flags, "%s%s", icon.c_str(), shown.c_str());
    ui::end_tree_row(false);
    if (expanded == starts_open) {
        turned.erase(path);
    } else {
        turned.insert(path);
    }
    return expanded;
}

// What the rows read and ask as they are drawn.
struct Rows {
    ProjectView& view;
    const OpenScene& open;
    ProjectAsk& ask;
    std::set<std::string>& turned; // ProjectLeft's; a copy while the filter opens every folder
};

// Takes `folder` as where files held over the last item's row go, and lights the row.
void
drop_row(ProjectView& view, const fs::path& folder) {
    const ImGuiWindow* panel = ImGui::GetCurrentWindow();
    if (!view.held_over) {
        return;
    }
    const ImVec2 at(view.held_over->x, view.held_over->y);
    // The whole width of the panel, and the gap below it.
    const ImRect row(panel->InnerRect.Min.x, ImGui::GetItemRectMin().y, panel->InnerRect.Max.x,
                     ImGui::GetItemRectMax().y + ImGui::GetStyle().ItemSpacing.y);
    if (panel->InnerRect.Contains(at) && row.Contains(at)) {
        view.drop_into = folder;
        panel->DrawList->AddRect(row.Min, row.Max, ImGui::GetColorU32(ImGuiCol_DragDropTarget));
    }
}

// How the import of `asset` stands, as an icon after its name, or a bar while
// it is made, the tooltip saying it in words and why; nothing once it is imported.
void
draw_import_state(const ProjectView& view, const project::Asset& asset) {
    const project::ImportQueue::State state = view.imports.queue.state(asset.path);
    std::string shown = view.unimported.contains(asset.path) ? ui::icon::NOT_IMPORTED : "";
    std::string said = "Not imported: " + (state.why.empty() ? "Import, in its menu, makes its mesh" : state.why);
    switch (state.stage) {
        case project::ImportStage::Waiting:
            shown = ui::icon::WAITING;
            said = "Waiting to import";
            break;
        case project::ImportStage::Importing:
            // At once, where the clock was: the row had an icon until now.
            ui::draw_row_wait(
                {.text = "Importing", .widest = {}, .fraction = {}, .elapsed_s = view.imports.job.elapsed_s()});
            return;
        case project::ImportStage::Failed:
            shown = ui::icon::INVALID;
            said = "Import failed: " + state.why;
            break;
        default: break;
    }
    if (shown.empty()) {
        return;
    }
    const bool failed = state.stage == project::ImportStage::Failed;
    ImGui::SameLine();
    ImGui::PushStyleColor(ImGuiCol_Text, failed ? ui::ERROR_COLOUR : ImGui::GetStyleColorVec4(ImGuiCol_TextDisabled));
    ImGui::TextUnformatted(shown.c_str());
    ImGui::PopStyleColor();
    if (failed) {
        failure_tooltip(said);
    } else {
        ImGui::SetItemTooltip("%s", said.c_str());
    }
}

// Whether the menu of `asset` offers Import: a source that has none, or whose last one failed.
bool
to_import(const ProjectView& view, const project::Asset& asset) {
    return view.unimported.contains(asset.path)
           || view.imports.queue.state(asset.path).stage == project::ImportStage::Failed;
}

// A file's clicks, drag, menu and tooltip, its kind, on the last item; then how a source's import stands.
void
file_row(const Rows& rows, const project::Asset& asset) {
    if (ImGui::IsItemClicked()) {
        rows.view.selected = asset.path;
        rows.view.probes.toggle = false;
        rows.ask.selected = true;
    }
    if (ImGui::IsItemHovered() && ImGui::IsMouseDoubleClicked(ImGuiMouseButton_Left)) {
        if (asset.kind == project::AssetKind::Probes) {
            rows.view.probes.toggle = true;
        } else if (project::opens(asset.kind)) {
            rows.ask.open = asset.path;
        }
    }
    drop_row(rows.view, asset.path.parent_path());
    drag_asset(asset.path);
    if (file_menu(rows.view.menu, asset, rows.view.assets, rows.open, to_import(rows.view, asset))) {
        rows.ask.open = asset.path;
    }
    if (asset.kind != project::AssetKind::Other) {
        ImGui::SetItemTooltip("%s", project::kind_name(asset.kind)); // the icon alone shows it
    }
    if (asset.kind == project::AssetKind::Source) {
        draw_import_state(rows.view, asset);
    }
}

// One file's row: its name, or the field that edits it, dimmed for a kind Loupe does not use.
void
draw_file(const Rows& rows, size_t index) {
    const project::Asset& asset = rows.view.assets[index];
    const std::string name = utf8(asset.path.filename());
    const bool edited = rows.view.menu.renaming == asset.path;
    ImGuiTreeNodeFlags flags = ImGuiTreeNodeFlags_Leaf | ImGuiTreeNodeFlags_NoTreePushOnOpen;
    if (!edited) {
        flags |= ImGuiTreeNodeFlags_SpanAvailWidth;
    }
    const bool selected = !edited && rows.view.selected == asset.path;
    ui::begin_tree_row(selected);
    ImGui::PushStyleColor(ImGuiCol_Text, file_colour(asset.kind));
    // manual: data, the project's files
    ImGui::TreeNodeEx(name.c_str(), flags, "%s %s", icon::of(asset.kind), edited ? "" : name.c_str());
    ImGui::PopStyleColor();
    ui::end_tree_row(selected);
    if (edited) {
        ImGui::SameLine(0.0F, 0.0F);
        draw_file_name(rows.view.menu, rows.open);
    } else {
        file_row(rows, asset);
    }
    if (rows.view.reveal == asset.path) {
        ImGui::SetScrollHereY();
        rows.view.selected = asset.path;
        rows.ask.selected = true;
    }
}

// Whether the folder `path` is to open for the name edited under it, or the file to bring into sight, to be seen.
bool
reveals(const ProjectView& view, const fs::path& path) {
    const ProjectMenu& menu = view.menu;
    return (menu.reveal && menu.renaming != path && project::within(path, menu.renaming))
           || (!view.reveal.empty() && project::within(path, view.reveal));
}

// The wait for a drop's copy into the row of `folder`, once that lasts; no words for none.
ui::WaitNotice
copy_notice(const Imports& imports, const fs::path& folder) {
    if (!imports.taking.running() || imports.taking_into != folder) {
        return {};
    }
    const bool cancelled = imports.taking.cancelled();
    return ui::wait_notice(cancelled ? "Cancelling" : "Copying", imports.taking.elapsed_s(),
                           cancelled ? std::nullopt : imports.copied.fraction());
}

// A folder's row as folder_node() draws it, all of the panel's width, but for a copy's bar and Cancel at its end.
bool
folder_row(const Folder& folder, std::set<std::string>& turned, ImGuiTreeNodeFlags flags, bool force_open,
           const ui::WaitNotice& copy) {
    const bool copies = !copy.text.empty();
    return folder_node(folder, turned,
                       flags | ImGuiTreeNodeFlags_SpanAvailWidth
                           | (copies ? ImGuiTreeNodeFlags_AllowOverlap : ImGuiTreeNodeFlags_None),
                       force_open, false, copies ? ui::row_wait_least(true) : 0);
}

// `copy`'s bar and Cancel at the end of its folder's row.
void
draw_copy_state(Imports& imports, const ui::WaitNotice& copy) {
    if (ui::draw_row_wait(copy, !imports.taking.cancelled())) {
        imports.taking.cancel();
    }
}

// What came of the last drop's copy, under the files, until a row is `selected` after it was read.
void
draw_copy_end(CopyEnd& end, bool selected) {
    if (selected && end.told) {
        end = {};
    }
    if (!end.failed.empty()) {
        ImGui::PushStyleColor(ImGuiCol_Text, ui::ERROR_COLOUR);
        ImGui::TextWrapped("%s", end.failed.c_str());
        ImGui::PopStyleColor();
        ImGui::SetItemTooltip("%s", end.paths.c_str());
    }
    if (!end.note.empty()) {
        ui::hint(end.note.c_str());
    }
    end.told = true;
}

// `folder`'s subfolders, then its files, those the filter keeps; every folder open while it filters.
void
draw_folder(const Rows& rows, const Folder& folder) {
    ProjectMenu& menu = rows.view.menu;
    for (const Folder& sub : folder.folders) {
        if (!sub.shown) {
            continue;
        }
        const bool edited = menu.renaming == sub.path;
        const bool shown = rows.view.filter.IsActive() || reveals(rows.view, sub.path);
        const ui::WaitNotice copy = copy_notice(rows.view.imports, sub.path);
        const bool open = edited ? folder_node(sub, rows.turned, ImGuiTreeNodeFlags_OpenOnArrow, shown, true, 0)
                                 : folder_row(sub, rows.turned, ImGuiTreeNodeFlags_OpenOnArrow, shown, copy);
        if (edited) {
            ImGui::SameLine(0.0F, 0.0F);
            draw_file_name(menu, rows.open);
        } else {
            drop_row(rows.view, sub.path);
            folder_menu(menu, sub.path, false, rows.view.assets, rows.open);
            draw_copy_state(rows.view.imports, copy);
        }
        if (open) {
            draw_folder(rows, sub);
            ImGui::TreePop();
        }
    }
    for (const size_t file : folder.files) {
        if (rows.view.kept[file]) {
            draw_file(rows, file);
        }
    }
}

// Takes the first root as where files held over the panel, but over no row, go.
void
drop_below(ProjectView& view) {
    if (view.held_over && view.drop_into.empty()
        && ImGui::GetCurrentWindow()->InnerRect.Contains(ImVec2(view.held_over->x, view.held_over->y))) {
        view.drop_into = view.roots.front().path;
    }
}

// Has what is remembered of the project follow a file or folder renamed.
void
follow_left(ProjectLeft& left, const project::Renamed& renamed) {
    const auto moved = [&renamed](const std::string& path) { return utf8(project::moved(from_utf8(path), renamed)); };
    if (!left.scene.empty()) {
        left.scene = moved(left.scene);
    }
    std::set<std::string> turned;
    for (const std::string& folder : left.turned) {
        turned.insert(moved(folder));
    }
    left.turned = std::move(turned);
}

// What the menus and the dialog did this tick, taken into `ask` and the view.
void
take_changes(ProjectView& view, ProjectAsk& ask) {
    if (const std::optional<fs::path> source = std::exchange(view.menu.import, std::nullopt)) {
        view.menu.why.clear();
        view.imports.queue.want(*source);
    }
    FilesChanged done = std::exchange(view.menu.done, {});
    if (done.renamed) {
        view.selected = project::moved(view.selected, *done.renamed);
        follow_rename(view, *done.renamed);
        follow_left(view.left, *done.renamed);
        ask.renamed = std::move(done.renamed);
    }
    if (done.any) { // shown at once: the watch hears it a moment later
        scan_into(view);
    }
}

} // namespace

void
open_view(ProjectView& view, project::Project opened, bool takes_new) {
    view.watcher = std::make_unique<project::Watcher>(opened.roots);
    view.work.docs.project = std::move(opened);
    scan_into(view);
    view.imports.queue.open(view.assets, takes_new);
}

void
rescan(ProjectView& view) {
    scan_into(view);
}

bool
refresh(ProjectView& view) {
    const std::vector<fs::path> changed = view.watcher->take();
    if (changed.empty()) {
        return false;
    }
    scan_into(view);
    view.imports.queue.follow(view.assets, changed, project::ImportQueue::Clock::now());
    log::info(std::format("{}: {} files", view.work.docs.project.name, view.assets.size()));
    return true;
}

ProjectAsk
draw_project(ProjectView& view, const OpenScene& open_scene) {
    ImGui::TextDisabled("%s", view.work.docs.project.name.c_str());
    if (!view.work.docs.project.file.empty()) {
        ImGui::SetItemTooltip("%s", utf8(view.work.docs.project.file).c_str());
    }
    ui::filter_box(view.filter);
    apply_filter(view);
    ProjectMenu& menu = view.menu;
    ProjectAsk ask;
    std::set<std::string> filtered = view.left.turned;
    const Rows rows = {
        .view = view, .open = open_scene, .ask = ask, .turned = view.filter.IsActive() ? filtered : view.left.turned};
    const bool editing = !menu.renaming.empty();
    menu.drawn = false;
    for (size_t i = 0; i < view.roots.size(); i++) {
        const Folder& root = view.roots[i];
        // Two roots may share a folder name: each keeps its own IDs and open state.
        ImGui::PushID(static_cast<int>(i));
        const ui::WaitNotice copy = copy_notice(view.imports, root.path);
        const bool open = folder_row(root, rows.turned, ImGuiTreeNodeFlags_DefaultOpen,
                                     view.filter.IsActive() || reveals(view, root.path), copy);
        drop_row(view, root.path);
        folder_menu(menu, root.path, true, view.assets, open_scene);
        draw_copy_state(view.imports, copy);
        if (open) {
            draw_folder(rows, root);
            ImGui::TreePop();
        }
        ImGui::PopID();
    }
    view.reveal.clear(); // gone from sight when the filter leaves it out
    background_menu(menu, view.roots.front().path, view.assets, open_scene);
    drop_below(view);
    if (!view.selected.empty() && ui::rename_key()) {
        rename_file(menu, view.selected, view.assets, open_scene);
    } else if (editing && !menu.drawn) { // its row went: filtered out, folded away or deleted
        menu.renaming.clear();
    }
    menu.reveal = menu.reveal && !editing;
    if (ask.selected && menu.told) { // one not shown yet is this click's own
        menu.why.clear();
    }
    // Under the rows: above them it would move them between a double-click's two.
    menu.told = menu.renaming.empty() && !menu.why.empty();
    if (menu.told) {
        ui::hint(menu.why.c_str());
    }
    draw_copy_end(view.imports.copy_end, ask.selected);
    draw_delete_dialog(menu, open_scene);
    take_changes(view, ask);
    return ask;
}

} // namespace loupe::window
