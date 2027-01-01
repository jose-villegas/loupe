// What a tick of the window left on screen, as a test reads it.
#pragma once

#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <vector>

#include "engine/pose.hpp"
#include "record/live_meter.hpp"

namespace loupe {

// Which screen (start, scene, empty, source or live), the start panel's refusal, listed
// boards and, for each a command holds, its serial and who holds it; for a live board, where its wait stands (Waiting's names), its
// stream's frames (a saved recording's, for one opened), how long since the
// last one came, and Record's state, frames and file.
struct Observed {
    std::string screen, refusal;
    std::vector<std::string> panels; // the panels on screen, those behind another tab included
    // Packages' rows (packages::row_line()) and its selected one, while it
    // is open, and what its last Refresh did.
    std::vector<std::string> packages;
    std::string packages_selected, packages_status, refreshed;
    // Where the selected row comes from (packages::origin()) and its branch
    // and last commit's subject; why Add refused what was typed.
    bool packages_busy = false;
    std::string packages_from, packages_head, packages_add, packages_refs, packages_notice;
    // What the Viewport asks about the open project's autana; empty when nothing.
    std::string autana_question;
    // The checkout the open project's tools run from: its folder's name, or bundled; empty with no project.
    std::string project_checkout;
    // The folder the tools run from (tool_checkout()), with no project too.
    std::string tool_checkout;
    std::string packages_use; // what the selected row offers the project: "use", "in use" or nothing
    // The open project's file, and, for a demo project, what became of it as
    // it opened: current, refreshed, edited or failed, with the edited files.
    std::string project_file, project_selected, demos;
    std::vector<std::string> demos_edited;
    // The project's sources an import was asked of or came to: each one's name and how it stands (project::stage_name()).
    std::vector<std::string> imports;
    std::string import_read; // the import the Inspector shows and how its read stands (import_read_state())
    std::string probes, debug_view;
    // Whether the open scene's pack is the ready-made one this Loupe ships; false for one built, or for no scene.
    bool ready_made = false;
    // The scenes this window has opened, and whether the open one's editor holds unsaved changes.
    int scene_opens = 0;
    bool unsaved = false;
    bool quit = false;
    // Whether its save is under way or waits, what the last one came to, and what the Outliner says was not done.
    bool scene_saving = false;
    std::string save_status, outliner_why;
    // Whether a scene's pack is building for it to open, and the ticks the window has drawn.
    bool opening = false;
    int ticks = 0;
    std::vector<std::string> boards, busy;
    std::string phase;
    int frames = 0;
    double frame_age_s = 0.0;
    std::string saving;
    int saved_frames = 0;
    std::filesystem::path recording;
    uint64_t recording_bytes = 0;
    // In seconds, none before each is known: the last board listing; View to
    // its reservation readied; from autana record's start, each wait step
    // reached; and View to the first frame.
    std::optional<double> listed_s, ready_s, autana_s, linked_s, reading_s, shown_s, view_to_frame_s;
    // A live stream's frames per second (LiveMeter::fps()), or a scene's
    // engine frames drawn per second over the same span; a live stream's frames' waits
    // to their draw (LiveMeter::latency_ms()), and its frames since a line
    // was last sent to the board.
    double fps = 0.0, latency_ms = 0.0;
    int since_press = 0;
    // How long its newest frame may age before it counts as stalled
    // (LiveMeter::stall_limit_s()), and whether it has.
    double stall_limit_s = LiveMeter::STALL_BASE_S;
    bool stalled = false;
    // A saved recording's frames drawn (Frames::index()), and how many of
    // them drew the same as the CHECK the stream holds, and how many differ.
    int drawn = 0, checks_same = 0, checks_differ = 0;
    // Seconds to build the pack, then to show the first frame; both known once it shows.
    std::optional<double> pack_s, first_frame_s;
    // A source file's: its objects and triangles as read, its images not found,
    // the axis its Up menu stands on, and the selected object's name.
    int source_objects = 0, source_triangles = 0, source_images_missing = 0;
    std::string source_up, source_selected;
    bool scene_ready = false;
    int scene_samples = 0, compare_samples = 0;
    double scene_eye_z = 0;
    std::string scene_selected;
    std::string camera; // the one looked through, or flown from
    bool textures = false;
    std::string tool, shot_status;
    bool marks = false, origin = false;
    bool local_axes = false, toolbox_over_picture = false;
    // The camera whose view the Viewport's corner shows, of the moment shown; empty while none does or it is late.
    std::string camera_view;
    double camera_view_ms = 0; // its last picture's drawing, off the window's thread
    // The reference beside the scene: its name, empty with none; the scene objects it stands for; and the names
    // another version was placed by.
    std::string compare, compare_why; // compare_why: why the last one asked for did not come
    int compare_parts = 0, compare_matched = 0;
    std::string scene_left_out, compare_left_out; // the line naming the sources not shown; empty with none
    std::string source_fetch; // the bar of a demo's source being fetched; empty with none, or a brief one
    // Whether the viewport shows the engine's latest frame: none drawn since its last upload.
    bool frame_current = true;
    // The share of the drawn image's height inside the Viewport, 1 with none of it scrolled away; none with no image.
    std::optional<double> frame_visible;
    // The shown camera and the scene's scale. Flight speed is zero while following the camera.
    std::optional<vec3f_t> eye, forward;
    double scene_diagonal = 0.0, fly_speed = 0.0, draw_ms = 0.0;
    // The Timeline's selected track (Track::name()) and its key count; the
    // director's clock; the selected key's time and authored value (the keys
    // file's frame); the curve at the director's time with the track's offset
    // on, as the object's local field stands, a placement's in autana's frame
    // (engine/engine_frame.hpp); and, for a placement's field, how far the
    // engine's pose stands from that curve (the largest component's
    // difference), none for another field.
    std::string track;
    int track_keys = 0, director_ms = 0, key_ms = 0;
    bool director_playing = false;
    std::vector<double> key_v, curve_v;
    std::optional<double> track_error;
    std::string not_played; // why the engine refused the shown director's edited tracks; empty when it did not
    // The times the Timeline's ruler reads where it drew its playhead and the
    // selected track's key diamonds, in milliseconds; none, and empty, before it drew them.
    std::optional<double> playhead_ms;
    std::vector<double> key_marks_ms;
    // The selected clip track's blocks as the Timeline drew them: each one's start and end in turn, read likewise, and
    // the clips they name.
    std::vector<double> block_marks_ms;
    std::vector<std::string> block_clips;
    // The times Curves' ruler reads where it drew the picked key and its playhead; none when Curves is not shown.
    std::optional<double> curve_key_ms, curve_playhead_ms;
};

} // namespace loupe
