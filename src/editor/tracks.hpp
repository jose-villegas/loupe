// A director's timeline as its track-form .keys.toml writes it (autana's
// tools/anim/keys_file.py reads it): tracks, each binding one field of a bound
// role's object, holding keys or, for an animator's clip, blocks. The engine
// plays the TRCK entry autana's scene_edit.py trck builds from them, the same
// bytes a pack would hold (engine/frames.hpp's set_tracks).
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <map>
#include <optional>
#include <string>
#include <vector>

namespace loupe::editor {

enum class Interp : uint8_t { Step, Linear, Cubic };

// A key's value and tangents: the first `Track::width` components are used.
using Value = std::array<float, 4>;

// One key; `id` names it through edits and undo (next_key_id()), and
// Timeline::file_rows gives its place in the file.
struct TrackKey {
    float t = 0.0F; // seconds
    Value v{}, in{}, out{};
    uint32_t id = 0;
    bool operator==(const TrackKey&) const = default;
};

// One clip block on an animator's clip track; speed and blend_ms are written
// only when the file gives them.
struct ClipBlock {
    float t = 0.0F; // seconds
    std::string clip;
    std::optional<float> speed, blend_ms;
    uint32_t id = 0;
    bool operator==(const ClipBlock&) const = default;
};

// A track's baked offset: its keys are rotated by `rotation` (xyzw), then a
// position's moved by `position`.
struct Offset {
    std::array<float, 3> position{0.0F, 0.0F, 0.0F};
    std::array<float, 4> rotation{0.0F, 0.0F, 0.0F, 1.0F};
    bool operator==(const Offset&) const = default;
};

struct Track {
    std::string track, path, field; // track: the director's bind role; path: below its object
    Interp interp = Interp::Linear;
    uint8_t width = 1;     // 1 to 4; a rotation is 4 (xyzw)
    bool scalar = false;   // v written as a number, not a list
    bool tangents = false; // in and out on every key (keys_file's rule: all or none)
    std::optional<Offset> offset;
    std::vector<TrackKey> keys;    // empty for a block track
    std::vector<ClipBlock> blocks; // field "clip" only
    bool operator==(const Track&) const = default;

    // role[/path].field, as the Timeline and the observer name it.
    std::string name() const;

    bool
    is_blocks() const {
        return field == "clip";
    }
};

// One director's timeline: `director` the director object's path, `bind` its
// roles' object paths, `saved` the tracks as the file holds them, and
// `file_rows` the place in its track's list of each key or block id the file
// holds (set-tracks' `from`), so an undo past a save still names its rows.
struct Timeline {
    std::string director;
    std::map<std::string, std::string> bind;
    std::filesystem::path keys_toml;
    std::string animation;
    std::vector<Track> tracks, saved;
    std::map<uint32_t, uint32_t> file_rows;

    bool unsaved() const;
    // The track named `name` (Track::name()); none when there is none.
    const Track* find(const std::string& name) const;
    // The object a track's role binds, with its path below; empty for a role the director does not bind.
    std::string object_of(const Track& track) const;
};

// The keys files' times step: times are whole milliseconds.
constexpr float KEY_TIME_STEP_S = 1e-3F;
constexpr uint32_t KEY_MS_PER_S = 1000;

// `t` on the millisecond grid.
float on_ms(float t);
// keys_file.py's auto tangents for `track`'s keys: Catmull-Rom with time-scaled
// differences, a single key's zero; one Value per key, used as both in and out.
std::vector<Value> auto_tangents(const Track& track);
// `track` with tangents on every key, the auto ones it played with when it had none,
// so turning them free moves nothing.
Track with_free_tangents(const Track& track);
// `track` with a key of value `v` at `t` (on the millisecond grid): the key
// already there takes it, else one is added in time order, its tangents the
// curve's auto tangent there when the track has them. `*index` is the key's place.
Track with_key_at(const Track& track, float t, const Value& v, size_t* index);
// The track's authored curve at `t` seconds, as autana's anim_track_sample
// plays it: held before the first key and after the last; step, linear (slerp
// for a rotation) or cubic Hermite over each key's out and the next's in (auto
// tangents when the track has none), a rotation normalized.
Value sample(const Track& track, float t);
// The object's local field for the authored `value`: the track's offset put on, as keys_file.py bakes it.
Value with_offset(const Track& track, const Value& value);
// The authored value a key needs to put the object's local field at `local`:
// `local` with the track's offset taken off.
Value without_offset(const Track& track, const Value& local);
// The speed a block's clip plays at for its object to cover `path_m` metres in
// `seconds`, when its clip moves `ground_mps` at speed 1; none when either is 0.
std::optional<float> speed_to_match(float path_m, float seconds, float ground_mps);

} // namespace loupe::editor
