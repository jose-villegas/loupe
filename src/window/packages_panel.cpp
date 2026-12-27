#include "window/packages_panel.hpp"

#include <algorithm>
#include <format>

#include "imgui.h"
#include "paths.hpp"
#include "tools.hpp"
#include "window/flow.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"
#include "window/panels.hpp"
#include "window/wait_notice.hpp"

namespace loupe::window {

namespace {

// first_size() at a scale of 1, and the margin it leaves around the window.
constexpr std::array<float, 2> FIRST_SIZE{860, 420};
constexpr float FIRST_MARGIN = 60;

// The table's columns.
constexpr int COLUMNS = 5;
// The commit column's share of the table, whose others are 1.
constexpr float COMMIT_SHARE = 1.6F;

std::string
formats_text(const packages::Copy& copy) {
    if (!copy.incompatible.empty()) {
        return copy.incompatible;
    }
    if (copy.formats == packages::Formats::Match) {
        return std::string(packages::name(copy.formats));
    }
    std::string text;
    for (const FormatDiff& diff : copy.diffs) {
        text += std::format("{}{} {} (reads {})", text.empty() ? "" : "\n", diff.name, diff.writes, diff.reads);
    }
    return text;
}

// `text` from outside as a widget's label: ImGui takes what follows ## for an
// ID and hides it, so a folder "bundled##x" would read as "bundled".
std::string
label_of(std::string text) {
    for (size_t at = text.find("##"); at != std::string::npos; at = text.find("##", at + 1)) {
        text.insert(at + 1, "\\");
    }
    return text;
}

std::string
joined(const std::vector<std::string>& names) {
    std::string text;
    for (const std::string& name : names) {
        text += (text.empty() ? "" : ", ") + shown(std::string_view(name));
    }
    return text;
}

// Whether your trust is what stands between `copy` and its use, not a folder
// that is gone or holds no autana this Loupe can use.
bool
needs_trust(const packages::Copy& copy) {
    return copy.tree == packages::Tree::Untrusted && copy.incompatible.empty();
}

// Its commit and date, its branch and whether it is changed, and the commit's subject.
std::string
commit_text(const packages::Copy& copy) {
    if (copy.folder.empty()) {
        return copy.commit;
    }
    if (needs_trust(copy)) {
        return "Needs trust";
    }
    if (copy.tree == packages::Tree::Untrusted) {
        return {};
    }
    if (copy.tree == packages::Tree::NotGit) {
        return std::string(packages::name(copy.tree));
    }
    return std::format("{} {}\n{}, {}\n{}", copy.commit, copy.date, copy.branch.empty() ? "on no branch" : copy.branch,
                       packages::name(copy.tree), copy.subject);
}

// One row of the table: `copy`, selected when its name is clicked.
void
draw_row(Packages& panel, size_t row) {
    const packages::Copy& copy = panel.copies[row];
    ImGui::PushID(static_cast<int>(row));
    ImGui::TableNextRow();
    // The name last, so its highlight is as tall as the row's tallest cell.
    float height = ImGui::GetTextLineHeight();
    int column = 0;
    const auto cell = [&](const std::string& text) {
        ImGui::TableSetColumnIndex(++column);
        ImGui::TextWrapped("%s", text.c_str());
        height = std::max(height, ImGui::GetItemRectSize().y);
    };
    cell(packages::origin(copy));
    cell(commit_text(copy));
    const bool fits = copy.formats == packages::Formats::Match && copy.incompatible.empty();
    ImGui::PushStyleColor(ImGuiCol_Text, fits ? ImGui::GetStyleColorVec4(ImGuiCol_Text) : ERROR_COLOUR);
    cell(formats_text(copy));
    ImGui::PopStyleColor();
    cell(joined(copy.used_by));
    ImGui::TableSetColumnIndex(0);
    const std::string label = label_of(packages::checkout_label(copy.folder)) + "###copy";
    // manual: data, the copy's name, which selects its row
    if (ImGui::Selectable(label.c_str(), panel.selected == row, ImGuiSelectableFlags_SpanAllColumns,
                          ImVec2(0, height))) {
        panel.selected = row;
        panel.confirm.clear();
    }
    ImGui::PopID();
}

void
draw_table(Packages& panel) {
    if (ImGui::BeginTable("##packages", COLUMNS,
                          ImGuiTableFlags_RowBg | ImGuiTableFlags_BordersInnerV | ImGuiTableFlags_SizingStretchSame)) {
        ImGui::TableSetupColumn("autana");
        ImGui::TableSetupColumn("Comes from");
        ImGui::TableSetupColumn("Commit", ImGuiTableColumnFlags_WidthStretch, COMMIT_SHARE);
        ImGui::TableSetupColumn("Formats");
        ImGui::TableSetupColumn("Used by");
        ImGui::TableHeadersRow();
        for (size_t row = 0; row < panel.copies.size(); ++row) {
            draw_row(panel, row);
        }
        ImGui::EndTable();
    }
}

// Under the selected `copy`'s folder and Use: its changes and formats, Refresh
// disabled while a job runs or a scene opens (`running`), and Remove, which a
// listing under way leaves usable.
void
draw_selected(Packages& panel, const packages::Copy& copy, bool running) {
    if (!copy.superproject.empty()) {
        ImGui::TextWrapped("%s", std::format("A submodule of {}", shown(copy.superproject)).c_str());
    }
    if (!copy.dirty.empty()) {
        ImGui::TextWrapped("Changes: %s", joined(copy.dirty).c_str());
    }
    if (!copy.incompatible.empty()) {
        ImGui::TextWrapped("%s", copy.incompatible.c_str());
    } else if (copy.formats != packages::Formats::Match) {
        ImGui::TextWrapped("Differs from the loaded renderer:\n%s", formats_text(copy).c_str());
    }
    if (const std::string label = packages::refresh_label(copy); label.empty()) {
        ImGui::TextDisabled("Moves with Loupe: About updates it");
    } else {
        ImGui::BeginDisabled(running || copy.tree == packages::Tree::Untrusted);
        panel.refresh = ImGui::Button((label_of(label) + "###Refresh").c_str());
        ImGui::EndDisabled();
    }
    if (copy.added) {
        flow(button_width("Remove"));
        ImGui::BeginDisabled(panel.refreshing || panel.opening || panel.preparing.running());
        panel.remove = ImGui::Button("Remove");
        ImGui::EndDisabled();
        ImGui::SetItemTooltip("Takes the row out and forgets that you trusted it. The folder stays on disk.");
    }
}

// Where `copy` is, and Use for this project, as use_offer() says; disabled
// while a Refresh moves a checkout. A listing under way leaves it usable.
void
draw_use(Packages& panel, const packages::Copy& copy, const std::optional<ProjectAutana>& project) {
    ImGui::SeparatorText(label_of(packages::checkout_label(copy.folder)).c_str());
    if (!copy.folder.empty()) {
        const FontScope mono(FontRole::Mono);
        ImGui::TextWrapped("%s", shown(copy.folder).c_str());
    }
    const UseOffer offer = use_offer(copy, project);
    if (offer == UseOffer::InUse && copy.tree != packages::Tree::Untrusted
        && (copy.folder.empty() || copy.folder != panel.failed)) {
        ImGui::TextDisabled("This project's tools run from it");
    } else if (offer != UseOffer::None) {
        ImGui::BeginDisabled(panel.refreshing || panel.opening || !copy.incompatible.empty());
        panel.use = ImGui::Button("Use for this project");
        ImGui::EndDisabled();
    }
    if (project && !copy.folder.empty() && project->named == copy.folder) {
        ImGui::TextWrapped("The open project's loupe.project.toml names this folder. Loupe goes by your choice alone.");
        panel.drop_line = ImGui::Button("Remove the line from the file");
    }
}

// Add..., then its field, Browse... and Add.
void
draw_add(AddAutana& adding) {
    if (!adding.shown) {
        adding.shown = ImGui::Button("Add...");
        return;
    }
    ImGui::SetNextItemWidth(-text_width("Folder ") - ImGui::GetStyle().ItemInnerSpacing.x);
    const bool entered = ImGui::InputTextWithHint("Folder", "an autana on this disk", adding.address.data(),
                                                  adding.address.size(), ImGuiInputTextFlags_EnterReturnsTrue);
    adding.browse = ImGui::Button(titled(icon::OPEN, "Browse...").data());
    flow(button_width("Add"));
    ImGui::BeginDisabled(adding.looking);
    adding.add = (ImGui::Button("Add") || entered) && !adding.looking;
    ImGui::EndDisabled();
    flow(button_width("Cancel"));
    if (ImGui::Button("Cancel")) {
        adding = {};
    }
    if (!adding.why.empty()) {
        ImGui::TextWrapped("%s", adding.why.c_str());
    }
}

void
draw_trust(Packages& panel) {
    // Keep the decision in view even when the path spans many lines.
    if (ImGui::BeginChild("##permission", ImVec2(0, -ImGui::GetFrameHeightWithSpacing()))) {
        if (panel.confirm_refresh) {
            ImGui::TextWrapped("Refresh also moves the repository holding this submodule and may run its Git hooks.");
        }
        ImGui::TextWrapped("Trust %s? Its build scripts and native renderer can run with your permissions, "
                           "including after updates.",
                           shown(panel.confirm).c_str());
    }
    ImGui::EndChild();
    panel.confirmed = ImGui::Button("Trust this checkout");
    flow(button_width("Cancel"));
    if (ImGui::Button("Cancel")) {
        panel.confirm.clear();
    }
}

std::string
renderer_notice(const Packages& panel) {
    if (!panel.failed.empty()) {
        return packages::checkout_label(panel.failed) + ": " + panel.failure;
    }
    if (panel.selected && *panel.selected < panel.copies.size() && needs_trust(panel.copies[*panel.selected])) {
        return "Needs your trust before it can draw";
    }
    return {};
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
        const bool any = panel.selected && *panel.selected < panel.copies.size();
        const std::filesystem::path folder = any ? panel.copies[*panel.selected].folder : std::filesystem::path{};
        panel.copies = std::move(got->copies);
        const auto row = std::ranges::find(panel.copies, folder, &packages::Copy::folder);
        panel.selected = any && row != panel.copies.end()
                             ? std::optional(static_cast<size_t>(row - panel.copies.begin()))
                             : std::nullopt;
    }
    return got;
}

std::string_view
name(UseOffer offer) {
    static constexpr std::string_view NAMES[] = {"", "use", "in use"};
    return NAMES[static_cast<size_t>(offer)];
}

UseOffer
use_offer(const packages::Copy& copy, const std::optional<ProjectAutana>& project) {
    if (!project) {
        return UseOffer::None;
    }
    return !project->asked && copy.folder == project->tools ? UseOffer::InUse : UseOffer::Use;
}

std::string
draw_renderer_wait(Packages& panel) {
    const bool cancelled = panel.preparing.cancelled();
    auto notice = wait_notice(cancelled ? "Cancelling renderer build" : "Building renderer",
                              panel.preparing.elapsed_s(), cancelled ? std::nullopt : panel.progress.fraction());
    if (draw_wait_notice(notice, !cancelled)) {
        panel.preparing.cancel();
    }
    return notice.text;
}

static void
draw_status(Packages& panel) {
    if (panel.preparing.running()) {
        panel.status = draw_renderer_wait(panel);
        return;
    }
    panel.status = renderer_notice(panel);
    if (!panel.status.empty()) {
        ImGui::TextWrapped("%s", panel.status.c_str());
    }
}

std::array<float, 2>
first_size(float scale, const std::array<float, 2>& room) {
    // At least a sliver, in a window smaller than the margins.
    const auto fit = [&](size_t side) {
        return std::max(FIRST_MARGIN, std::min(FIRST_SIZE[side] * scale, room[side] - 2 * FIRST_MARGIN));
    };
    return {fit(0), fit(1)};
}

void
draw_packages(Packages& panel, const std::optional<ProjectAutana>& project) {
    panel.refresh = false;
    panel.use = false;
    panel.remove = false;
    panel.drop_line = false;
    panel.adding.browse = false;
    panel.adding.add = false;
    panel.confirmed = false;
    panel.status.clear();
    if (!panel.confirm.empty() && !panel.opening && !panel.refreshing) {
        draw_trust(panel);
        return;
    }
    draw_status(panel);
    const bool running = panel.job.running();
    if (running) {
        draw_wait_notice(
            wait_notice(panel.refreshing ? "Refreshing checkout" : "Listing checkouts", panel.job.elapsed_s()));
    }
    draw_table(panel);
    draw_add(panel.adding);
    if (panel.selected && *panel.selected < panel.copies.size()) {
        const auto& copy = panel.copies[*panel.selected];
        draw_use(panel, copy, project);
        draw_selected(panel, copy, running || panel.opening);
    }
    if (!panel.refreshing && !panel.refreshed.empty()) {
        ImGui::TextWrapped("%s", panel.refreshed.c_str());
    }
}

} // namespace loupe::window
