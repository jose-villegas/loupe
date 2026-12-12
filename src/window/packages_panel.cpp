#include "window/packages_panel.hpp"

#include <chrono>
#include <format>

#include "imgui.h"
#include "paths.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"
#include "window/panels.hpp"

namespace loupe::window {

namespace {

// The table's columns.
constexpr int COLUMNS = 5;

std::string
formats_text(const packages::Copy& copy) {
    if (copy.formats == packages::Formats::Match) {
        return "match";
    }
    std::string text;
    for (const FormatDiff& diff : copy.diffs) {
        text += std::format("{}{} {} (reads {})", text.empty() ? "" : "\n", diff.name, diff.writes, diff.reads);
    }
    return text;
}

std::string
tree_text(const packages::Copy& copy) {
    switch (copy.tree) {
        case packages::Tree::Clean: return "clean";
        case packages::Tree::Dirty: return "changes";
        case packages::Tree::NotGit: return copy.folder.empty() ? "" : "not git";
    }
    return "";
}

std::string
joined(const std::vector<std::string>& names) {
    std::string text;
    for (const std::string& name : names) {
        text += (text.empty() ? "" : ", ") + name;
    }
    return text;
}

} // namespace

void
draw_packages(Packages& panel) {
    panel.refresh = false;
    const bool running =
        panel.refreshing.valid() && panel.refreshing.wait_for(std::chrono::seconds(0)) != std::future_status::ready;
    if (ImGui::BeginTable("##packages", COLUMNS, ImGuiTableFlags_RowBg | ImGuiTableFlags_BordersInnerV)) {
        ImGui::TableSetupColumn("Package");
        ImGui::TableSetupColumn("Copy");
        ImGui::TableSetupColumn("Commit");
        ImGui::TableSetupColumn("Formats");
        ImGui::TableSetupColumn("Used by");
        ImGui::TableHeadersRow();
        for (size_t row = 0; row < panel.copies.size(); ++row) {
            const packages::Copy& copy = panel.copies[row];
            ImGui::PushID(static_cast<int>(row));
            ImGui::TableNextRow();
            ImGui::TableNextColumn();
            // manual: data, the package's name, which selects its row
            if (ImGui::Selectable(copy.package.c_str(), panel.selected == row, ImGuiSelectableFlags_SpanAllColumns)) {
                panel.selected = row;
            }
            ImGui::TableNextColumn();
            ImGui::TextUnformatted(copy.folder.empty() ? "bundled" : utf8(copy.folder.filename()).c_str());
            ImGui::TableNextColumn();
            ImGui::TextUnformatted(std::format("{} {} {}", copy.commit, copy.date, tree_text(copy)).c_str());
            ImGui::TableNextColumn();
            if (copy.formats == packages::Formats::Match) {
                ImGui::TextUnformatted("match");
            } else {
                ImGui::TextColored(ERROR_COLOUR, "%s", formats_text(copy).c_str());
            }
            ImGui::TableNextColumn();
            ImGui::TextUnformatted(joined(copy.used_by).c_str());
            ImGui::PopID();
        }
        ImGui::EndTable();
    }
    if (!panel.selected || *panel.selected >= panel.copies.size()) {
        return;
    }
    const packages::Copy& copy = panel.copies[*panel.selected];
    ImGui::SeparatorText(copy.package.c_str());
    {
        const FontScope mono(FontRole::Mono);
        ImGui::TextUnformatted(copy.folder.empty() ? "bundled with Loupe" : utf8(copy.folder).c_str());
        if (!copy.superproject.empty()) {
            ImGui::TextUnformatted(std::format("a submodule of {}", utf8(copy.superproject)).c_str());
        }
    }
    if (!copy.dirty.empty()) {
        ImGui::TextWrapped("Changes: %s", joined(copy.dirty).c_str());
    }
    if (copy.formats != packages::Formats::Match) {
        ImGui::TextColored(ERROR_COLOUR, "Writes packs this Loupe does not read:\n%s", formats_text(copy).c_str());
    }
    if (const std::string label = packages::refresh_label(copy); label.empty()) {
        ImGui::TextDisabled("Moves with Loupe: About updates it");
    } else {
        ImGui::BeginDisabled(running);
        panel.refresh = ImGui::Button((label + "###Refresh").c_str());
        ImGui::EndDisabled();
    }
    if (running) {
        ImGui::TextUnformatted("Refreshing...");
    } else if (!panel.refreshed.empty()) {
        ImGui::TextWrapped("%s", panel.refreshed.c_str());
    }
}

} // namespace loupe::window
