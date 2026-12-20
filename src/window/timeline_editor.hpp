// The editor's track-form timelines: the Timeline panel (a ruler in seconds
// whose playhead holds the director where it is dragged, each track a row
// with its keys' diamonds or its clip blocks, ImZoomSlider for the view, and
// the time field, Play, Key here and Save), the Curves panel (the selected
// track's keys on ImCurveEdit with autana's tangent handles, over the same
// time view, and the selected key's fields) and an ImPlot speed match.
// Every change is a SetTracks on the editor's one EditStack; once it ends, the
// engine plays the TRCK entry autana's scene_edit.py trck builds from the
// tracks (Frames::set_tracks), so what plays is what a pack would hold.
#pragma once

#include <filesystem>
#include <map>
#include <optional>
#include <set>
#include <string>
#include <vector>

#include "editor/doc.hpp"
#include "editor/tracks.hpp"
#include "engine/frames.hpp"
#include "window/observed.hpp"

namespace loupe::window {

struct Editor;
struct Timeline;

// The seconds a panel shows across [x0, x1] on screen.
struct TimeAxis {
    float x0 = 0.0F, x1 = 1.0F, lo_s = 0.0F, hi_s = 1.0F;

    float
    x(float t_s) const {
        return x0 + ((t_s - lo_s) / (hi_s - lo_s) * (x1 - x0));
    }

    float
    t(float x_px) const {
        return lo_s + ((x_px - x0) / (x1 - x0) * (hi_s - lo_s));
    }
};

// A clip block as drawn: its part inside the view, and the clip it names.
struct DrawnBlock {
    float x0 = 0.0F, x1 = 0.0F;
    std::string clip;
};

// What Curves drew: the picked key and the playhead, on its axis.
struct CurvesDrawn {
    TimeAxis axis;
    std::optional<float> key_x, playhead_x;
};

// What this frame drew, for the observer to read back: the Timeline's
// playhead and the selected track's diamonds and clip blocks (those inside
// the view), on its axis, and Curves' marks.
struct TimelineDrawn {
    TimeAxis axis;
    std::optional<float> playhead_x;
    std::vector<float> key_x;
    std::vector<DrawnBlock> blocks;
    CurvesDrawn curves;

    // Before the Timeline draws, or when it is hidden: none of its marks.
    void
    forget_timeline() {
        playhead_x.reset();
        key_x.clear();
        blocks.clear();
    }
};

// The Timeline's state: the shown director and the selected track
// (Track::name()) and key, the time field, the edit under way, the tracks the
// engine was last given for each director (a pack's own at open), the last
// refusal of trck or set_tracks, shown until an edit plays, the keys files
// found track form, which the path editor leaves to the Timeline, the seconds
// both panels show (the whole timeline until zoomed), and what this frame drew.
struct TimelineEdit {
    std::string director, track;
    int key = 0;
    float time_s = 0.0F;
    // While a track is edited, by a curve handle or a Curves field: one SetTracks when it ends.
    editor::ListEdit<editor::SetTracks> drag;
    std::map<std::string, std::vector<editor::Track>> sent;
    std::string error;
    std::set<std::filesystem::path> track_files;
    float lo_s = 0.0F, hi_s = 0.0F;
    TimelineDrawn drawn;
};

// Reads the track-form keys file of each of the scene's directors (a
// camera-form one is the path editor's), so load_paths runs after it. False
// with `why` naming each one not read; the others are read.
bool load_timelines(Editor& editor, const std::filesystem::path& folder, std::string* why);
// Keys the selected track at the time field: the selected object's placement
// (as the Inspector shows it) with the track's offset taken off. False with
// `why` set when no track is selected, its object is not the selected one, or
// its field is not a placement's.
bool key_here(Editor& editor, std::string* why);
// Gives the engine each director's tracks that changed since it was last
// given them, no edit being under way: scene_edit.py trck, then
// Frames::set_tracks. False when one was refused (TimelineEdit::error says why).
bool sync_timelines(Editor& editor, Frames& frames, const std::filesystem::path& folder);

// Takes the shown director's clock as the panels' time while it plays; once a
// tick, whichever panel is in front.
void follow_clock(TimelineEdit& edit, const Frames& frames);

// The height the Curves panel asks of its dock; its graph takes what it gets.
float curves_height();

// Both panels share frame playback with the Frame debugger.
void draw_timeline(Editor& editor, Frames& frames, Timeline& playback);
// The Curves panel's body.
void draw_curves(Editor& editor, Frames& frames, Timeline& playback);

// The selected track, its key, the director's clock and, for a placement's
// field, the engine's pose against the curve, into `seen`.
void observe_timeline(const Editor& editor, const Frames& frames, Observed& seen);

} // namespace loupe::window
