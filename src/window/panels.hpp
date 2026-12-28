// The window's panels. They only record what the viewer asked for; the tick
// (run_window.cpp) applies it to Frames.
#pragma once

#include <array>
#include <chrono>
#include <cstdint>
#include <filesystem>
#include <future>
#include <optional>
#include <span>
#include <string>
#include <string_view>
#include <vector>

#include "board/boards.hpp"
#include "engine/frames.hpp"
#include "imgui.h"
#include "library.hpp"
#include "record/stream_saver.hpp"
#include "update/update.hpp"
#include "window/board_link.hpp"
#include "window/frame_texture.hpp"
#include "window/observer.hpp"

namespace loupe::window {

// Errors, in the colour editors give them: the Console's error lines, an import's refusal.
inline constexpr ImVec4 ERROR_COLOUR(1.0F, 0.42F, 0.4F, 1.0F);

// Why something was not done (failure.hpp): its first line in that colour, the rest as its tooltip.
void draw_failure(const std::string& why);
// All of it as the tooltip of the item before, for one with no room for the line.
void failure_tooltip(const std::string& why);

// Why something did not open, or what it waits for; `files` when a scene's own
// files are why (build_pack(), tools.hpp), which a fresh demo project is free of.
struct Refusal {
    std::string why = {};
    bool files = false;
    bool waits = false;              // for an answer or for work under way: no failure
    std::filesystem::path file = {}; // what did not open, where the refusal is about one
};

// A refusal as draw_failure() draws it, or dimmed while it waits.
void draw_refusal(const Refusal& refusal);

struct Timeline {
    bool playing = false;
    // A frame to seek to, from the scrubber or the step buttons.
    std::optional<int> seek_to;
};

struct Start {
    // A recent project or file to open.
    std::optional<std::filesystem::path> picked;
    // Open... or Open Project... was pressed: show the open-file dialog for one.
    bool browse = false, browse_project = false;
    // New Project... or Open demo project was pressed: show its dialog.
    bool new_project = false, demos = false;
    // Open Packages, under a refusal for a checkout's pack formats.
    bool packages = false;
};

// The listing's boards as the panel shows them: those plugged in here, which
// View can attach to, then the rest the pool knows, under a collapsed heading.
struct BoardRows {
    std::vector<const Board*> here, elsewhere;
};

BoardRows board_rows(const BoardList& list);

// What View readies before autana record starts: the board, the token of a
// person's reservation to record inside (empty when no person holds it), and
// the folder of packs its stream is drawn with; `why` set when either failed.
struct Reserved {
    std::string board, token, why;
    std::filesystem::path packs;
};

// The start panel's boards: the pool's last listing, why it failed, and
// what was asked this tick: list them again, or view one live.
struct Attach {
    BoardList list;
    bool listed = false;
    bool refresh = false;
    std::future<BoardList> listing;                                       // valid while `autana devices` runs
    std::chrono::steady_clock::time_point listing_since, reserving_since; // when each began
    std::optional<std::string> view;
    std::future<Reserved> reserving; // valid while the reservation is taken and the packs are built
    std::string packs_autana;        // the autana commit the board's packs are built from
    // The token of the hold the window runs inside (loupe-storyboard
    // --lock-token): View records inside it; empty for a person's window.
    std::string lock_token;
};

// The console lines a live board's controls send (console_freeze).
constexpr const char FREEZE[] = "FREEZE";
constexpr const char RESUME[] = "RESUME";
constexpr const char STEP[] = "STEP";

// A live board's controls: what was asked this tick. `paused` says whether
// the last FREEZE or RESUME the board took was FREEZE, whoever sent it.
// `record` turns saving on or off.
struct BoardControls {
    bool paused = false;
    bool record = false;
    std::optional<double> waiting_since = {};
    std::optional<std::string> send; // FREEZE, RESUME or STEP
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
    bool check_now = false, cancel = false, restart = false;
};

// The menu bar's Edit menu, shown with a project open: what it may do
// (`can_*`), and what was picked this tick, from the menu or its keys.
struct EditMenu {
    bool shown = false, can_undo = false, can_redo = false, can_save = false;
    bool undo = false, redo = false, save = false;
};

// The menu bar's File menu: what was picked this tick. Save Project As... and
// Close Project need an open project (`project`).
struct FileMenu {
    bool project = false;
    bool new_project = false, open = false, open_project = false, save_project_as = false, close_project = false;
};

// The menu bar's Window menu: which windows are shown, which its items and
// their shortcuts toggle.
struct WindowMenu {
    bool console = false, packages = false;
};

// The menu bar: File, Edit, Window, whose Console (Ctrl+Shift+C) and Packages
// (Ctrl+Shift+P) items show or hide those windows, then About, which says when
// an update is ready. True when the viewer picked another `about.follow`.
bool draw_menu(About& about, FileMenu& file, EditMenu& edit, WindowMenu& windows);

// The window without a project: New Project..., Open Project..., Open demo project and the
// recent projects, then Open... and the recent files; `refusal` says why the
// last file picked did not open, with Open Packages under it when `packages`.
void draw_start(const Library& library, const Refusal& refusal, bool packages, Start& start);
// The boards to record from: List boards, then each with its port and Record when free.
void draw_attach(Attach& attach);
// Record or Stop recording, Freeze or Unfreeze, Step, and the stream's frame
// and dropped counts; a refused stream or an ended link says why.
void draw_board_controls(const Frames::StreamState& stream, const BoardLink::Status& status, StreamSaver::State saving,
                         BoardControls& controls);
// Play or pause, a step back and forward, and a scrubber over the run's frames.
void draw_timeline(const Frames& frames, Timeline& timeline);
// How wide draw_view_picker() draws, label included, when the line has room.
float view_picker_width(const std::vector<DebugView>& views);
// The debug-view picker; true when `view` changed.
bool draw_view_picker(const std::vector<DebugView>& views, int* view);
// A filter box across the panel, labelled Filter: ImGuiTextFilter's syntax,
// "a,b" keeping lines holding either and "-a" dropping those holding a.
void filter_box(ImGuiTextFilter& filter);

// What the frame debugger shows: the run, its views, and for a stream its
// counts and, while it is live, the board's link and the save.
struct Debugger {
    const Frames& frames;
    const std::vector<DebugView>& views;
    std::optional<Frames::StreamState> stream;
    std::optional<BoardLink::Status> link;
    StreamSaver::State saving = StreamSaver::State::Off;
    std::string what; // what the screen is (live_line()); empty for a scene
};

// What a live board's screen is, in one line: "Live: BOARD", and the file
// its frames are saved to while Record is on (`saving`, else empty); once
// the link has ended (`running` false), that it ended.
std::string live_line(const std::string& board, const std::filesystem::path& saving, bool running);

// The height the current window needs to show what it has drawn so far with
// no scrolling: its last row's bottom and the window's padding. Call it
// after the rows, before End().
float content_height();

// Scenes, the view picker and the observer; a live board's controls, or a
// saved stream's counts and its timeline. Each row wraps at the panel's
// edge. True when Scenes was pressed; a picked view goes into `*view`.
bool draw_debugger(const Debugger& shown, BoardControls& controls, Observer& observer, Timeline& timeline,
                   std::optional<int>* view);

// Where a live view stands until its first frame shows, from what autana has
// written so far: started, its own lines, the board streaming, stream bytes
// read; or why it ended or was refused before any frame.
enum class Waiting : uint8_t { Starting, Autana, Linked, Reading, Shown, Ended, Refused };
// Waiting's names, in its order, for a test to read.
constexpr std::array<const char*, 7> WAITING_NAMES = {"Starting", "Autana", "Linked", "Reading",
                                                      "Shown",    "Ended",  "Refused"};
static_assert(WAITING_NAMES.size() == static_cast<size_t>(Waiting::Refused) + 1, "a name for each Waiting");

struct WaitLine {
    Waiting phase = Waiting::Starting;
    std::string text; // empty once Shown
    double elapsed_s = 0;
};

// What the wait knows beside autana and the stream: the board, as
// "A308 (COM5)"; the autana commit whose packs this Loupe carries, named when
// a stream is refused; whether a frame has been drawn yet.
struct WaitFor {
    std::string board, packs_autana;
    bool drew = false;
};

// Shown once a frame was drawn. A refusal before that is said in the frame's
// place, as the stream may count a frame it then refuses to draw.
WaitLine waiting_for_frames(const BoardLink::Status& status, const Frames::StreamState& stream, const WaitFor& wait);
// `line` wrapped to the room left in the window, centred top to bottom.
void draw_waiting(const WaitLine& line);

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

// How many times its own size `texture` shows in `room`: a whole number, each
// engine pixel a sharp square, or under one where it does not fit.
float fit_zoom(const FrameTexture& texture, ImVec2 room);
// The frame at the largest whole zoom that fits, sampled nearest.
FrameRect draw_frame(const FrameTexture& texture);
// `texture` at `zoom`, in the middle of `room` from the cursor on.
FrameRect draw_frame(const FrameTexture& texture, float zoom, ImVec2 room);

} // namespace loupe::window
