// The Timeline plays scene frames or a director's tracks. Curves edits the
// selected track over the same span. A background build gives Frames the
// edited tracks as the pack would hold them.
#pragma once

#include <cstdint>
#include <filesystem>
#include <map>
#include <optional>
#include <string>
#include <vector>

#include "editor/doc.hpp"
#include "editor/tracks.hpp"
#include "engine/frames.hpp"
#include "window/background_job.hpp"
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

// What scene_edit.py trck built of a timeline's tracks: the entry, or why there is none.
struct BuiltTracks {
    std::optional<std::vector<uint8_t>> trck;
    std::string why;
};

struct CameraRow {
    std::string camera, director;
};

// An empty director shows the camera rows on the scene clock, as is a track
// director that plays with the scene; one that does not keeps its own time.
struct TimelineEdit {
    std::string director, track;
    std::vector<CameraRow> cameras;
    std::string camera, last_selected;
    int key = 0;
    float time_s = 0.0F;
    float frame_s = 0.0F; // the scene's frame time where the shown director is on its clock, else 0
    // While a track is edited, by a curve handle or a Curves field: one SetTracks when it ends.
    editor::ListEdit<editor::SetTracks> drag;
    std::map<std::string, std::vector<editor::Track>> sent;
    editor::Timeline asked;
    BackgroundJob<BuiltTracks> building; // `asked`'s, by scene_edit.py trck
    std::map<std::string, std::string> refused;
    float lo_s = 0.0F, hi_s = 0.0F;
    TimelineDrawn drawn;
};

// Opens `timelines`, by director, as the pack the scene opened with plays them,
// showing the first of the scene's.
void open_timelines(Editor& editor, std::map<std::string, editor::Timeline> timelines);
// Keys the selected track at the time field, or at its key within half a frame
// of it: the value typed in the Inspector for it, with the track's offset taken
// off, or the curve's own there. False with `why` set when no track is selected, its
// object is not the selected one, or its field is not a placement's.
bool key_here(Editor& editor, std::string* why);
// Gives the engine each director's tracks that changed since they were
// last tried, no edit being under way: scene_edit.py trck in the background,
// one director at a time and none during a save, then Frames::set_tracks on the tick it lands. A
// build of tracks changed since is dropped, and the newest are built. False
// when one was refused (TimelineEdit::refused says why).
bool sync_timelines(Editor& editor, Frames& frames, const std::filesystem::path& folder);

// Takes the shown director's clock as the panels' time while it plays; once a
// tick, whichever panel is in front.
void follow_clock(TimelineEdit& edit, const Frames& frames);

// Both panels share frame playback with the Frame debugger.
void draw_timeline(Editor* editor, Frames& frames, Timeline& playback);
// The Curves panel's body.
void draw_curves(Editor& editor, Frames& frames, Timeline& playback);

// The selected track, its key, the director's clock and, for a placement's
// field, the engine's pose against the curve, into `seen`.
void observe_timeline(const Editor& editor, const Frames& frames, Observed& seen);

} // namespace loupe::window
