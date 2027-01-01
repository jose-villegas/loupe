// The scene editor's panels over an open .scene.toml: the outliner, the
// inspector and the move/rotate/scale handles over the viewport's frame. Every
// change goes through the one EditStack, and the engine follows the document,
// so what the viewport shows is what a save writes.
#pragma once

#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <future>
#include <map>
#include <memory>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

#include "editor/doc.hpp"
#include "editor/placement.hpp"
#include "editor/scene_tool.hpp"
#include "engine/frames.hpp"
#include "imgui.h"
#include "scratch.hpp"
#include "window/background_job.hpp"
#include "window/list.hpp"
#include "window/outliner.hpp"
#include "window/panels.hpp"
#include "window/path_editor.hpp"
#include "window/timeline_editor.hpp"
#include "window/wait_notice.hpp"
// After imgui.h, whose types its header uses without including it.
#include "ImGuizmo.h"

namespace loupe::window {

// A click picks the object or path point whose origin lands nearest it, within this many screen pixels.
constexpr float PICK_RADIUS_PX = 24.0F;

// The handles' operation: which part of the placement a drag moves.
enum class Handle : uint8_t { Look, Move, Rotate, Scale };

// While a handle or an inspector field is dragged: the object, where it
// started, and where it is now. The drag ends in one Place edit.
struct Drag {
    std::string object;
    editor::Placement before, now;
};

// What a save wrote, and of what: the documents as they were when it began,
// each `saved` moved on where its file was written; the scene file's text
// before and after; whether the save is a step of the undo history; and what
// was not written and why, empty when all was.
struct Saved {
    editor::Docs docs;
    std::string before, after;
    bool as_step = false, scene_written = false;
    std::string failed;
};

// What the menu and the keys asked of the editor this tick. Undo and redo
// are the project's (run_window.cpp), with a scene open or none.
struct EditAsk {
    bool save = false;
    // Whether the save is a step of the undo history: the scene is about to be
    // opened again, which drops the moves it saves.
    bool as_step = false;
};

// Whether the marks over the picture show (scene_marks.hpp), the lines through
// the origin among them, and whether that is still to be kept for the scene;
// and the scene's size, read once so none changes size while the scene plays.
struct SceneMarks {
    bool shown = true, origin = false;
    bool changed = false;
    float scene_size = 0;
};

// The last edit drag_to() did not take: of which object, and why; empty once one is taken.
struct Refused {
    std::string object, why;
};

// A field of the selected object that a timeline drives, as the timeline has it at its director's time `t_ms`.
// `typed` in the Inspector, it waits for Key here, which is the edit: until then the scene is not changed.
struct DrivenField {
    uint32_t t_ms = 0;
    std::array<float, 3> timeline{};
    std::optional<std::array<float, 3>> typed;
};

// `object`'s driven fields, by name.
struct DrivenFields {
    std::string object;
    std::map<std::string, DrivenField> fields;
};

// The project's documents and undo stack, the outliner's tree (each
// object's children and the roots, by index into the scene's objects), the
// selection, the handle in use (along the object's own axes or the world's),
// the drag in progress, what the engine was last told of each object (`sent`,
// so only what moved is placed again), whether the handles were held last tick
// (a release ends their drag), and the saves with their bake check. `scratch`
// holds the tools' logs.
struct Editor {
    explicit Editor(editor::Work& project) : work(project) {}

    editor::Work& work; // the project's (ProjectView), which outlives the editor
    ObjectTree tree;
    std::string selected;
    std::string frame_object; // Outliner double-click, consumed by Scene
    Handle handle = Handle::Move;
    bool local_axes = true;
    SceneMarks marks;
    std::optional<Drag> drag;
    Refused refused;
    DrivenFields driven;
    bool handles_held = false;
    std::map<std::string, editor::GizmoMatrix> sent; // each object's local matrix
    std::string status;
    bool reopens = false;                  // the scene opens again once saved: a save is a step (EditAsk::as_step)
    std::optional<std::string> saved_from; // the scene's text before the first save no step of the history holds
    std::unique_ptr<Scratch> scratch;
    BackgroundJob<Saved> saving;             // no stop ends its program, which may have a refused edit to take back
    std::optional<EditAsk> save_asked;       // starts once `saving` has landed; one, however often it is asked
    std::string save_failed;                 // what the last save did not write and why; empty when it did
    bool check_due = false;                  // a save wrote the scene since the last bake check began
    BackgroundJob<editor::Rebuild> checking; // the bake check a save starts (bake.py list --missing)
    std::optional<editor::Rebuild> checked;
    editor::ListEdit<editor::SetProbes> probe_edit;
    int previous_view = 0;
    PathEdit path;         // the camera paths' editing
    TimelineEdit timeline; // the track-form timelines' editing
};

// What open_editor() needs of `scene`'s files, read by the autana in `tools`. It
// runs that autana's Python, so it is for a job's thread and a trusted checkout;
// no scene, with its `why` set, for a pack (.apak), which has no scene file to
// write, or when the tool cannot read it. A request on `stop` ends it.
editor::SceneRead read_for_editor(const std::filesystem::path& scene, const std::filesystem::path& tools,
                                  const std::stop_token& stop);
// The editor over what was `read`, its documents put in `work`; none, with
// `why` set, when that holds no scene.
std::optional<Editor> open_editor(editor::SceneRead read, editor::Work& work, std::string* why);
// The editor over `doc` as read, put in `work`: nothing moved, the outliner's
// tree built, its edits on the project's stack.
Editor editor_over(editor::Work& work, editor::SceneDoc doc);

// Ctrl+S; Escape clears the selection. With the right button up Q/W/E/R choose tools.
EditAsk edit_keys(Editor& editor);
// The project's undo, then redo, as asked; neither while `editor`, the open
// scene's, if any, has a drag under way, which ends first. Whether it did.
bool undo_redo(editor::Work& work, const Editor* editor, bool undo, bool redo);
// Takes `ask`'s save, which step_save() starts.
void apply(Editor& editor, const EditAsk& ask);
// Whether a save is under way or waits for one that is.
bool saving(const Editor& editor);
// Each tick: takes the save that landed, and starts the one asked for, on a
// copy of the documents and off this thread, once what else reads their files
// has ended. An edit made meanwhile stays unsaved. After one that failed, the
// one that waited is dropped. After the last, the bake check (bake.py list
// --missing) starts.
void step_save(Editor& editor);
// Waits for every save asked for, for a close that cannot be put off.
void finish_saves(Editor& editor);
// The save's wait; empty for none, or a brief one.
WaitNotice save_notice(const Editor& editor);

enum class Closing : uint8_t { Wait, Save, Leave, Cancel };

// Asks about unsaved changes, shows a save's progress or says why it failed.
Closing draw_saving(const Editor* editor);
// Makes the saves no step holds one step, so the undo of their moves outlives
// the scene's close. The moves' own steps go with it.
void keep_saves(Editor& editor);

// The scene's objects by parent; a click selects, a right-click opens `menu`.
void draw_outliner(Editor& editor, OutlinerMenu& menu);
// The selected object's placement as numbers. An object autana's tool will not
// place shows why and is read-only; a baked renderer shows a locked badge.
// Below it, the last save and which bakes it re-keys.
void draw_inspector(Editor& editor, FoldedLists& folded);
void draw_save_status(const Editor& editor, FoldedLists& folded);
const char* tool_name(Handle handle);
void draw_toolbox(Editor& editor);
bool pick_click(const Editor& editor, const FrameRect& frame);
// The cube in the picture's corner that shows which way `camera` looks; `id` tells
// each view's from the others. True under the mouse, where a click picks nothing.
bool draw_view_cube(const char* id, const ViewCamera& camera, const FrameRect& frame);
// The handles on the selected object over the frame drawn at `min`..`max`,
// and the view cube in its corner; a finished drag pushes one Place edit. A
// click selects `icon`, the object whose icon is under the mouse (draw_marks), if any.
void draw_handles(Editor& editor, const Frames& frames, const FrameRect& frame, const std::string& icon = {});
// Reads the selected object's driven fields at the time `frames` shows. What was typed is dropped once that time moves
// or another object is selected.
void follow_driven(Editor& editor, const Frames& frames);
// Puts an object somewhere in the engine: Frames::place, or a test's stand-in.
using PlaceFn = std::function<bool(const std::string& object, const transformf_t& local, const Driven& driven)>;
// Moves the drag on `object` to `now`, starting it from the object's placement. An edit that leaves a scene the pack
// refuses is not taken, `editor.refused` saying why: every handle and field goes through here.
void drag_to(Editor& editor, const editor::Object& object, const editor::Placement& now);
// Places every object whose placement differs from what the engine was last
// told, the drag's in-progress placement first. False when a place failed; a
// failed place is tried again on the next sync.
bool sync(Editor& editor, const PlaceFn& place);
// Where `world` (unmirrored) puts its origin on screen through `clip_from_world`
// (projection * view, mirrored world) over `frame`; none behind the eye.
std::optional<ImVec2> screen_origin(const mat4f_t& world, const mat4f_t& clip_from_world, const FrameRect& frame);
// Whether anything is edited past the files: a placement, a path or a timeline.
bool unsaved(const Editor& editor);
// Why a step that writes `file`, and opens that scene again in place of `open`,
// waits: it would drop changes in `docs` not saved, to a camera's path or a
// timeline, or to another scene than `file`. Those to `file` itself are the
// step's own to take back. Empty when it can be taken, or writes no file.
std::string step_refused(const editor::Docs& docs, const std::filesystem::path& file,
                         const std::filesystem::path& open);
// Whether a drag, of a handle or a field, is in progress.
bool dragging(const Editor& editor);

} // namespace loupe::window
