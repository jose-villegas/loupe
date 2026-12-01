// The window's panels. They only record what the viewer asked for; the tick
// (run_window.cpp) applies it to Frames.
#pragma once

#include <filesystem>
#include <optional>
#include <span>
#include <string>
#include <string_view>
#include <vector>

#include "engine/frames.hpp"
#include "imgui.h"
#include "library.hpp"
#include "update/update.hpp"
#include "window/frame_texture.hpp"

namespace loupe::window {

// Errors, in the colour editors give them: the Console's error lines, an import's refusal.
inline constexpr ImVec4 ERROR_COLOUR(1.0F, 0.42F, 0.4F, 1.0F);

struct Timeline {
    bool playing = false;
    // A frame to seek to, from the scrubber or the step buttons.
    std::optional<int> seek_to;
};

struct Start {
    // A sample, recent scene or recent project to open.
    std::optional<std::filesystem::path> picked;
    // Open... or Open Project... was pressed: show the open-file dialog for one.
    bool browse = false, browse_project = false;
};

// What About shows and sets: the build's version_line(), "Updated to ..."
// after a swap, what the copy follows, which a local build cannot change, and
// where the update stands; then what was pressed this tick.
struct About {
    std::string version;
    std::string updated;
    bool can_update = false;
    update::Follow follow = update::Follow::Off;
    update::Status status;
    bool check_now = false, restart = false;
};

// The menu bar's Edit menu, shown when a scene file is open: what it may do
// (`can_*`), and what was picked this tick.
struct EditMenu {
    bool shown = false, can_undo = false, can_redo = false, can_save = false;
    bool undo = false, redo = false, save = false;
};

// The menu bar's File menu: what was picked this tick. Save Project As... and
// Close Project need an open project (`project`).
struct FileMenu {
    bool project = false;
    bool open = false, open_project = false, save_project_as = false, close_project = false;
};

// The menu bar: File, Edit, Window, whose Console item (Ctrl+Shift+C) shows or hides
// the Console as `console` says, then About, which says when an update is
// ready. True when the viewer picked another `about.follow`.
bool draw_menu(About& about, FileMenu& file, EditMenu& edit, bool* console);

// The window without a project: Open..., Open Project..., the samples, the
// recent scenes and the recent projects; `refusal` says why the last file
// picked did not open.
void draw_start(const Library& library, const std::string& refusal, Start& start);
// Play or pause, a step back and forward, and a scrubber over the run's frames.
void draw_timeline(const Frames& frames, Timeline& timeline);
// The debug-view picker; true when `view` changed.
bool draw_view_picker(const std::vector<DebugView>& views, int* view);
// `text` in the disabled colour, wrapped to the panel.
void hint(const char* text);
// A filter box across the panel, labelled Filter: ImGuiTextFilter's syntax,
// "a,b" keeping lines holding either and "-a" dropping those holding a.
void filter_box(ImGuiTextFilter& filter);

// Field rows, as an inspector lays them out: a label, then its values. The
// labels share one column, so every row's values start at the same x.
// The column's width for these rows: the widest of `labels`, and a gap.
float field_column(std::span<const char* const> labels);
// One row: `label` in the Text face, then `values` in Mono, dragged or typed,
// each left-aligned in a frame tighter than a button's, the frames
// sharing the rest of the panel's width. Laid out and named as
// DragFloatN(label) lays out and names its values. True when a value changed.
bool field_row(const char* label, float column, std::span<float> values, float speed, const char* format);
// A read-only row: `label` as above, then `value` greyed in Mono on one line,
// cut with an ellipsis where it does not fit, in a frame across the rest of
// the panel's width: an item named `label`. True when it was clicked.
bool field_row(const char* label, float column, std::string_view value);

// Where draw_frame put the frame, in screen pixels.
struct FrameRect {
    ImVec2 min, max;
};

// The frame at the largest whole zoom that fits, sampled nearest.
FrameRect draw_frame(const FrameTexture& texture);

} // namespace loupe::window
