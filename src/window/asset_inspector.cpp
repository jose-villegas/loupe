#include "window/asset_inspector.hpp"

#include <algorithm>
#include <array>
#include <cstddef>
#include <format>
#include <stop_token>
#include <string>
#include <string_view>
#include <utility>
#include <vector>

#include "failure.hpp"
#include "imgui.h"
#include "pack.hpp"
#include "paths.hpp"
#include "ui/draw_failure.hpp"
#include "ui/flow.hpp"
#include "ui/fonts.hpp"
#include "ui/icons.hpp"
#include "ui/list.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "window/panels.hpp"
#include "window/visuals.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The Combo picking among a source's imports, and the Used by heading.
constexpr const char IMPORT_LABEL[] = "Import";
constexpr const char USED_BY[] = "Used by";

// `import` as read since the last scan; none while it is read, which this
// starts. One read at a time: they share `folder`, so another's is ended first.
const ImportShown*
shown(ProjectView& view, const fs::path& import, const fs::path& folder) {
    ImportReading& reading = view.reading;
    const bool cancelled = reading.job.cancelled();
    if (std::optional<ImportShown> read = reading.job.take(); read && !cancelled) {
        view.read_imports.insert_or_assign(reading.import, std::move(*read));
    }
    if (const auto found = view.read_imports.find(import); found != view.read_imports.end()) {
        return &found->second;
    }
    if (!reading.job.running()) {
        reading.import = import;
        reading.job.start([import, folder](const std::stop_token& stop) {
            ImportShown read;
            read.read = project::read_import(import, folder, &read.why, stop);
            return read;
        });
    } else if (reading.import != import) {
        reading.job.cancel();
    }
    return nullptr;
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
    ImGui::PushStyleColor(ImGuiCol_Text, read.valid ? ui::VALID_COLOUR : ui::ERROR_COLOUR);
    if (read.valid) {
        ImGui::Text("%s valid", ui::icon::VALID);
    } else {
        ImGui::TextWrapped("%s %s", ui::icon::INVALID, read.error.c_str());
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
            ui::hint("No keys");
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

// The scenes `import` is used by; the one clicked, to open, if any.
std::optional<fs::path>
draw_used_by(const project::Asset* import, ui::FoldedLists& folded) {
    const std::vector<fs::path> scenes = import == nullptr ? std::vector<fs::path>{} : import->used_by;
    const auto entry = [&scenes](size_t i) {
        const std::string name = ui::label_of(utf8(scenes[i].filename()));
        return ui::ListEntry{.label = std::format("{} {}", icon::of(project::AssetKind::Scene), name),
                             .detail = {},
                             .tip = "Open " + utf8(scenes[i])};
    };
    const ui::ListAsk ask = ui::draw_list(
        folded, {.name = USED_BY, .count = scenes.size(), .entry = entry, .empty = "No scene in the project uses it"});
    return ask.clicked ? std::optional(scenes[*ask.clicked]) : std::nullopt;
}

// Ignore a read overtaken by a new selection, scene open or project scan.
const ProbeRead*
read_settings(ProbePanel& panel, const fs::path& file, const fs::path& pack, const fs::path& folder) {
    if (file != panel.file || pack != panel.pack) {
        panel.job.cancel();
        panel.read.reset();
    }
    if (auto result = panel.job.take(); result && !panel.job.cancelled()) {
        panel.read = std::move(result);
    }
    if (panel.read) {
        return &*panel.read;
    }
    if (!panel.job.running()) {
        panel.file = file;
        panel.pack = pack;
        panel.job.start([file, pack, folder](const std::stop_token& stop) {
            ProbeRead result;
            result.settings = editor::read_probes({.toml = file, .pack = pack, .folder = folder}, &result.why, stop);
            return result;
        });
    }
    panel.shown = "reading";
    ui::draw_wait_notice(ui::wait_notice_at_once("Reading probe settings", panel.job.elapsed_s()));
    return nullptr;
}

const char*
probe_tip(std::string_view key) {
    if (key == "spacing") {
        return "Requested grid cell width in the source mesh's units.\n"
               "Automatic starts at 32 times the camera's near distance.\n"
               "The baker widens cells as needed to fit the camera region\n"
               "or the mesh bounds in at most 1,024 cells.";
    }
    if (key == "directions") {
        return "How many directions each probe samples around it.";
    }
    return "How many independent light paths to trace in each direction.";
}

bool
probe_field(const char* label, float column, std::string& value, const std::string& fallback) {
    ImGui::AlignTextToFramePadding();
    ImGui::TextUnformatted(label);
    ImGui::SetItemTooltip("%s", probe_tip(label));
    ImGui::SameLine(column + ImGui::GetStyle().WindowPadding.x);
    ImGui::SetNextItemWidth(-1.0F);
    std::array<char, 64> text{};
    std::copy_n(value.begin(), std::min(value.size(), text.size() - 1), text.begin());
    const ui::FontScope mono(ui::FontRole::Mono);
    const auto flags = ImGuiInputTextFlags_AutoSelectAll | ImGuiInputTextFlags_CharsScientific;
    ImGui::PushID(label);
    const bool changed = ImGui::InputTextWithHint("##value", fallback.c_str(), text.data(), text.size(), flags);
    if (changed) {
        value = text.data();
    }
    if (ImGui::BeginItemTooltip()) {
        ImGui::TextUnformatted(probe_tip(label));
        ImGui::TextDisabled("Clear to use %s", fallback.c_str());
        ImGui::EndTooltip();
    }
    ImGui::PopID();
    return changed;
}

void
probe_rows(ProbePanel& panel, Editor* editor, const editor::ProbeSettings& settings, const std::string& name) {
    constexpr std::array labels = {"spacing", "directions", "spp"};
    const float column = field_column(labels);
    editor::ProbeValues values = editor == nullptr ? settings.values : editor->probe_edit.shown(editor->work, name);
    for (const char* label : labels) {
        std::string& value = values.at(label);
        const std::string& fallback = settings.defaults.at(label);
        const std::string shown = value.empty() ? fallback + " (default)" : value;
        panel.shown += " " + shown;
        if (editor == nullptr) {
            ImGui::TextWrapped("%s: %s", label, shown.c_str());
            ImGui::SetItemTooltip("%s", probe_tip(label));
            continue;
        }
        if (probe_field(label, column, value, fallback)) {
            editor->probe_edit.set(editor->work, name, values);
        }
        if (ImGui::IsItemDeactivatedAfterEdit() || ImGui::IsKeyChordPressed(ImGuiMod_Ctrl | ImGuiKey_S)) {
            editor->probe_edit.end(editor->work);
        }
    }
    if (editor != nullptr && std::ranges::any_of(values, [](const auto& entry) { return entry.second.empty(); })) {
        ui::hint("Grey values are defaults.");
    }
}

void
probe_view(ProbePanel& panel, Editor& editor, const InspectorScene& scene, const editor::ProbeSettings& settings) {
    const bool toggle = std::exchange(panel.toggle, false);
    const auto row = std::ranges::find(scene.views, "probes", &DebugView::name);
    if (!settings.baked) {
        ui::hint("No baked probes in this scene.");
        panel.shown += " No baked probes";
    } else if (row != scene.views.end()) {
        const int view = scene.frames->view();
        const bool showing = view == row->id;
        if (showing && (ImGui::Button("Hide probes") || toggle)) {
            scene.pick = editor.previous_view;
        } else if (!showing && (ImGui::Button("Show probes") || toggle)) {
            editor.previous_view = view;
            scene.pick = row->id;
        }
        panel.shown += " baked";
    }
}

void
probe_status(ProbePanel& panel, const Editor& editor, const editor::ProbeSettings& settings, ui::FoldedLists& folded) {
    if (settings.baked && (settings.values != settings.packed || editor.probe_edit.open())) {
        constexpr const char* older =
            "The light grid is older than these settings. Bake the probes again, then open the scene again.";
        ImGui::TextWrapped("%s", older);
        panel.shown += " ";
        panel.shown += older;
    }
    ui::hint(unsaved(editor) ? "Unsaved changes (Ctrl+S saves)" : "No unsaved changes");
    draw_save_status(editor, folded);
}

std::optional<fs::path>
draw_probes(ProjectView& view, const fs::path& folder, const InspectorScene& scene) {
    ProbePanel& panel = view.probes;
    fs::path owner = view.selected;
    owner.replace_extension().replace_extension(SCENE_SUFFIX);
    const std::string name = utf8(owner.filename());
    ImGui::TextWrapped("Scene: %s", name.c_str());
    ImGui::SetItemTooltip("%s", utf8(owner).c_str());
    ImGui::SeparatorText("Probe settings");
    Editor* editor = view.work.docs.scene.toml == owner ? scene.editor : nullptr;
    const fs::path pack = editor != nullptr ? pack_file(scene.frames->built().pack) : fs::path{};
    auto& docs = view.work.docs.probes;
    if (editor == nullptr || !docs.contains(name)) {
        if (editor == nullptr) {
            panel.toggle = false;
        }
        const ProbeRead* read = read_settings(panel, view.selected, pack, folder);
        if (read == nullptr) {
            return std::nullopt;
        }
        if (!read->settings) {
            ui::draw_failure(headline(read->why), detail(read->why));
            panel.shown = read->why;
            return std::nullopt;
        }
        if (editor == nullptr) {
            panel.shown = name;
            probe_rows(panel, nullptr, *read->settings, name);
            panel.shown += " read-only";
            ui::hint("Open to edit.");
            ui::flow(ui::button_width("Open scene"));
            if (ImGui::Button("Open scene")) {
                return owner;
            }
            return std::nullopt;
        }
        docs.emplace(name, *read->settings);
    }
    panel.shown = name;
    panel.editable = true;
    const auto& settings = docs.at(name);
    probe_rows(panel, editor, settings, name);
    probe_view(panel, *editor, scene, settings);
    probe_status(panel, *editor, settings, scene.folded);
    return std::nullopt;
}

} // namespace

std::optional<fs::path>
draw_asset_inspector(ProjectView& view, const fs::path& folder, const InspectorScene& scene) {
    const project::Asset* asset = asset_at(view, view.selected);
    if (asset == nullptr) {
        return std::nullopt;
    }
    ImGui::Text("%s %s", icon::of(asset->kind), utf8(asset->path.filename()).c_str());
    ImGui::SameLine();
    ImGui::TextDisabled("%s", project::kind_name(asset->kind));
    {
        const ui::FontScope mono(ui::FontRole::Mono);
        // Under its root, as the Project panel shows it, the same in any checkout; the whole path on hover.
        const auto index = static_cast<size_t>(asset - view.assets.data());
        const std::string under_root =
            utf8(view.work.docs.project.roots[asset->root].filename()) + "/" + view.texts[index];
        ImGui::TextWrapped("%s", under_root.c_str());
        ImGui::SetItemTooltip("%s", utf8(asset->path).c_str());
    }
    if (asset->kind == project::AssetKind::Probes) {
        return draw_probes(view, folder, scene);
    }
    const std::optional<fs::path> import = project::shown_import(*asset, view.picked_import);
    if (!import) {
        if (asset->kind == project::AssetKind::Source) {
            ui::hint("No import in the project names this source");
        }
        return std::nullopt;
    }
    if (asset->kind == project::AssetKind::Source) {
        draw_import_pick(view, *asset, *import);
    }
    ImGui::Spacing();
    const ImportShown* read = shown(view, *import, folder);
    if (read == nullptr) {
        ui::draw_wait_notice(ui::wait_notice_at_once("Reading the import", view.reading.job.elapsed_s()));
        return std::nullopt;
    }
    if (!read->read) {
        ImGui::PushStyleColor(ImGuiCol_Text, ui::ERROR_COLOUR);
        ImGui::TextWrapped("%s", read->why.c_str());
        ImGui::PopStyleColor();
        return std::nullopt;
    }
    draw_validity(*read->read);
    ImGui::TextDisabled("%s Read-only until P2", ui::icon::READ_ONLY);
    draw_tables(*read->read);
    return draw_used_by(asset_at(view, *import), scene.folded);
}

std::string
import_read_state(const ProjectView& view) {
    const project::Asset* asset = asset_at(view, view.selected);
    const std::optional<fs::path> import =
        asset != nullptr ? project::shown_import(*asset, view.picked_import) : std::nullopt;
    if (!import) {
        return "";
    }
    const auto found = view.read_imports.find(*import);
    std::string state = "reading";
    if (found != view.read_imports.end()) {
        state = found->second.read ? "read" : "failed";
    }
    return utf8(import->filename()) + " " + state;
}

} // namespace loupe::window
