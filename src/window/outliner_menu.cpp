#include "window/outliner_menu.hpp"

#include <string_view>
#include <utility>

#include "imgui.h"
// After imgui.h, whose types its header uses without including it.
#include "imgui_internal.h"
#include "paths.hpp"
#include "project/project.hpp"
#include "window/icons.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The drag's payload: a file's path, as UTF-8.
constexpr const char ASSET[] = "asset";
// The dialog's text wraps at this many of the font's heights.
constexpr float DIALOG_WIDTH = 26.0F;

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
    if (ImGui::MenuItem("Rename...")) {
        menu.ask_rename = true;
        menu.object = object;
        menu.why.clear();
        menu.name = {};
        object.copy(menu.name.data(), menu.name.size() - 1);
    }
    if (ImGui::MenuItem("Delete")) {
        ask(menu, ObjectTask::Delete, object);
    }
    ImGui::EndPopup();
}

void
outliner_background(OutlinerMenu& menu, bool lit) {
    take_drop(menu);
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

void
draw_rename_dialog(OutlinerMenu& menu) {
    if (std::exchange(menu.ask_rename, false)) {
        ImGui::OpenPopup(RENAME_OBJECT.title.data());
    }
    if (!ImGui::BeginPopupModal(RENAME_OBJECT.title.data(), nullptr, ImGuiWindowFlags_AlwaysAutoResize)) {
        return;
    }
    if (ImGui::IsWindowAppearing()) {
        ImGui::SetKeyboardFocusHere();
    }
    bool go = ImGui::InputText("Name", menu.name.data(), menu.name.size(), ImGuiInputTextFlags_EnterReturnsTrue);
    if (!menu.why.empty()) {
        ImGui::PushTextWrapPos(ImGui::GetFontSize() * DIALOG_WIDTH);
        ImGui::TextUnformatted(menu.why.c_str());
        ImGui::PopTextWrapPos();
    }
    go |= ImGui::Button("Rename");
    ImGui::SameLine();
    const bool cancelled = ImGui::Button("Cancel");
    if (go) {
        menu.asked = ObjectAsk{.task = ObjectTask::Rename, .object = menu.object, .name = menu.name.data(), .mesh = {}};
    }
    if (std::exchange(menu.renamed, false) || cancelled) {
        ImGui::CloseCurrentPopup();
    }
    ImGui::EndPopup();
}

} // namespace loupe::window
