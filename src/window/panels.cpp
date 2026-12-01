#include "window/panels.hpp"

#include <algorithm>
#include <array>
#include <cfloat>
#include <cstddef>
#include <format>
#include <string>
#include <string_view>
#include <utility>

#include "imgui.h"
#include "imgui_internal.h"
#include "paths.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"

namespace loupe::window {

namespace {

// The menu bar's About item while an update waits; ###About keeps its ID the plain item's.
constexpr auto ABOUT_READY_ITEM = joined(name::ABOUT, " (update ready)###", name::ABOUT);
// How wide About's lines may run, in lines' heights, before a failure's reason wraps.
constexpr float ABOUT_WRAP_LINES = 32.0F;
// Shows or hides the Console, as in Unity.
constexpr ImGuiKeyChord CONSOLE_KEYS = ImGuiMod_Ctrl | ImGuiMod_Shift | ImGuiKey_C;

// The field rows' frames: this share of the style's padding, so they sit
// tighter than buttons and a short panel still fits each value.
constexpr float FIELD_PADDING = 0.5F;
// Room for one value as a field row's format writes it: DragScalar's own buffer.
constexpr size_t FIELD_TEXT_SIZE = 64;

// A DragFloat with its value left-aligned: ImGui centres a drag's text, so
// this draws it unseen and writes the value again from the frame's left. A
// value being typed is ImGui's own text field, left-aligned already.
bool
drag_left(float* value, float speed, const char* format) {
    const bool typing = ImGui::TempInputIsActive(ImGui::GetID(""));
    if (!typing) {
        ImGui::PushStyleColor(ImGuiCol_Text, IM_COL32(0, 0, 0, 0));
    }
    const bool changed = ImGui::DragFloat("", value, speed, 0.0F, 0.0F, format);
    if (!typing) {
        // Typing may start inside the drag, its text field hidden too: this frame, this text stands in for it.
        ImGui::PopStyleColor();
        std::array<char, FIELD_TEXT_SIZE> text = {};
        ImGui::DataTypeFormatString(text.data(), static_cast<int>(text.size()), ImGuiDataType_Float, value, format);
        const ImVec2 pad = ImGui::GetStyle().FramePadding;
        const ImVec2 min = ImGui::GetItemRectMin();
        const ImVec2 max = ImGui::GetItemRectMax();
        ImGui::RenderTextClipped(ImVec2(min.x + pad.x, min.y), ImVec2(max.x - pad.x, max.y), text.data(), nullptr,
                                 nullptr, ImVec2(0.0F, 0.5F));
    }
    return changed;
}

// One selectable row per item under `heading`; `label` gives its text and file,
// the file shown as a tooltip and picked by a click.
template <typename Item, typename Label>
void
scene_list(const char* heading, const std::vector<Item>& items, Label label, Start& start) {
    ImGui::SeparatorText(heading);
    if (items.empty()) {
        ImGui::TextDisabled("none");
    }
    ImGui::PushID(heading);
    for (size_t i = 0; i < items.size(); i++) {
        ImGui::PushID(static_cast<int>(i));
        const auto& [text, file] = label(items[i]);
        if (ImGui::Selectable(text.c_str())) {
            start.picked = file;
        }
        ImGui::SetItemTooltip("%s", utf8(file).c_str());
        ImGui::PopID();
    }
    ImGui::PopID();
}

// The menu bar's menus; whether About was clicked.
bool
draw_menu_bar(FileMenu& file, EditMenu& edit, bool* console, bool update_ready) {
    if (!ImGui::BeginMenuBar()) {
        return false;
    }
    if (ImGui::BeginMenu("File")) {
        file.open = ImGui::MenuItemEx("Open...", icon::OPEN);
        file.open_project = ImGui::MenuItemEx("Open Project...", icon::PROJECT);
        ImGui::Separator();
        file.save_project_as = ImGui::MenuItem("Save Project As...", nullptr, false, file.project);
        file.close_project = ImGui::MenuItem("Close Project", nullptr, false, file.project);
        ImGui::EndMenu();
    }
    if (edit.shown && ImGui::BeginMenu("Edit")) {
        edit.undo = ImGui::MenuItemEx("Undo", icon::UNDO, "Ctrl+Z", false, edit.can_undo);
        edit.redo = ImGui::MenuItemEx("Redo", icon::REDO, "Ctrl+Y", false, edit.can_redo);
        ImGui::Separator();
        edit.save = ImGui::MenuItemEx("Save", icon::SAVE, "Ctrl+S", false, edit.can_save);
        ImGui::EndMenu();
    }
    if (ImGui::BeginMenu("Window")) {
        if (ImGui::MenuItemEx(name::CONSOLE, icon::CONSOLE, "Ctrl+Shift+C", *console)) {
            *console = !*console;
        }
        ImGui::EndMenu();
    }
    const bool about = ImGui::MenuItemEx(update_ready ? ABOUT_READY_ITEM.data() : name::ABOUT, icon::ABOUT);
    ImGui::EndMenuBar();
    return about;
}

// Where the update stands, as one line.
std::string
status_line(const update::Status& status) {
    const std::string commit = status.commit.empty() ? "" : std::format(" ({})", status.commit);
    switch (status.state) {
        case update::State::Off: return "Updates are off";
        case update::State::Idle: return "Not checked yet";
        case update::State::Checking: return "Checking for updates...";
        case update::State::UpToDate: return std::format("Up to date: the channel offers {}{}", status.version, commit);
        case update::State::Downloading: return std::format("Downloading {}{}...", status.version, commit);
        case update::State::Ready: return std::format("Ready: {}{}", status.version, commit);
        case update::State::Failed: return std::format("Failed: {}", status.why);
    }
    return "";
}

// The update's line, Check now, and Restart to update once a build is ready.
void
draw_update(About& about) {
    const update::State state = about.status.state;
    ImGui::PushTextWrapPos(ImGui::GetFontSize() * ABOUT_WRAP_LINES);
    ImGui::TextUnformatted(status_line(about.status).c_str());
    ImGui::PopTextWrapPos();
    ImGui::BeginDisabled(state == update::State::Off || state == update::State::Checking
                         || state == update::State::Downloading);
    about.check_now = ImGui::Button("Check now");
    ImGui::EndDisabled();
    if (state == update::State::Ready) {
        ImGui::SameLine();
        about.restart = ImGui::Button("Restart to update");
    }
}

} // namespace

bool
draw_menu(About& about, FileMenu& file, EditMenu& edit, bool* console) {
    if (!ImGui::GetIO().WantTextInput && ImGui::Shortcut(CONSOLE_KEYS, ImGuiInputFlags_RouteGlobal)) {
        *console = !*console;
    }
    // Opened outside the menu bar, whose ID scope the modal is not in.
    about.check_now = false;
    about.restart = false;
    if (draw_menu_bar(file, edit, console, about.status.state == update::State::Ready)) {
        ImGui::OpenPopup(title::ABOUT.data());
    }
    bool changed = false;
    if (ImGui::BeginPopupModal(title::ABOUT.data(), nullptr, ImGuiWindowFlags_AlwaysAutoResize)) {
        {
            // Both lines carry a commit's hash.
            const FontScope mono(FontRole::Mono);
            ImGui::TextUnformatted(about.version.c_str());
            if (!about.updated.empty()) {
                ImGui::TextUnformatted(about.updated.c_str());
            }
        }
        ImGui::SeparatorText("Updates");
        if (about.can_update) {
            int follow = static_cast<int>(about.follow);
            changed |= ImGui::RadioButton("Off", &follow, static_cast<int>(update::Follow::Off));
            ImGui::SameLine();
            changed |= ImGui::RadioButton("Official releases", &follow, static_cast<int>(update::Follow::Releases));
            ImGui::SameLine();
            changed |= ImGui::RadioButton("Main builds", &follow, static_cast<int>(update::Follow::Main));
            about.follow = static_cast<update::Follow>(follow);
            ImGui::TextDisabled("Checked at each start");
            draw_update(about);
        } else {
            ImGui::TextDisabled("A local build does not update");
        }
        if (ImGui::Button("Close")) {
            ImGui::CloseCurrentPopup();
        }
        ImGui::EndPopup();
    }
    return changed;
}

void
draw_start(const Library& library, const std::string& refusal, Start& start) {
    start.browse = ImGui::Button(labeled(icon::OPEN, "Open...").data());
    ImGui::SameLine();
    start.browse_project = ImGui::Button(labeled(icon::PROJECT, "Open Project...").data());
    if (!refusal.empty()) {
        ImGui::TextWrapped("%s", refusal.c_str());
    }
    using Labelled = std::pair<std::string, std::filesystem::path>;
    scene_list(
        "Samples", library.samples,
        [](const std::filesystem::path& scene) { return Labelled{utf8(scene.stem()), scene}; }, start);
    scene_list(
        "Recent", library.recent, [](const std::filesystem::path& scene) { return Labelled{utf8(scene), scene}; },
        start);
    scene_list(
        "Recent projects", library.projects,
        [](const RecentProject& project) { return Labelled{project.name, project.file}; }, start);
}

void
draw_timeline(const Frames& frames, Timeline& timeline) {
    const int shown = frames.index() - 1;
    const int last = std::max(frames.count() - 1, Frames::FIRST_SEEKABLE);
    // One ID, ###play, whichever it shows.
    static constexpr auto PLAY = joined(icon::PLAY, "###play");
    static constexpr auto PAUSE = joined(icon::PAUSE, "###play");
    static constexpr auto BACK = joined(icon::STEP_BACK, "##back");
    static constexpr auto FORWARD = joined(icon::STEP_FORWARD, "##forward");
    if (ImGui::Button(timeline.playing ? PAUSE.data() : PLAY.data())) {
        timeline.playing = !timeline.playing;
    }
    ImGui::SetItemTooltip(timeline.playing ? "Pause" : "Play");
    ImGui::SameLine();
    ImGui::BeginDisabled(shown <= Frames::FIRST_SEEKABLE);
    if (ImGui::Button(BACK.data())) {
        timeline.seek_to = shown - 1;
    }
    ImGui::SetItemTooltip("Previous frame");
    ImGui::EndDisabled();
    ImGui::SameLine();
    ImGui::BeginDisabled(shown >= last);
    if (ImGui::Button(FORWARD.data())) {
        timeline.seek_to = shown + 1;
    }
    ImGui::SetItemTooltip("Next frame");
    ImGui::EndDisabled();
    ImGui::SameLine();
    int picked = shown;
    ImGui::SetNextItemWidth(-FLT_MIN);
    if (ImGui::SliderInt("##frame", &picked, Frames::FIRST_SEEKABLE, last, "frame %d")) {
        timeline.seek_to = picked;
    }
}

bool
draw_view_picker(const std::vector<DebugView>& views, int* view) {
    const auto current = std::ranges::find(views, *view, &DebugView::id);
    bool changed = false;
    if (ImGui::BeginCombo("view", current == views.end() ? "" : current->name.c_str())) {
        for (const DebugView& row : views) {
            const bool selected = row.id == *view;
            if (ImGui::Selectable(row.name.c_str(), selected) && !selected) {
                *view = row.id;
                changed = true;
            }
        }
        ImGui::EndCombo();
    }
    return changed;
}

FrameRect
draw_frame(const FrameTexture& texture) {
    const ImVec2 room = ImGui::GetContentRegionAvail();
    const int zoom =
        std::max(1, std::min(static_cast<int>(room.x) / texture.width(), static_cast<int>(room.y) / texture.height()));
    const ImVec2 size(static_cast<float>(texture.width() * zoom), static_cast<float>(texture.height() * zoom));
    const ImVec2 at = ImGui::GetCursorPos();
    ImGui::SetCursorPos(
        ImVec2(at.x + std::max(0.0F, (room.x - size.x) / 2), at.y + std::max(0.0F, (room.y - size.y) / 2)));
    // Whole zoom, nearest sampling: each engine pixel stays a sharp square.
    ImDrawList* list = ImGui::GetWindowDrawList();
    list->AddCallback(ImGui::GetPlatformIO().DrawCallback_SetSamplerNearest, nullptr);
    ImGui::Image(texture.ref(), size);
    list->AddCallback(ImGui::GetPlatformIO().DrawCallback_SetSamplerLinear, nullptr);
    return {.min = ImGui::GetItemRectMin(), .max = ImGui::GetItemRectMax()};
}

float
field_column(std::span<const char* const> labels) {
    const FontScope text(FontRole::Text);
    float widest = 0.0F;
    for (const char* label : labels) {
        widest = std::max(widest, ImGui::CalcTextSize(label).x);
    }
    return widest + ImGui::GetStyle().ItemSpacing.x;
}

bool
field_row(const char* label, float column, std::span<float> values, float speed, const char* format) {
    const ImGuiStyle& style = ImGui::GetStyle();
    ImGui::PushStyleVar(ImGuiStyleVar_FramePadding,
                        ImVec2(style.FramePadding.x * FIELD_PADDING, style.FramePadding.y * FIELD_PADDING));
    float width = 0.0F;
    {
        const FontScope text(FontRole::Text);
        ImGui::AlignTextToFramePadding();
        ImGui::TextUnformatted(label);
        width = ImGui::CalcTextSize(label).x;
    }
    ImGui::SameLine(0.0F, column - width);
    const FontScope mono(FontRole::Mono);
    bool changed = false;
    ImGui::BeginGroup();
    ImGui::PushID(label);
    ImGui::PushMultiItemsWidths(static_cast<int>(values.size()), ImGui::GetContentRegionAvail().x);
    for (size_t i = 0; i < values.size(); i++) {
        ImGui::PushID(static_cast<int>(i));
        if (i > 0) {
            ImGui::SameLine(0.0F, style.ItemInnerSpacing.x);
        }
        changed |= drag_left(&values[i], speed, format);
        ImGui::PopID();
        ImGui::PopItemWidth();
    }
    ImGui::PopID();
    ImGui::EndGroup();
    ImGui::PopStyleVar();
    return changed;
}

bool
field_row(const char* label, float column, std::string_view value) {
    const ImGuiStyle& style = ImGui::GetStyle();
    const ImVec2 pad(style.FramePadding.x * FIELD_PADDING, style.FramePadding.y * FIELD_PADDING);
    ImGui::PushStyleVar(ImGuiStyleVar_FramePadding, pad);
    float width = 0.0F;
    {
        const FontScope text(FontRole::Text);
        ImGui::AlignTextToFramePadding();
        ImGui::TextUnformatted(label);
        width = ImGui::CalcTextSize(label).x;
    }
    ImGui::SameLine(0.0F, column - width);
    const FontScope mono(FontRole::Mono);
    const float room = std::max(1.0F, ImGui::GetContentRegionAvail().x);
    const float wrap = std::max(1.0F, room - (2 * pad.x));
    const char* end = value.data() + value.size();
    const ImVec2 text = ImGui::CalcTextSize(value.data(), end, false, wrap);
    const bool clicked = ImGui::InvisibleButton(label, ImVec2(room, text.y + (2 * pad.y)));
    const ImVec2 min = ImGui::GetItemRectMin();
    ImDrawList* list = ImGui::GetWindowDrawList();
    list->AddRectFilled(min, ImGui::GetItemRectMax(),
                        ImGui::GetColorU32(ImGui::IsItemHovered() ? ImGuiCol_FrameBgHovered : ImGuiCol_FrameBg),
                        style.FrameRounding);
    list->AddText(ImGui::GetFont(), ImGui::GetFontSize(), ImVec2(min.x + pad.x, min.y + pad.y),
                  ImGui::GetColorU32(ImGuiCol_TextDisabled), value.data(), end, wrap);
    ImGui::PopStyleVar();
    return clicked;
}

void
filter_box(ImGuiTextFilter& filter) {
    constexpr const char FILTER[] = "Filter";
    ImGui::SetNextItemWidth(-(ImGui::CalcTextSize(FILTER).x + ImGui::GetStyle().ItemInnerSpacing.x));
    filter.Draw(FILTER);
}

void
hint(const char* text) {
    ImGui::PushStyleColor(ImGuiCol_Text, ImGui::GetStyleColorVec4(ImGuiCol_TextDisabled));
    ImGui::TextWrapped("%s", text);
    ImGui::PopStyleColor();
}

} // namespace loupe::window
