#include "window/panels.hpp"

#include <algorithm>
#include <array>
#include <cfloat>
#include <chrono>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <format>
#include <string>
#include <string_view>
#include <utility>

#include "failure.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "paths.hpp"
#include "window/flow.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"
#include "window/theme.hpp"
#include "window/wait_notice.hpp"

namespace loupe::window {

namespace {

// The scrubber's least width beside the step buttons; narrower, it takes a line of its own.
constexpr float SCRUBBER_MIN_FONTS = 8.0F;
// The least a frame shrinks to, however little room it has.
constexpr float SMALLEST_ZOOM = 0.01F;
// The view picker's label.
constexpr const char VIEW[] = "###view";
constexpr std::array<std::string_view, 5> SCENE_VIEWS = {"shaded", "wireframe", "boxes", "probes", "curve-lod"};
constexpr std::array<std::string_view, 7> DRAWING_VIEWS = {"overdraw", "cull",  "copies", "triangles",
                                                           "meshlets", "depth", "tiles"};

// A stream's frame and drop counts.
std::string
counts_line(const Frames::StreamState& stream) {
    return std::format("{} frames, {} dropped", stream.frames, stream.dropped);
}

// Beside the counts, so stepping onto a generated frame moves no control.
void
generated_note() {
    static constexpr auto NOTE = labeled(icon::GENERATED, "Generated from the last drawn frame");
    flow(text_width(NOTE.data()));
    ImGui::TextDisabled("%s", NOTE.data());
    // Text has no ID; a recipe needs one.
    ImGui::ItemAdd({ImGui::GetItemRectMin(), ImGui::GetItemRectMax()}, ImGui::GetID("generated"));
}

// The menu bar's About item while an update waits; ###About keeps its ID the plain item's.
constexpr auto ABOUT_READY_ITEM = joined(ABOUT.name, " (update ready)###", ABOUT.name);
// How wide About's lines may run, in lines' heights, before a failure's reason wraps.
constexpr float ABOUT_WRAP_LINES = 32.0F;
// The same of a failure's tooltip, which holds whole paths.
constexpr float TOOLTIP_WRAP_LINES = 40.0F;
// Edit's Undo, and Redo by either of its two chords.
constexpr ImGuiKeyChord UNDO_KEYS = ImGuiMod_Ctrl | ImGuiKey_Z;
constexpr ImGuiKeyChord REDO_KEYS = ImGuiMod_Ctrl | ImGuiKey_Y;
constexpr ImGuiKeyChord REDO_SHIFT_KEYS = ImGuiMod_Ctrl | ImGuiMod_Shift | ImGuiKey_Z;

// The field rows' frames: this share of the style's padding, so they sit
// tighter than buttons and a short panel still fits each value.
constexpr float FIELD_PADDING = 0.5F;
// Room for one value as a field row's format writes it: DragScalar's own buffer.
constexpr size_t FIELD_TEXT_SIZE = 64;

// A field row's label in the Text face, its values to start `column` along, or under it at 0.
void
field_label(const char* label, float column) {
    const FontScope text(FontRole::Text);
    ImGui::AlignTextToFramePadding();
    ImGui::TextUnformatted(label);
    if (column > 0) {
        ImGui::SameLine(0.0F, column - ImGui::CalcTextSize(label).x);
    }
}

// A DragFloat with its value left-aligned: ImGui centres a drag's text, so
// this draws it unseen and writes the value again from the frame's left. A
// value being typed is ImGui's own text field, left-aligned already.
bool
drag_left(float* value, float speed, const char* format) {
    // Keep room for two digits even in the narrowest placement fields.
    const auto& style = ImGui::GetStyle();
    const float room = (ImGui::CalcItemWidth() - ImGui::CalcTextSize("00").x) * 0.5F;
    const float inset = std::clamp(room, style.ItemInnerSpacing.x * FIELD_PADDING, style.FramePadding.x);
    ImGui::PushStyleVar(ImGuiStyleVar_FramePadding, {inset, style.FramePadding.y});
    ImGui::PushStyleVar(ImGuiStyleVar_FrameRounding, inset);
    const bool typing = ImGui::TempInputIsActive(ImGui::GetID(""));
    if (!typing) {
        ImGui::PushStyleColor(ImGuiCol_Text, HIDDEN);
    }
    const bool changed = ImGui::DragFloat("", value, speed, 0.0F, 0.0F, format);
    if (!typing) {
        // Typing may start inside the drag, its text field hidden too: this frame, this text stands in for it.
        ImGui::PopStyleColor();
        std::array<char, FIELD_TEXT_SIZE> text = {};
        ImGui::DataTypeFormatString(text.data(), static_cast<int>(text.size()), ImGuiDataType_Float, value, format);
        const ImVec2 min = ImGui::GetItemRectMin();
        const ImVec2 max = ImGui::GetItemRectMax();
        // A long value takes the margins too: with its last digit cut, -300 would read as -30.
        const float spare = max.x - min.x - ImGui::CalcTextSize(text.data()).x;
        const float left = std::clamp(spare * 0.5F, 1.0F, inset);
        ImGui::RenderTextClipped(ImVec2(min.x + left, min.y), max, text.data(), nullptr, nullptr, ImVec2(0.0F, 0.5F));
    }
    ImGui::PopStyleVar(2);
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
        // manual: data, the recent projects and files
        if (ImGui::Selectable(text.c_str())) {
            start.picked = file;
        }
        ImGui::SetItemTooltip("%s", utf8(file).c_str());
        ImGui::PopID();
    }
    ImGui::PopID();
}

// After a board's port, who has it: a person records inside their own
// reservation; a command's hold keeps Record off, and says whose it is.
std::string
holder_text(const Board& board) {
    switch (board.holder) {
        case Holder::Nobody: return "";
        case Holder::Person: return board.note.empty() ? "  (reserved)" : std::format("  (reserved: {})", board.note);
        case Holder::Command: break;
    }
    return board.busy.empty() ? "  (held)" : std::format("  ({})", board.busy);
}

double
seconds_since(std::chrono::steady_clock::time_point since) {
    return std::chrono::duration<double>(std::chrono::steady_clock::now() - since).count();
}

// The Window menu: PANELS under their headings, each ticked while shown. One
// closed with nothing to show is grey and says what it needs.
void
draw_window_menu(WindowMenu& windows) {
    if (!ImGui::BeginMenu("Window")) {
        return;
    }
    DockPanels& panels = windows.panels;
    std::string_view heading;
    for (const PanelRow& row : PANELS) {
        if (heading != row.heading) {
            heading = row.heading;
            ImGui::SeparatorText(row.heading);
        }
        const bool shown = panels.shown(row.panel);
        const bool enabled = shown || panels.has(row.panel);
        const char* keys = row.keys == 0 ? nullptr : ImGui::GetKeyChordName(row.keys);
        if (ImGui::MenuItemEx(row.window.name, row.window.icon, keys, shown, enabled)) {
            panels.bring(row.panel);
        }
        if (!enabled) {
            ImGui::SetItemTooltip("%s", row.needs);
        }
    }
    ImGui::Separator();
    windows.reset = ImGui::MenuItem("Reset layout", nullptr, false, panels.laid_out());
    if (!panels.laid_out()) {
        ImGui::SetItemTooltip("Open a project or a scene");
    }
    ImGui::EndMenu();
}

// The menu bar's menus; whether About was clicked.
bool
draw_menu_bar(FileMenu& file, EditMenu& edit, WindowMenu& windows, bool update_ready) {
    if (!ImGui::BeginMenuBar()) {
        return false;
    }
    if (ImGui::BeginMenu("File")) {
        file.new_project = ImGui::MenuItemEx("New Project...", NEW_PROJECT.icon);
        ImGui::Separator();
        file.open = ImGui::MenuItemEx("Open...", icon::OPEN);
        file.open_project = ImGui::MenuItemEx("Open Project...", PROJECT.icon);
        ImGui::Separator();
        file.save_project_as = ImGui::MenuItem("Save Project As...", nullptr, false, file.project);
        file.close_project = ImGui::MenuItem("Close Project", nullptr, false, file.can_close);
        ImGui::EndMenu();
    }
    if (edit.shown && ImGui::BeginMenu("Edit")) {
        edit.undo = ImGui::MenuItemEx("Undo", icon::UNDO, "Ctrl+Z", false, edit.can_undo);
        edit.redo = ImGui::MenuItemEx("Redo", icon::REDO, "Ctrl+Y", false, edit.can_redo);
        ImGui::Separator();
        edit.save = ImGui::MenuItemEx("Save", icon::SAVE, "Ctrl+S", false, edit.can_save);
        ImGui::EndMenu();
    }
    draw_window_menu(windows);
    const bool about = ImGui::MenuItemEx(update_ready ? ABOUT_READY_ITEM.data() : ABOUT.name, ABOUT.icon);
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
        case update::State::Cancelled: return "Cancelled";
        case update::State::Checking: return "Checking for updates";
        case update::State::UpToDate: return std::format("Up to date: the channel offers {}{}", status.version, commit);
        case update::State::Downloading: return std::format("Downloading {}{}", status.version, commit);
        case update::State::Ready: return std::format("Ready: {}{}", status.version, commit);
        case update::State::Failed: return std::format("Failed: {}", status.why);
    }
    return "";
}

// The update's line, with Cancel while a check runs, Check now, and Restart to update once a build is ready.
void
draw_update(About& about) {
    const update::State state = about.status.state;
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + ImGui::GetFontSize() * ABOUT_WRAP_LINES);
    const bool busy = state == update::State::Checking || state == update::State::Downloading;
    if (busy) {
        about.cancel = draw_wait_notice(
            wait_notice(status_line(about.status), about.status.elapsed_s, about.status.fraction), true);
    } else if (state == update::State::Failed) {
        draw_failure(status_line(about.status));
    } else {
        ImGui::TextUnformatted(status_line(about.status).c_str());
    }
    ImGui::PopTextWrapPos();
    ImGui::BeginDisabled(state == update::State::Off || busy);
    about.check_now = ImGui::Button("Check now");
    ImGui::EndDisabled();
    if (state == update::State::Ready) {
        ImGui::SameLine();
        about.restart = ImGui::Button("Restart to update");
    }
}

} // namespace

void
draw_failure(const std::string& why, bool highlight) {
    ImGui::PushStyleColor(ImGuiCol_Text, highlight ? ERROR_COLOUR : ImGui::GetStyleColorVec4(ImGuiCol_Text));
    ImGui::TextWrapped("%s", headline(why).c_str());
    ImGui::PopStyleColor();
    if (const std::string more = detail(why); !more.empty() && ImGui::BeginItemTooltip()) {
        ImGui::PushTextWrapPos(ImGui::GetFontSize() * TOOLTIP_WRAP_LINES);
        ImGui::TextUnformatted(more.c_str());
        ImGui::PopTextWrapPos();
        ImGui::EndTooltip();
    }
}

void
failure_tooltip(const std::string& why) {
    if (ImGui::BeginItemTooltip()) {
        ImGui::PushTextWrapPos(ImGui::GetFontSize() * TOOLTIP_WRAP_LINES);
        draw_failure(why);
        ImGui::TextUnformatted(detail(why).c_str());
        ImGui::PopTextWrapPos();
        ImGui::EndTooltip();
    }
}

void
draw_refusal(const Refusal& refusal) {
    if (refusal.waits) {
        hint(refusal.why.c_str());
    } else {
        draw_failure(refusal.why);
    }
}

BoardRows
board_rows(const BoardList& list) {
    BoardRows rows;
    for (const Board& board : list.boards) {
        (plugged_here(board) ? rows.here : rows.elsewhere).push_back(&board);
    }
    return rows;
}

namespace {

// Undo and Redo's chords this tick.
struct EditKeys {
    bool undo = false, redo = false;
};

// The menus' chords this tick, none while a text field has the keys, whose
// Ctrl+Z is its own: a panel's shows or hides it at once; Undo and Redo,
// with the Edit menu shown and no dialog or menu open over it, are returned.
EditKeys
read_shortcuts(const EditMenu& edit, DockPanels& panels) {
    if (ImGui::GetIO().WantTextInput) {
        return {};
    }
    for (const PanelRow& row : PANELS) {
        if (row.keys != 0 && ImGui::Shortcut(row.keys, ImGuiInputFlags_RouteGlobal)) {
            panels.toggle(row.panel);
        }
    }
    if (!edit.shown || ImGui::IsPopupOpen(nullptr, ImGuiPopupFlags_AnyPopup)) {
        return {};
    }
    return {.undo = ImGui::Shortcut(UNDO_KEYS, ImGuiInputFlags_RouteGlobal),
            .redo = ImGui::Shortcut(REDO_KEYS, ImGuiInputFlags_RouteGlobal)
                    || ImGui::Shortcut(REDO_SHIFT_KEYS, ImGuiInputFlags_RouteGlobal)};
}

} // namespace

bool
draw_menu(About& about, FileMenu& file, EditMenu& edit, WindowMenu& windows, ImTextureData* app_icon) {
    const EditKeys keys = read_shortcuts(edit, windows.panels);
    // Opened outside the menu bar, whose ID scope the modal is not in.
    about.check_now = false;
    about.cancel = false;
    about.restart = false;
    if (draw_menu_bar(file, edit, windows, about.status.state == update::State::Ready)) {
        ImGui::OpenPopup(ABOUT.title.data());
    }
    edit.undo |= keys.undo && edit.can_undo;
    edit.redo |= keys.redo && edit.can_redo;
    bool changed = false;
    if (begin_modal(ABOUT.title.data(), DialogType::None, app_icon) == Modal::Open) {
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
            changed |= radio_button("Off", &follow, static_cast<int>(update::Follow::Off));
            ImGui::SameLine();
            changed |= radio_button("Official releases", &follow, static_cast<int>(update::Follow::Releases));
            ImGui::SameLine();
            changed |= radio_button("Main builds", &follow, static_cast<int>(update::Follow::Main));
            about.follow = static_cast<update::Follow>(follow);
            ImGui::TextDisabled("Checked at each start");
            draw_update(about);
        } else {
            ImGui::TextDisabled("A local build does not update");
        }
        modal_actions({"Close"});
        if (accent_button("Close")) {
            ImGui::CloseCurrentPopup();
        }
        ImGui::EndPopup();
    }
    return changed;
}

void
draw_start(const Library& library, const Refusal& refusal, bool packages, Start& start) {
    ImGui::PushID(START_PANEL);
    start.new_project = ImGui::Button(titled(icon::NEW, "New Project...").data());
    ImGui::SameLine();
    start.browse_project = ImGui::Button(labeled(PROJECT.icon, "Open Project...").data());
    ImGui::SameLine();
    start.demos = ImGui::Button(titled(icon::DEMOS, "Open demo project").data());
    if (!refusal.why.empty()) {
        draw_refusal(refusal);
        start.packages = packages && ImGui::Button(titled(PACKAGES.icon, "Open Packages").data());
    }
    using Labelled = std::pair<std::string, std::filesystem::path>;
    scene_list(
        "Recent projects", library.projects,
        [](const RecentProject& project) { return Labelled{project.name, project.file}; }, start);
    ImGui::SeparatorText("Single files");
    start.browse = ImGui::Button(labeled(icon::OPEN, "Open...").data());
    scene_list(
        "Recent files", library.recent, [](const std::filesystem::path& scene) { return Labelled{utf8(scene), scene}; },
        start);
    ImGui::PopID();
}

namespace {

// A board plugged in here: View, disabled saying why when it is held, and where it is.
void
board_row(const Board& board, bool disabled, Attach& attach) {
    ImGui::PushID(board.id.c_str());
    ImGui::BeginDisabled(disabled);
    static constexpr auto VIEW_BOARD = titled(icon::VIEW_LIVE, "View");
    if (ImGui::Button(VIEW_BOARD.data())) {
        attach.view = board.id;
    }
    ImGui::EndDisabled();
    if (!board.busy.empty() && ImGui::IsItemHovered(ImGuiHoveredFlags_AllowWhenDisabled)) {
        ImGui::SetTooltip("%s", board.busy.c_str());
    }
    const std::string where = std::format("{}  {}{}", board.id, board.port, holder_text(board));
    flow(text_width(where.c_str()));
    ImGui::TextWrapped("%s", where.c_str());
    ImGui::PopID();
}

} // namespace

void
draw_attach(Attach& attach) {
    ImGui::SeparatorText("Boards");
    const bool listing = attach.listing.valid();
    ImGui::BeginDisabled(listing);
    static constexpr auto LIST = titled(icon::LIST_BOARDS, "List boards");
    static constexpr auto LIST_AGAIN = titled(icon::LIST_BOARDS, "List again");
    attach.refresh = ImGui::Button(attach.listed ? LIST_AGAIN.data() : LIST.data());
    ImGui::EndDisabled();
    if (listing) {
        draw_wait_notice(wait_notice(attach.listed ? "Refreshing boards" : "Asking the board pool",
                                     seconds_since(attach.listing_since)));
    }
    if (!attach.list.why.empty()) {
        draw_failure(attach.list.why);
    } else if (attach.listed && attach.list.boards.empty()) {
        ImGui::TextDisabled("none");
    }
    const bool reserving = attach.reserving.valid();
    const BoardRows rows = board_rows(attach.list);
    for (const Board* board : rows.here) {
        board_row(*board, !recordable(*board, !attach.lock_token.empty()) || reserving, attach);
    }
    if (!rows.elsewhere.empty() && ImGui::TreeNode("not here", "not here (%zu)", rows.elsewhere.size())) {
        // A tree row cannot wrap: the heading stays short, and this line says what it holds.
        hint("not plugged in here: boards the pool saw here before, or names in a lapsed lock");
        for (const Board* board : rows.elsewhere) {
            ImGui::TextWrapped("%s%s", board->id.c_str(), holder_text(*board).c_str());
        }
        ImGui::TreePop();
    }
    if (reserving) {
        draw_wait_notice(wait_notice("Preparing the live view", seconds_since(attach.reserving_since)));
    }
}

void
draw_board_controls(const Frames::StreamState& stream, const BoardLink::Status& status, StreamSaver::State saving,
                    BoardControls& controls, bool generated) {
    ImGui::PushID("board");
    ImGui::BeginDisabled(status.stopped || !status.running);
    static constexpr auto RECORD = titled(icon::RECORD, "Record");
    static constexpr auto STOP_RECORDING = titled(icon::STOP, "Stop recording");
    static constexpr auto FREEZE_BOARD = titled(icon::FREEZE, "Freeze board");
    static constexpr auto UNFREEZE_BOARD = titled(icon::PLAY, "Unfreeze board");
    static constexpr auto STEP_BOARD = titled(icon::STEP_FORWARD, "Step board");
    controls.record = ImGui::Button(saving == StreamSaver::State::Off ? RECORD.data() : STOP_RECORDING.data());
    flow(button_width(controls.paused ? UNFREEZE_BOARD.data() : FREEZE_BOARD.data()));
    if (ImGui::Button(controls.paused ? UNFREEZE_BOARD.data() : FREEZE_BOARD.data())) {
        controls.send = controls.paused ? RESUME : FREEZE;
    }
    flow(button_width(STEP_BOARD.data()));
    ImGui::BeginDisabled(!controls.paused);
    if (ImGui::Button(STEP_BOARD.data())) {
        controls.send = STEP;
    }
    ImGui::EndDisabled();
    ImGui::EndDisabled();
    ImGui::PopID();
    const std::string counts = counts_line(stream);
    flow(text_width(counts.c_str()));
    ImGui::TextWrapped("%s", counts.c_str());
    if (generated) {
        generated_note();
    }
    if (stream.refused) {
        ImGui::TextWrapped("Refused: %s", stream.why.c_str());
    }
    if (saving == StreamSaver::State::Waiting && status.running) {
        controls.waiting_since = controls.waiting_since.value_or(ImGui::GetTime());
        draw_wait_notice(wait_notice("Waiting for a keyframe to record", ImGui::GetTime() - *controls.waiting_since));
    } else {
        controls.waiting_since.reset();
    }
    if (!status.running) {
        ImGui::TextWrapped("The link ended (exit %d): %s", status.exit.value_or(-1), status.last_line.c_str());
    }
}

void
draw_timeline(const Frames& frames, Timeline& timeline) {
    const int shown = frames.index() - 1;
    const int first = frames.first_seekable();
    const int last = std::max(frames.count() - 1, first);
    // One ID, ###play, whichever it shows.
    static constexpr auto PLAY = joined(icon::PLAY, "###play");
    static constexpr auto PAUSE = joined(icon::PAUSE, "###play");
    static constexpr auto BACK = joined(icon::STEP_BACK, "###back");
    static constexpr auto FORWARD = joined(icon::STEP_FORWARD, "###forward");
    if (ImGui::Button(timeline.playing ? PAUSE.data() : PLAY.data())) {
        timeline.toggle(frames);
    }
    ImGui::SetItemTooltip(timeline.playing ? "Pause" : "Play");
    flow(button_width(BACK.data()));
    ImGui::BeginDisabled(shown <= first);
    if (ImGui::Button(BACK.data())) {
        timeline.seek(shown - 1);
    }
    ImGui::SetItemTooltip("Previous frame");
    ImGui::EndDisabled();
    flow(button_width(FORWARD.data()));
    ImGui::BeginDisabled(shown >= last);
    if (ImGui::Button(FORWARD.data())) {
        timeline.seek(shown + 1);
    }
    ImGui::SetItemTooltip("Next frame");
    ImGui::EndDisabled();
    flow(ImGui::GetFontSize() * SCRUBBER_MIN_FONTS);
    int picked = shown;
    ImGui::SetNextItemWidth(-FLT_MIN);
    if (ImGui::SliderInt("##frame", &picked, first, last, "frame %d")) {
        timeline.seek(picked);
    }
}

std::string
live_line(const std::string& board, const std::filesystem::path& saving, bool running) {
    if (!running) {
        return std::format("{}: the link ended", board);
    }
    return saving.empty() ? std::format("Live: {}", board)
                          : std::format("Live: {} · recording {}", board, utf8(saving.filename()));
}

void
draw_debugger(const Debugger& shown, BoardControls& controls, Timeline& timeline) {
    if (!shown.what.empty()) {
        ImGui::TextWrapped("%s", shown.what.c_str());
    }
    if (shown.stream && shown.link) {
        // Live: the newest frame shows, so there is no timeline to step.
        // A running board alternates drawn and generated frames: the note would blink.
        draw_board_controls(*shown.stream, *shown.link, shown.saving, controls,
                            controls.paused && shown.frames.generated());
        return;
    }
    if (shown.stream) {
        ImGui::TextWrapped("%s", counts_line(*shown.stream).c_str());
        if (!timeline.playing && shown.frames.generated()) {
            generated_note();
        }
    }
    ImGui::BeginDisabled(shown.observing);
    draw_timeline(shown.frames, timeline);
    ImGui::EndDisabled();
}

bool
scene_view(std::string_view name) {
    return std::ranges::find(SCENE_VIEWS, name) != SCENE_VIEWS.end();
}

void
order_views(std::vector<DebugView>& views) {
    // Unknown names fall after the known drawing views, in the order autana supplied them.
    std::ranges::stable_sort(views, {}, [](const DebugView& row) {
        const auto scene = std::ranges::find(SCENE_VIEWS, row.name);
        if (scene != SCENE_VIEWS.end()) {
            return scene - SCENE_VIEWS.begin();
        }
        return std::ssize(SCENE_VIEWS) + (std::ranges::find(DRAWING_VIEWS, row.name) - DRAWING_VIEWS.begin());
    });
}

bool
draw_view_picker(const std::vector<DebugView>& views, int* view) {
    const auto current = std::ranges::find(views, *view, &DebugView::id);
    bool changed = false;
    const char* preview = current == views.end() ? "" : current->name.c_str();
    ImGui::SetNextItemWidth(
        std::min(button_width(preview) + ImGui::GetFrameHeight(), ImGui::GetContentRegionAvail().x));
    if (!ImGui::BeginCombo(VIEW, preview, ImGuiComboFlags_HeightLargest)) {
        ImGui::SetItemTooltip("Debug view");
        return false;
    }
    std::optional<bool> group;
    for (const DebugView& row : views) {
        const bool scene = scene_view(row.name);
        if (scene != group) {
            ImGui::SeparatorText(scene ? "Scene" : "Drawing");
            group = scene;
        }
        const bool selected = row.id == *view;
        // manual: data, the frame's debug views
        if (ImGui::Selectable(row.name.c_str(), selected) && !selected) {
            *view = row.id;
            changed = true;
        }
    }
    ImGui::EndCombo();
    return changed;
}

WaitLine
waiting_for_frames(const BoardLink::Status& status, const Frames::StreamState& stream, const WaitFor& wait) {
    const double seconds = std::chrono::duration<double>(status.elapsed).count();
    const std::string log = utf8(status.log);
    const std::string& board = wait.board;
    if (wait.drew) {
        return {.phase = Waiting::Shown, .text = ""};
    }
    if (stream.refused) {
        return {.phase = Waiting::Refused,
                .text = std::format("The stream was refused: {}\nLoupe draws a board's frames with the packs its "
                                    "pinned autana {} builds, so a pack the stream names that is missing or differs "
                                    "means the board runs another build. Flash the board from autana {} (autana flash "
                                    "dev in a checkout at that commit), or use a Loupe pinned to the board's autana. "
                                    "The stream names the board's build only by its image hash, not its autana "
                                    "commit.\nLog: {}",
                                    stream.why, wait.packs_autana, wait.packs_autana, log)};
    }
    if (stream.frames > 0) {
        return {.phase = Waiting::Shown, .text = ""};
    }
    if (!status.running) {
        return {.phase = Waiting::Ended,
                .text = std::format("autana record ended (exit {}) before any frame: {}\nLog: {}",
                                    status.exit.value_or(-1), status.last_line, log)};
    }
    if (status.received > 0) {
        return {.phase = Waiting::Reading,
                .text = std::format("Reading {}'s stream, {} bytes", board, status.received),
                .elapsed_s = seconds};
    }
    if (status.began) {
        return {
            .phase = Waiting::Linked, .text = std::format("{} is live, first frame next", board), .elapsed_s = seconds};
    }
    if (!status.latest.empty()) {
        return {.phase = Waiting::Autana, .text = "autana: " + status.latest, .elapsed_s = seconds};
    }
    return {.phase = Waiting::Starting, .text = "Starting the live view on " + board, .elapsed_s = seconds};
}

void
draw_waiting(const WaitLine& line) {
    // A step still under way has the bar; an end or a refusal is words alone.
    const bool going = line.phase != Waiting::Ended && line.phase != Waiting::Refused;
    const auto notice = going ? wait_notice(line.text, line.elapsed_s) : WaitNotice{};
    if (going && notice.text.empty()) {
        return;
    }
    const ImVec2 room = ImGui::GetContentRegionAvail();
    const ImVec2 at = ImGui::GetCursorPos();
    const float tall = going ? wait_size(notice).y : ImGui::CalcTextSize(line.text.c_str(), nullptr, false, room.x).y;
    ImGui::SetCursorPos(ImVec2(at.x, at.y + std::max(0.0F, (room.y - tall) / 2)));
    if (going) {
        draw_wait_notice(notice);
    } else {
        ImGui::TextWrapped("%s", line.text.c_str());
    }
}

float
fit_zoom(const FrameTexture& texture, ImVec2 room) {
    const float fits =
        std::min(room.x / static_cast<float>(texture.width()), room.y / static_cast<float>(texture.height()));
    return fits >= 1.0F ? std::floor(fits) : std::max(fits, SMALLEST_ZOOM);
}

FrameRect
draw_frame(const FrameTexture& texture) {
    const ImVec2 room = ImGui::GetContentRegionAvail();
    return draw_frame(texture, fit_zoom(texture, room), room);
}

FrameRect
draw_frame(const FrameTexture& texture, float zoom, ImVec2 room) {
    const ImVec2 size(static_cast<float>(texture.width()) * zoom, static_cast<float>(texture.height()) * zoom);
    const ImVec2 at = ImGui::GetCursorPos();
    ImGui::SetCursorPos(
        ImVec2(at.x + std::max(0.0F, (room.x - size.x) / 2), at.y + std::max(0.0F, (room.y - size.y) / 2)));
    // Whole zoom, nearest sampling: each engine pixel stays a sharp square. Smaller than itself it is smoothed.
    ImDrawList* list = ImGui::GetWindowDrawList();
    if (zoom >= 1.0F) {
        list->AddCallback(ImGui::GetPlatformIO().DrawCallback_SetSamplerNearest, nullptr);
    }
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
    field_label(label, column);
    const FontScope mono(FontRole::Mono);
    bool changed = false;
    ImGui::BeginGroup();
    ImGui::PushID(label);
    // Under its label a row is there for long numbers: the gaps give them room too.
    const float gap = style.ItemInnerSpacing.x * (column > 0 ? 1.0F : FIELD_PADDING);
    ImGui::PushStyleVarX(ImGuiStyleVar_ItemInnerSpacing, gap);
    ImGui::PushMultiItemsWidths(static_cast<int>(values.size()), ImGui::GetContentRegionAvail().x);
    for (size_t i = 0; i < values.size(); i++) {
        ImGui::PushID(static_cast<int>(i));
        if (i > 0) {
            ImGui::SameLine(0.0F, gap);
        }
        changed |= drag_left(&values[i], speed, format);
        ImGui::PopID();
        ImGui::PopItemWidth();
    }
    ImGui::PopID();
    ImGui::EndGroup();
    ImGui::PopStyleVar(2);
    return changed;
}

bool
field_row(const char* label, float column, std::string_view value) {
    const ImGuiStyle& style = ImGui::GetStyle();
    const ImVec2 pad(style.FramePadding.x * FIELD_PADDING, style.FramePadding.y * FIELD_PADDING);
    ImGui::PushStyleVar(ImGuiStyleVar_FramePadding, pad);
    field_label(label, column);
    const FontScope mono(FontRole::Mono);
    const bool clicked = ImGui::InvisibleButton(
        label, ImVec2(std::max(1.0F, ImGui::GetContentRegionAvail().x), ImGui::GetFrameHeight()));
    const ImVec2 min = ImGui::GetItemRectMin();
    const ImVec2 max = ImGui::GetItemRectMax();
    ImGui::GetWindowDrawList()->AddRectFilled(
        min, max, ImGui::GetColorU32(ImGui::IsItemHovered() ? ImGuiCol_FrameBgHovered : ImGuiCol_FrameBg),
        style.FrameRounding);
    ImGui::PushStyleColor(ImGuiCol_Text, ImGui::GetStyleColorVec4(ImGuiCol_TextDisabled));
    ImGui::RenderTextEllipsis(ImGui::GetWindowDrawList(), ImVec2(min.x + pad.x, min.y + pad.y),
                              ImVec2(max.x - pad.x, max.y), max.x - pad.x, value.data(), value.data() + value.size(),
                              nullptr);
    ImGui::PopStyleColor();
    ImGui::PopStyleVar();
    return clicked;
}

void
filter_box(ImGuiTextFilter& filter, const char* hint) {
    if (hint != nullptr) {
        ImGui::SetNextItemWidth(-1.0F);
        filter.DrawWithHint("###Filter", hint);
        return;
    }
    constexpr const char FILTER[] = "Filter";
    ImGui::SetNextItemWidth(-(ImGui::CalcTextSize(FILTER).x + ImGui::GetStyle().ItemInnerSpacing.x));
    filter.Draw(FILTER);
}

} // namespace loupe::window
