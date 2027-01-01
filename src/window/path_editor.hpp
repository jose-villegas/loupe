// The selected camera's path over the frame and its keys in the Inspector.
// Edits go on the shared undo stack. Frames::fly plays them until the keys
// match the packed path again.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <map>
#include <optional>
#include <set>
#include <string>
#include <string_view>
#include <vector>

#include "editor/camera_path.hpp"
#include "editor/doc.hpp"
#include "engine/frames.hpp"
#include "ui/list.hpp"
#include "window/panels.hpp"

namespace loupe::window {

struct Editor;

// The picked key's id, which of its points the handle moves, and the camera
// whose path it is on: a pick on another camera's path is no pick.
struct KeyPick {
    uint32_t id = 0;
    editor::KeyPoint point = editor::KeyPoint::Eye;
    std::string camera;
};

// A time picked past the last key of `camera`'s path, where its next key goes, and the frame shown for it.
struct PastEnd {
    std::string camera;
    float seconds = 0;
    int frame = 0;
};

// The paths' editing state: the pick, the ids of the keys open in the
// Inspector (a deleted one's too: undo brings it back open), the drag, each path as the pack was
// built with it, what the engine flies each camera on (absent: its own clip),
// the shown frame, its time of play and a frame's length, where a key is added,
// and whether the view on screen was asked to be keyed.
struct PathEdit {
    std::optional<KeyPick> key;
    std::set<uint32_t> open_keys;
    // While a key is dragged, by its handle or an inspector field: one SetKeys when it ends.
    editor::ListEdit<editor::SetKeys> drag;
    ImGuiID handle_owner = 0;
    std::map<std::string, std::vector<editor::CameraKey>> packed, flown;
    uint32_t shown_ms = 0, frame_ms = 0;
    int shown_frame = 0;
    std::optional<PastEnd> past;
    bool key_asked = false;
};

// Opens `path` as `camera`'s, the path the pack was built with.
void open_path(Editor& editor, const std::string& camera, editor::CameraPath path);
// The selected camera's path, when it has one the editor can write.
const editor::CameraPath* selected_path(const Editor& editor);
// Picks a key and opens its entry in the Inspector.
void pick_key(PathEdit& edit, KeyPick pick);
// Which of `camera`'s `keys` is the picked one, if any.
std::optional<size_t> picked_key(const PathEdit& edit, const std::string& camera,
                                 const std::vector<editor::CameraKey>& keys);
// Takes the shown frame and its time; once a tick, before the panels.
void follow_frame(PathEdit& edit, const Frames& frames);
// Where the shown frame stands on `camera`'s path, in seconds: past its end only where that was picked.
float shown_seconds(const Editor& editor, const std::string& camera);
// The key the frame shown at `seconds` stands for, none between keys: one within half of `frame_s`. No frame shows the
// path's very start or end, so the first and last that can be shown stand for those keys.
std::optional<size_t> key_at(const std::vector<editor::CameraKey>& keys, float seconds, float frame_s);

// The selected path with the view on screen keyed at the shown time.
struct ViewKeyed {
    std::vector<editor::CameraKey> keys;
    size_t index = 0;
    bool added = false; // a new key, not one that was there
};

// None, with `why` set, when the view cannot be keyed.
std::optional<ViewKeyed> view_keyed(const Editor& editor, const Frames& frames, std::string* why);
// Keys the view on screen when that was asked, as one edit, and picks its key. The view stays where it is.
void step_key_view(Editor& editor, const Frames& frames);
// The button that asks for it while a camera is selected, greyed with the reason where it cannot.
void draw_key_view(Editor& editor, const Frames& frames);
// K asks for it too, in the panel now drawn when that has the keys.
void key_view_key(Editor& editor);

// Adds a key to the selected path at `seconds` on its curve and picks it; false when one sits there or no path loaded.
bool add_key(Editor& editor, float seconds);
// Deletes the picked key; false with `why` set when no key is picked or delete_refusal says it may not go.
bool delete_key(Editor& editor, std::string* why);

// Flies a camera on a pose, or lands it back on its clip: Frames::fly and land, or a test's stand-ins.
using FlyFn = std::function<bool(const std::string& camera, Frames::PoseAt pose)>;
using LandFn = std::function<bool(const std::string& camera)>;
// Flies every camera whose shown path is not the one the pack was built with
// on that path, once per change, and lands each that is again; a path with a
// fault stays as it last flew.
bool sync_paths(Editor& editor, const FlyFn& fly, const LandFn& land);

// Where play stands on the current path.
struct Play {
    uint32_t shown_ms = 0;
    uint32_t dt_ms = 0;
    float duration_s = 0;
    int frames = 0;
};

// The frame `seconds` along this lap, or the previous lap if the run ends too soon.
int frame_at(float seconds, Play play);

// What draw_path's handles hold this frame: `stands_in` when a key is picked,
// so its handle stands in for the camera's own; `took_click` when the mouse is
// on that handle or a click picked a point, so the object pick yields.
struct PathHandles {
    bool stands_in = false;
    bool took_click = false;
};

struct MarkCanvas;
// The selected camera's path over the frame: the curve, each key's eye and
// look_at joined, the picked key bright, a marker at the shown time, and the
// handle on the picked point; a click near a point picks it. `view` and
// `projection` are the handles' (editor::view_matrix, projection_matrix).
PathHandles draw_path(Editor& editor, const Frames& frames, const MarkCanvas& canvas, const mat4f_t& view,
                      const mat4f_t& projection, ImGuiID view_id, bool interact, bool clicked);
// A key's field rows' labels: its time and its two points.
constexpr std::array<const char*, 3> KEY_FIELD_LABELS = {"t (s)", "eye", "look_at"};
// The selected camera's path as a list of its keys, each open one's time and
// points under it as field rows; a .glb path says it is read-only.
void draw_path_rows(Editor& editor, ui::FoldedLists& folded, std::string_view refusal,
                    std::optional<editor::PathFaultAt> fault_at);

} // namespace loupe::window
