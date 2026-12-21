#include "window/asset_inspector.hpp"

#include <algorithm>
#include <cstddef>
#include <string>
#include <vector>

#include "imgui.h"
#include "paths.hpp"
#include "window/flow.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"
#include "window/panels.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The validity line's colour for an import import_settings accepts.
constexpr ImVec4 VALID_COLOUR(0.45F, 0.85F, 0.5F, 1.0F);
// The Combo picking among a source's imports, and the Used by heading.
constexpr const char IMPORT_LABEL[] = "Import";
constexpr const char USED_BY[] = "Used by";

// `import`, read the first time since the last scan.
const ImportShown&
shown(ProjectView& view, const fs::path& import, const fs::path& folder) {
    const auto found = view.read_imports.find(import);
    if (found != view.read_imports.end()) {
        return found->second;
    }
    ImportShown read;
    read.read = project::read_import(import, folder, &read.why);
    return view.read_imports.emplace(import, std::move(read)).first->second;
}

// The asset at `path` among the view's, or none.
const project::Asset*
asset_at(const ProjectView& view, const fs::path& path) {
    const auto found = std::ranges::find(view.assets, path, &project::Asset::path);
    return found == view.assets.end() ? nullptr : &*found;
}

// A source's import: a Combo when several name it, its picks kept in `view`;
// the one name otherwise.
void
draw_import_pick(ProjectView& view, const project::Asset& source, const fs::path& import) {
    if (source.imports.size() == 1) {
        ImGui::TextDisabled("%s %s", IMPORT_LABEL, utf8(import.filename()).c_str());
        return;
    }
    if (ImGui::BeginCombo(IMPORT_LABEL, utf8(import.filename()).c_str())) {
        for (const fs::path& each : source.imports) {
            // manual: data, the imports' file names
            if (ImGui::Selectable(utf8(each.filename()).c_str(), each == import)) {
                view.picked_import = each;
            }
            ImGui::SetItemTooltip("%s", utf8(each).c_str());
        }
        ImGui::EndCombo();
    }
}

// Whether import_settings accepts the file: "valid" in green, or its refusal in red.
void
draw_validity(const project::ImportRead& read) {
    ImGui::PushStyleColor(ImGuiCol_Text, read.valid ? VALID_COLOUR : ERROR_COLOUR);
    if (read.valid) {
        ImGui::Text("%s valid", icon::VALID);
    } else {
        ImGui::TextWrapped("%s %s", icon::INVALID, read.error.c_str());
    }
    ImGui::PopStyleColor();
}

// Every table's rows, in the file's order, each under its name; a click copies a value.
void
draw_tables(const project::ImportRead& read) {
    std::vector<const char*> labels;
    for (const project::ImportTable& table : read.tables) {
        for (const project::ImportRow& row : table.rows) {
            labels.push_back(row.key.c_str());
        }
    }
    const float column = field_column(labels);
    const std::string file = utf8(read.file.filename());
    for (size_t i = 0; i < read.tables.size(); i++) {
        const project::ImportTable& table = read.tables[i];
        if (!table.name.empty()) {
            ImGui::SeparatorText(table.name.c_str());
        }
        ImGui::PushID(table.name.c_str());
        // A table holding only tables, such as [geometry] before geometry.simplify, has them next.
        const bool holds_tables = i + 1 < read.tables.size() && read.tables[i + 1].name.starts_with(table.name + ".");
        if (table.rows.empty() && !holds_tables) {
            hint("No keys");
        }
        for (const project::ImportRow& row : table.rows) {
            // manual: data, the import file's keys
            if (field_row(row.key.c_str(), column, row.value)) {
                ImGui::SetClipboardText(row.value.c_str());
            }
            ImGui::SetItemTooltip("%s\n%s:%d, click to copy", row.value.c_str(), file.c_str(), row.line);
        }
        ImGui::PopID();
    }
}

// The scenes `import` is used by, each a link that opens it; the one clicked, if any.
std::optional<fs::path>
draw_used_by(const project::Asset* import) {
    ImGui::SeparatorText(USED_BY);
    if (import == nullptr || import->used_by.empty()) {
        hint("No scene in the project uses it");
        return std::nullopt;
    }
    std::optional<fs::path> open;
    for (const fs::path& scene : import->used_by) {
        const std::string label = std::string(icon::of(project::AssetKind::Scene)) + " " + utf8(scene.filename());
        // manual: data, the scenes that use the import
        if (ImGui::TextLink(label.c_str())) {
            open = scene;
        }
        ImGui::SetItemTooltip("%s", utf8(scene).c_str());
    }
    return open;
}

} // namespace

std::optional<fs::path>
draw_asset_inspector(ProjectView& view, const fs::path& folder) {
    const project::Asset* asset = asset_at(view, view.selected);
    if (asset == nullptr) {
        return std::nullopt;
    }
    ImGui::Text("%s %s", icon::of(asset->kind), utf8(asset->path.filename()).c_str());
    ImGui::SameLine();
    ImGui::TextDisabled("%s", project::kind_name(asset->kind));
    {
        const FontScope mono(FontRole::Mono);
        // Under its root, as the Project panel shows it, the same in any checkout; the whole path on hover.
        const auto index = static_cast<size_t>(asset - view.assets.data());
        const std::string under_root =
            utf8(view.work.docs.project.roots[asset->root].filename()) + "/" + view.texts[index];
        ImGui::TextWrapped("%s", under_root.c_str());
        ImGui::SetItemTooltip("%s", utf8(asset->path).c_str());
    }
    const std::optional<fs::path> import = project::shown_import(*asset, view.picked_import);
    if (!import) {
        if (asset->kind == project::AssetKind::Source) {
            hint("No import in the project names this source");
        }
        return std::nullopt;
    }
    if (asset->kind == project::AssetKind::Source) {
        draw_import_pick(view, *asset, *import);
    }
    ImGui::Spacing();
    const ImportShown& read = shown(view, *import, folder);
    if (!read.read) {
        ImGui::PushStyleColor(ImGuiCol_Text, ERROR_COLOUR);
        ImGui::TextWrapped("%s", read.why.c_str());
        ImGui::PopStyleColor();
        return std::nullopt;
    }
    draw_validity(*read.read);
    ImGui::TextDisabled("%s Read-only until P2", icon::READ_ONLY);
    draw_tables(*read.read);
    return draw_used_by(asset_at(view, *import));
}

} // namespace loupe::window
