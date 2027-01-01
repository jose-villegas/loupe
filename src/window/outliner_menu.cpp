#include "window/outliner_menu.hpp"

#include <string_view>
#include <utility>

#include "imgui.h"
// After imgui.h, whose types its header uses without including it.
#include "imgui_internal.h"
#include "paths.hpp"
#include "project/project.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The drag's payload: a file's path, as UTF-8.
constexpr const char ASSET[] = "asset";

// Whether `asset` can be dropped in a scene: an import, or a source one is made of.
bool
draws(const fs::path& asset) {
    const project::AssetKind kind = project::kind_of(asset);
    return kind == project::AssetKind::Import || kind == project::AssetKind::Source;
}

void
ask(OutlinerMenu& menu, ObjectTask task, const std::string& object = {}) {
    menu.asked = ObjectAsk{.task = task, .object = object, .name = {}, .mesh = {}};
}

void
rename_object(OutlinerMenu& menu, const std::string& object) {
    menu.renaming = object;
    menu.drawn = true; // its row is, from the next tick
    menu.why.clear();
    ui::edit_name(menu.field, object);
}

// The mesh dropped on the panel this tick, if any.
void
take_drop(OutlinerMenu& menu) {
    const ImGuiWindow* panel = ImGui::GetCurrentWindow();
    if (!ImGui::BeginDragDropTargetCustom(panel->InnerRect, panel->ID)) {
        return;
    }
    if (const ImGuiPayload* payload = ImGui::AcceptDragDropPayload(ASSET)) {
        const std::string_view path(static_cast<const char*>(payload->Data), static_cast<size_t>(payload->DataSize));
        menu.asked =
            ObjectAsk{.task = ObjectTask::AddMesh, .object = {}, .name = {}, .mesh = from_utf8(std::string(path))};
    }
    ImGui::EndDragDropTarget();
}

} // namespace

void
drag_asset(const fs::path& asset) {
    if (!draws(asset) || !ImGui::BeginDragDropSource()) {
        return;
    }
    const std::string path = utf8(asset);
    ImGui::SetDragDropPayload(ASSET, path.data(), path.size());
    ImGui::TextUnformatted(utf8(asset.filename()).c_str());
    ImGui::EndDragDropSource();
}

void
object_menu(OutlinerMenu& menu, const std::string& object) {
    if (!ImGui::BeginPopupContextItem()) {
        return;
    }
    if (ImGui::MenuItem("Duplicate")) {
        ask(menu, ObjectTask::Duplicate, object);
    }
    if (ImGui::MenuItem("Rename")) {
        rename_object(menu, object);
    }
    if (ImGui::MenuItem("Delete")) {
        ask(menu, ObjectTask::Delete, object);
    }
    ImGui::EndPopup();
}

void
draw_object_name(OutlinerMenu& menu) {
    menu.drawn = true;
    const ui::NameDone done = ui::draw_name_field(menu.field, menu.renaming, "");
    if (done == ui::NameDone::Entered || done == ui::NameDone::Left) {
        menu.asked =
            ObjectAsk{.task = ObjectTask::Rename, .object = menu.renaming, .name = menu.field.text.data(), .mesh = {}};
    }
    if (done == ui::NameDone::Dropped) {
        menu.why.clear();
    }
    // One entered stays in its field until the window has taken it: a name refused is edited again.
    if (done == ui::NameDone::Dropped || done == ui::NameDone::Left) {
        menu.renaming.clear();
    }
}

void
outliner_background(OutlinerMenu& menu, const std::string& selected, bool lit) {
    take_drop(menu);
    if (!std::exchange(menu.drawn, false)) { // its row went: folded away, or its object gone
        menu.renaming.clear();
    }
    if (!selected.empty() && ui::rename_key()) {
        rename_object(menu, selected);
    }
    if (!ImGui::BeginPopupContextWindow("objects",
                                        ImGuiPopupFlags_MouseButtonRight | ImGuiPopupFlags_NoOpenOverItems)) {
        return;
    }
    if (ImGui::MenuItem("Add Camera")) {
        ask(menu, ObjectTask::AddCamera);
    }
    if (ImGui::MenuItem("Add Light", nullptr, false, lit)) {
        ask(menu, ObjectTask::AddLight);
    }
    if (!lit && ImGui::IsItemHovered(ImGuiHoveredFlags_AllowWhenDisabled)) {
        ImGui::SetTooltip("autana takes a light once a baked or skinned mesh is in the scene to read it");
    }
    ImGui::EndPopup();
}

} // namespace loupe::window
