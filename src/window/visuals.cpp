// Colours by asset kind in the Project panel.
#include "window/visuals.hpp"

#include "editor/doc.hpp"
#include "ui/theme.hpp"

namespace loupe::window {

bool
icon::plays_path(const editor::Docs& docs, std::string_view director) {
    return std::ranges::any_of(docs.scene.objects, [&](const editor::Object& camera) {
        return camera.path_source && camera.path_source->director == director
               && (camera.path_source->keys.empty() || docs.paths.contains(camera.path));
    });
}

ImVec4
file_colour(project::AssetKind kind) {
    switch (kind) {
        case project::AssetKind::Scene: return ui::VALID_COLOUR;
        case project::AssetKind::Animation: return ImGui::ColorConvertU32ToFloat4(ui::CURVE_COLOUR);
        case project::AssetKind::Keys: return ImGui::ColorConvertU32ToFloat4(ui::KEY_COLOUR);
        case project::AssetKind::Other: return ui::SECONDARY_COLOUR;
        default: return ImGui::GetStyleColorVec4(ImGuiCol_Text);
    }
}

} // namespace loupe::window
