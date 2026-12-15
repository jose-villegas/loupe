// The editor's track-form timelines: the Timeline panel (each track a row of
// ImSequencer, its keys or clip blocks on it, the time field and the scrub
// that hold the director there, Play, Key here and Save), the Curves panel
// (the selected track's keys on ImCurveEdit with autana's tangent handles,
// and the selected key's fields) and an ImPlot speed match for a clip block.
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

#include "editor/tracks.hpp"
#include "engine/frames.hpp"
#include "window/observed.hpp"

namespace loupe::window {

struct Editor;

// While a track is edited, by a curve handle or a Curves field: the director,
// its tracks when the edit began, and now. The edit ends in one SetTracks.
struct TrackDrag {
    std::string director;
    std::vector<editor::Track> before, now;
};

// The Timeline's state: the shown director and the selected track
// (Track::name()) and key, the time field, the edit under way, the tracks the
// engine was last given for each director (a pack's own at open), the last
// refusal of trck or set_tracks, shown until an edit plays, and the keys
// files found track form, which the path editor leaves to the Timeline.
struct TimelineEdit {
    std::string director, track;
    int key = 0;
    float time_s = 0.0F;
    std::optional<TrackDrag> drag;
    std::map<std::string, std::vector<editor::Track>> sent;
    std::string error;
    std::set<std::filesystem::path> track_files;
    int first_frame = 0;
    bool expanded = true;
};

// The Timeline's time step: a sequencer frame is this many milliseconds.
constexpr int SEQUENCER_FRAME_MS = 50;

// Reads the track-form keys file of each of the scene's directors (a
// camera-form one is the path editor's), so load_paths runs after it. False
// with `why` naming each one not read; the others are read.
bool load_timelines(Editor& editor, const std::filesystem::path& folder, std::string* why);
// The tracks of `director` as shown: the edit's while one is under way.
const std::vector<editor::Track>& shown_tracks(const Editor& editor, const std::string& director);
// Moves the edit on `director` to `now`, starting it from the timeline's tracks.
void edit_tracks(Editor& editor, const std::string& director, std::vector<editor::Track> now);
// Ends the edit as one SetTracks, or as nothing when it came back to where it began.
void end_track_edit(Editor& editor);
// Keys the selected track at the time field: the selected object's placement
// (as the Inspector shows it) with the track's offset taken off. False with
// `why` set when no track is selected, its object is not the selected one, or
// its field is not a placement's.
bool key_here(Editor& editor, std::string* why);
// Whether a timeline holds tracks its file does not.
bool timelines_unsaved(const Editor& editor);
// Writes each changed timeline through scene_edit.py set-tracks.
bool save_timelines(Editor& editor, const std::filesystem::path& folder, std::string* why);
// Gives the engine each director's tracks that changed since it was last
// given them, no edit being under way: scene_edit.py trck, then
// Frames::set_tracks. False when one was refused (TimelineEdit::error says why).
bool sync_timelines(Editor& editor, Frames& frames, const std::filesystem::path& folder);

// The Timeline panel's body: false when there is no timeline to show.
void draw_timeline(Editor& editor, Frames& frames);
// The Curves panel's body.
void draw_curves(Editor& editor);

// The selected track, its key, the director's clock and, for a placement's
// field, the engine's pose against the curve, into `seen`.
void observe_timeline(const Editor& editor, const Frames& frames, Observed& seen);

} // namespace loupe::window
