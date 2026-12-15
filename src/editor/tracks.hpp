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

// One key; `id` names it through edits and undo (next_key_id()), and its
// place in Timeline::saved is its place in the file (file_row).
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
    // A track whose values are not numbers (a name track) is kept as the file
    // writes it, its JSON in `kept`, and written back so: its keys hold their
    // times only, for the Timeline's rows.
    std::string kept;
    bool operator==(const Track&) const = default;

    // role[/path].field, as the Timeline and the observer name it.
    std::string name() const;
    // The field's name without the component tag a file may qualify it with
    // (keys_file.py's TAG.field): what the track sets.
    std::string member() const;

    bool
    is_blocks() const {
        return member() == "clip";
    }

    bool
    editable() const {
        return kept.empty();
    }
};

// One director's timeline: `director` the director object's path, `bind` its
// roles' object paths, and `saved` the tracks as the file holds them.
struct Timeline {
    std::string director;
    std::map<std::string, std::string> bind;
    std::filesystem::path keys_toml;
    std::vector<Track> tracks, saved;

    bool unsaved() const;
    // The object a track's role binds, with its path below; empty for a role the director does not bind.
    std::string object_of(const Track& track) const;
    // The saved track named as `track` is; none when the file holds none.
    const Track* saved_as(const Track& track) const;
};

// keys_file.py's auto tangents for `track`'s keys: Catmull-Rom with time-scaled
// differences over the keys turned to one side (a rotation's), a single key's
// zero; one Value per key, in its own sign, used as both in and out.
std::vector<Value> auto_tangents(const Track& track);
// `track` with tangents on every key, the auto ones it played with when it had none,
// so turning them free moves nothing.
Track with_free_tangents(const Track& track);
// `track` with a key of value `v` at `t`: the key at that time takes it, else
// one is added in time order, its tangents the curve's auto tangent there when
// the track has them. `*index` is the key's place.
Track with_key_at(const Track& track, float t, const Value& v, size_t* index);

// A track's authored curve as keys_file.py bakes it, without its offset, and
// sampled by autana's anim_track_sample: each rotation key turned to the side
// of the one before, auto tangents when the track has none. Built once per
// curve drawn; it holds its own copy of the rows.
class Curve {
  public:
    explicit Curve(const Track& track);
    // The value at `t` seconds: held before the first key and after the last.
    Value at(float t) const;

  private:
    std::vector<float> times_, rows_;
    uint8_t width_ = 1, interp_ = 0;
    bool quaternion_ = false;
};

// The object's local field for the authored `value`: the track's offset put on, as keys_file.py bakes it.
Value with_offset(const Track& track, const Value& value);
// The authored value a key needs to put the object's local field at `local`:
// `local` with the track's offset taken off.
Value without_offset(const Track& track, const Value& local);

} // namespace loupe::editor
