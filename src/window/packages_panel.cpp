#include "window/packages_panel.hpp"

#include <format>

#include "imgui.h"
#include "paths.hpp"
#include "tools.hpp"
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
        return std::string(packages::name(copy.formats));
    }
    std::string text;
    for (const FormatDiff& diff : copy.diffs) {
        text += std::format("{}{} {} (reads {})", text.empty() ? "" : "\n", diff.name, diff.writes, diff.reads);
    }
    return text;
}

std::string
joined(const std::vector<std::string>& names) {
    std::string text;
    for (const std::string& name : names) {
        text += (text.empty() ? "" : ", ") + name;
    }
    return text;
}

// One row of the table: `copy`, selected when its name is clicked.
void
draw_row(Packages& panel, size_t row) {
    const packages::Copy& copy = panel.copies[row];
    ImGui::PushID(static_cast<int>(row));
    ImGui::TableNextRow();
    ImGui::TableNextColumn();
    // manual: data, the package's name, which selects its row
    if (ImGui::Selectable(copy.package.c_str(), panel.selected == row, ImGuiSelectableFlags_SpanAllColumns)) {
        panel.selected = row;
    }
    ImGui::TableNextColumn();
    ImGui::TextUnformatted(packages::checkout_label(copy.folder).c_str());
    ImGui::TableNextColumn();
    ImGui::TextUnformatted(
        std::format("{} {} {}", copy.commit, copy.date, copy.folder.empty() ? "" : packages::name(copy.tree)).c_str());
    ImGui::TableNextColumn();
    if (copy.formats == packages::Formats::Match) {
        ImGui::TextUnformatted(formats_text(copy).c_str());
    } else {
        ImGui::TextColored(ERROR_COLOUR, "%s", formats_text(copy).c_str());
    }
    ImGui::TableNextColumn();
    ImGui::TextUnformatted(joined(copy.used_by).c_str());
    ImGui::PopID();
}

// Under the table, the selected `copy`: where it is, its changes and formats,
// and Refresh, disabled while a job runs or a scene opens (`running`).
void
draw_selected(Packages& panel, const packages::Copy& copy, bool running) {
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
}

// Use for this project on `copy`, as use_offer() says; disabled while a
// Refresh moves a checkout. A listing under way leaves it usable.
void
draw_use(Packages& panel, const packages::Copy& copy, const std::optional<std::filesystem::path>& project) {
    const UseOffer offer = use_offer(copy, project);
    if (offer == UseOffer::InUse) {
        ImGui::TextDisabled("This project's tools run from it");
    } else if (offer == UseOffer::Use) {
        ImGui::BeginDisabled(panel.refreshing || panel.opening);
        panel.use = ImGui::Button("Use for this project");
        ImGui::EndDisabled();
    }
    if (offers_bundled(copy, project)) {
        ImGui::BeginDisabled(panel.refreshing || panel.opening);
        panel.use_bundled = ImGui::Button("Use bundled for this project");
        ImGui::EndDisabled();
    }
}

} // namespace

void
start_listing(Packages& panel, std::function<Listed(std::stop_token)> work, bool refreshing) {
    panel.job.start(std::move(work));
    panel.refreshing = refreshing;
    panel.listed = true;
}

bool
listing_due(const Packages& panel) {
    return !panel.listed && !panel.job.running();
}

std::optional<Listed>
take_listing(Packages& panel) {
    std::optional<Listed> got = panel.job.take();
    if (got) {
        panel.copies = std::move(got->copies);
    }
    return got;
}

std::string_view
name(UseOffer offer) {
    static constexpr std::string_view NAMES[] = {"", "use", "in use"};
    return NAMES[static_cast<size_t>(offer)];
}

bool
offers_bundled(const packages::Copy& copy, const std::optional<std::filesystem::path>& project) {
    return project && !copy.folder.empty() && !same_folder(*project, packages::cached(packages::bundled()));
}

UseOffer
use_offer(const packages::Copy& copy, const std::optional<std::filesystem::path>& project) {
    if (!project) {
        return UseOffer::None;
    }
    if (same_folder(packages::checkout(copy), *project)) {
        return UseOffer::InUse;
    }
    return copy.folder.empty() ? UseOffer::None : UseOffer::Use;
}

void
draw_packages(Packages& panel, const std::optional<std::filesystem::path>& project) {
    panel.refresh = false;
    panel.use = false;
    panel.use_bundled = false;
    const bool running = panel.job.running();
    if (running && !panel.refreshing && panel.copies.empty()) {
        ImGui::TextUnformatted("Listing...");
    }
    if (ImGui::BeginTable("##packages", COLUMNS, ImGuiTableFlags_RowBg | ImGuiTableFlags_BordersInnerV)) {
        ImGui::TableSetupColumn("Package");
        ImGui::TableSetupColumn("Copy");
        ImGui::TableSetupColumn("Commit");
        ImGui::TableSetupColumn("Formats");
        ImGui::TableSetupColumn("Used by");
        ImGui::TableHeadersRow();
        for (size_t row = 0; row < panel.copies.size(); ++row) {
            draw_row(panel, row);
        }
        ImGui::EndTable();
    }
    if (panel.selected && *panel.selected < panel.copies.size()) {
        draw_selected(panel, panel.copies[*panel.selected], running || panel.opening);
        draw_use(panel, panel.copies[*panel.selected], project);
    }
    if (running && panel.refreshing) {
        ImGui::TextUnformatted("Refreshing...");
    } else if (!panel.refreshed.empty()) {
        ImGui::TextWrapped("%s", panel.refreshed.c_str());
    }
}

} // namespace loupe::window
