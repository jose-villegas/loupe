// A camera path as its .keys.toml writes it (autana's tools/anim/camera_keys.py
// reads it): keys with a time, the eye and the point it looks at. The curve the
// camera flies is built from them as camera_keys.py builds its clip, and
// sampled by autana's anim_track (engine/path_curve.hpp).
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <vector>

#include "editor/keys_file.hpp"
#include "engine/path_curve.hpp"
#include "engine/pose.hpp"

namespace loupe::editor {

using Point = std::array<float, 3>;

// One key. `id` names it through edits, undo and saves (next_key_id): a save
// keeps the file's table of the key with the same id, comments and all.
struct CameraKey {
    float t = 0.0F; // seconds
    Point eye{}, look_at{};
    uint32_t id = 0;
    bool operator==(const CameraKey&) const = default;
};

// A key's two points, which the handles move one at a time.
enum class KeyPoint : uint8_t { Eye, LookAt };

// The path a camera flies, read from `keys_toml`. `saved` is what the file
// holds, its tables in order, so a save writes only a changed path and names
// each kept key by its place (file_row).
struct CameraPath {
    std::filesystem::path keys_toml;
    std::vector<CameraKey> keys, saved;

    bool unsaved() const;
};

// Whether the first and last keys are the same eye and look_at: camera_keys.py
// then curves the path through the join as a loop.
bool loops(const std::vector<CameraKey>& keys);
enum class PathField : uint8_t { Time, Eye, LookAt };

struct PathFaultAt {
    size_t index;
    PathField field;
};

// Why `keys` would not build as camera_keys.py builds a path; none when they do.
std::optional<std::string> path_fault(const std::vector<CameraKey>& keys, std::optional<PathFaultAt>* at = nullptr);
// The curve camera_keys.py builds: the eye's tangents are Catmull-Rom's,
// scaled by time and closed through the join when loops(); the rotation looks
// from the eye at look_at with world +Y up, glTF's camera facing local -Z.
// `keys` must have no path_fault.
PathCurve path_curve(const std::vector<CameraKey>& keys);
// The last key's time.
float path_end(const std::vector<CameraKey>& keys);
// When the lap that play `t_ms` in is on began, in milliseconds of play: the
// engine plays every clip round, from the first key again at the last's time.
uint32_t lap_start_ms(const std::vector<CameraKey>& keys, uint32_t t_ms);
// Where on the path the camera's clip is `t_ms` into play, in seconds.
float clip_seconds(const std::vector<CameraKey>& keys, uint32_t t_ms);
// A key on the curve at `seconds`: its eye the curve's, its look_at along the
// curve's forward at the look distance of the keys either side, with an id of its own.
CameraKey key_on(const PathCurve& curve, const std::vector<CameraKey>& keys, float seconds);

// `keys` with keys[index]'s time and points set to `key`'s; on a loop, the
// other end of the join takes the same points, so the loop stays closed.
std::vector<CameraKey> with_key(const std::vector<CameraKey>& keys, size_t index, const CameraKey& key);
// `t` as key `index` may take it: the first key stays at 0, every other key
// stays at least TIME_STEP_S after the one before it and before the one after.
float clamp_time(const std::vector<CameraKey>& keys, size_t index, float t);
// `keys` with a key added at `seconds` on the curve; after the last key, one
// spacing past it when `seconds` is no later than it. None when a key already
// sits at that millisecond (`seconds` is rounded to TIME_STEP_S). `*added` is the new key's index.
std::optional<std::vector<CameraKey>> with_key_added(const std::vector<CameraKey>& keys, float seconds, size_t* added);

// Where a view stands and the way it looks, a unit vector, in the keys' frame.
struct PathView {
    Point eye{}, forward{};
};

// `keys` with `view` as key `at`, or as a new key at `seconds` with none. Its look_at stands as far along the view as
// the path's does there. On a loop a key past the last goes before the closing one, which moves on by its spacing.
// None, with `why` set, when the path would not build. `*keyed` is the key's index.
std::optional<std::vector<CameraKey>> with_view(const std::vector<CameraKey>& keys, const PathView& view, float seconds,
                                                std::optional<size_t> at, size_t* keyed, std::string* why);
// Why key `index` may not be deleted (the first, or one of the last two); none when it may.
std::optional<std::string> delete_refusal(const std::vector<CameraKey>& keys, size_t index);

} // namespace loupe::editor
