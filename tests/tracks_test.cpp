// Track-form timelines without a window or a scene: the curve sampled as
// autana's anim_track_sample plays it (its numbers worked here from the
// Hermite basis), keys_file.py's auto tangents, Key here's key and offset,
// read-tracks' parse with each row's place in the file, and SetTracks on the
// one undo stack. The recipes under stories/timeline check the same curve
// against the engine's pose.
#include <cmath>
#include <memory>
#include <numbers>
#include <optional>
#include <string>
#include <vector>

#include "checks.hpp"
#include "editor/doc.hpp"
#include "editor/scene_tool.hpp"
#include "editor/tracks.hpp"

namespace {

using loupe::editor::Interp;
using loupe::editor::Track;
using loupe::editor::TrackKey;
using loupe::editor::Value;

constexpr const char TEST[] = "tracks_test";
constexpr float CLOSE = 1e-5F;
constexpr loupe::test::Checks check{TEST};

bool
same(const Value& got, const Value& want, size_t width) {
    for (size_t c = 0; c < width; c++) {
        if (std::fabs(got[c] - want[c]) > CLOSE * std::fmax(1.0F, std::fabs(want[c]))) {
            return false;
        }
    }
    return true;
}

TrackKey
key(float t, Value v, Value in = {}, Value out = {}) {
    TrackKey made;
    made.t = t;
    made.v = v;
    made.in = in;
    made.out = out;
    made.id = loupe::editor::next_key_id();
    return made;
}

// autana's timeline fixture's prop position: cubic, its own tangents, offset [0, 2, 0].
Track
fixture_position() {
    Track track;
    track.track = "prop";
    track.field = "position";
    track.interp = Interp::Cubic;
    track.width = 3;
    track.tangents = true;
    track.offset = loupe::editor::Offset{.position = {0.0F, 2.0F, 0.0F}, .rotation = {0.0F, 0.0F, 0.0F, 1.0F}};
    track.keys = {key(0.0F, {0, 0, 0}, {0, 0, 0}, {3, 1, 0}), key(1.5F, {3, 1, 0}, {2, 0, 0}, {2, 0, 0}),
                  key(3.0F, {6, 0, 0}, {3, -1, 0}, {0, 0, 0})};
    return track;
}

bool
samples_as_autana_plays() {
    const Track track = fixture_position();
    bool ok = check(same(loupe::editor::sample(track, 1.5F), {3, 1, 0}, 3), "a key's time gives its value");
    ok &= check(same(loupe::editor::sample(track, -1.0F), {0, 0, 0}, 3), "before the first key holds it");
    ok &= check(same(loupe::editor::sample(track, 9.0F), {6, 0, 0}, 3), "after the last key holds it");
    // s = 0.5 over dt = 1.5: h00 = h01 = 0.5, h10 = 0.1875, h11 = -0.1875.
    ok &= check(same(loupe::editor::sample(track, 0.75F), {1.6875F, 0.6875F, 0}, 3),
                "between keys, Hermite over the out and next in");
    Track linear = track;
    linear.interp = Interp::Linear;
    ok &= check(same(loupe::editor::sample(linear, 0.75F), {1.5F, 0.5F, 0}, 3), "linear lerps");
    Track step = track;
    step.interp = Interp::Step;
    ok &= check(same(loupe::editor::sample(step, 1.4F), {0, 0, 0}, 3), "step holds the key before");
    Track turn;
    turn.field = "rotation";
    turn.width = 4;
    turn.interp = Interp::Linear;
    const float half = std::sqrt(0.5F);
    turn.keys = {key(0.0F, {0, 0, 0, 1}), key(2.0F, {0, half, 0, half})};
    // Halfway through a quarter turn about y: an eighth turn.
    const float eighth = std::sin(std::numbers::pi_v<float> / 8.0F);
    ok &= check(same(loupe::editor::sample(turn, 1.0F), {0, eighth, 0, std::cos(std::numbers::pi_v<float> / 8.0F)}, 4),
                "a linear rotation slerps");
    return ok;
}

bool
auto_tangents_as_keys_file() {
    Track track = fixture_position();
    track.tangents = false;
    const std::vector<Value> tangents = loupe::editor::auto_tangents(track);
    // Catmull-Rom over time: the ends one-sided, the middle (v2 - v0) / (t2 - t0).
    bool ok = check(same(tangents[0], {2, 2.0F / 3.0F, 0}, 3), "the first key's is one-sided");
    ok &= check(same(tangents[1], {2, 0, 0}, 3), "a middle key's spans its neighbours");
    ok &= check(same(tangents[2], {2, -2.0F / 3.0F, 0}, 3), "the last key's is one-sided");
    const Track free = loupe::editor::with_free_tangents(track);
    ok &= check(free.tangents && same(free.keys[1].in, tangents[1], 3) && same(free.keys[1].out, tangents[1], 3),
                "freeing the tangents keeps the auto ones");
    ok &= check(same(loupe::editor::sample(free, 0.75F), loupe::editor::sample(track, 0.75F), 3),
                "so the curve does not move");
    return ok;
}

bool
keys_here() {
    const Track track = fixture_position();
    size_t index = 0;
    const Track added = loupe::editor::with_key_at(track, 0.7504F, {1, 3, 1}, &index);
    bool ok = check(added.keys.size() == 4 && index == 1, "a new time adds a key in time order");
    ok &= check(added.keys[1].t == loupe::editor::on_ms(0.7504F), "on the millisecond grid");
    const std::vector<Value> autos = loupe::editor::auto_tangents(added);
    ok &= check(same(added.keys[1].in, autos[1], 3), "with the curve's auto tangent there");
    const Track moved = loupe::editor::with_key_at(track, 1.5F, {3, 4, 0}, &index);
    ok &= check(moved.keys.size() == 3 && index == 1 && same(moved.keys[1].v, {3, 4, 0}, 3),
                "a key's own time takes the new value");
    ok &= check(same(moved.keys[1].out, track.keys[1].out, 3), "and keeps its tangents");

    Track turned = track;
    const float half = std::sqrt(0.5F);
    turned.offset = loupe::editor::Offset{.position = {0.0F, 2.0F, 0.0F}, .rotation = {0.0F, half, 0.0F, half}};
    const Value local{1, 5, -1, 0};
    const Value authored = loupe::editor::without_offset(turned, local);
    ok &= check(same(loupe::editor::with_offset(turned, authored), local, 3), "the offset comes off as it goes on");
    // A quarter turn about y takes x to -z: [1, 3, -1] (5 - 2) turned back is [1, 3, 1].
    ok &= check(same(authored, {1, 3, 1}, 3), "turned back, then less the position");
    return ok;
}

bool
parses_read_tracks() {
    const std::string json = R"({"animation": "path", "tracks": [
        {"track": "prop", "field": "position", "interp": "cubic", "offset": {"position": [0, 2, 0]},
         "keys": [{"t": 0, "v": [0, 0, 0], "in": [0, 0, 0], "out": [3, 1, 0], "from": 0},
                  {"t": 1.5, "v": [3, 1, 0], "in": [2, 0, 0], "out": [2, 0, 0], "from": 1}]},
        {"track": "camera", "field": "half_fov_short_tan", "interp": "cubic",
         "keys": [{"t": 0, "v": 0.25, "from": 0}, {"t": 3, "v": 0.75, "from": 1}]},
        {"track": "walker", "field": "clip", "blocks": [{"t": 0, "clip": "walk", "speed": 1.5, "from": 0}]}]})";
    std::string why;
    const std::optional<loupe::editor::Timeline> timeline = loupe::editor::parse_timeline(
        json, {.director = "director", .keys = "path.keys.toml", .bind = {{"prop", "prop"}}}, &why);
    if (!timeline.has_value()) {
        return check(false, "read-tracks' JSON parses: " + why);
    }
    const auto& tracks = timeline->tracks;
    bool ok = check(tracks.size() == 3 && timeline->animation == "path", "every track and the animation");
    const std::optional<loupe::editor::Offset>& offset = tracks[0].offset;
    ok &= check(tracks[0].tangents && tracks[0].width == 3 && offset && offset->position[1] == 2.0F,
                "a cubic position with its tangents and offset");
    ok &= check(tracks[1].scalar && tracks[1].width == 1 && !tracks[1].tangents, "a scalar lens without tangents");
    ok &= check(tracks[2].is_blocks() && tracks[2].blocks[0].speed == 1.5F && !tracks[2].blocks[0].blend_ms,
                "a block track, speed given and blend not");
    ok &= check(timeline->file_rows.at(tracks[0].keys[1].id) == 1, "each row's place in the file by its id");
    ok &= check(timeline->object_of(tracks[0]) == "prop" && timeline->object_of(tracks[1]).empty(),
                "a track's object is its role's bind");
    ok &= check(!timeline->unsaved() && tracks[0].name() == "prop.position", "read, nothing unsaved");
    ok &=
        check(!loupe::editor::parse_timeline(R"({"keys": []})", {}, &why).has_value(), "a camera-form read is refused");
    return ok;
}

bool
set_tracks_undoes() {
    loupe::editor::Work work;
    loupe::editor::Timeline timeline;
    timeline.director = "director";
    timeline.tracks = {fixture_position()};
    timeline.saved = timeline.tracks;
    work.docs.timelines["director"] = timeline;
    std::vector<Track> after = timeline.tracks;
    size_t index = 0;
    after[0] = loupe::editor::with_key_at(after[0], 0.75F, {1, 3, 1}, &index);
    work.push(std::make_unique<loupe::editor::SetTracks>("director", timeline.tracks, after));
    bool ok = check(work.docs.timelines["director"].tracks == after && work.docs.timelines["director"].unsaved(),
                    "SetTracks applies, unsaved");
    ok &= check(work.undo() && !work.docs.timelines["director"].unsaved(), "undo puts the file's tracks back");
    ok &= check(work.redo() && work.docs.timelines["director"].tracks[0].keys.size() == 4, "redo the key again");
    return ok;
}

bool
speeds_match() {
    bool ok = check(loupe::editor::speed_to_match(6.0F, 3.0F, 1.0F) == 2.0F, "6 m in 3 s at 1 m/s plays at 2");
    ok &= check(!loupe::editor::speed_to_match(6.0F, 0.0F, 1.0F) && !loupe::editor::speed_to_match(6.0F, 3.0F, 0.0F),
                "none without a time or a ground speed");
    return ok;
}

} // namespace

int
main() {
    bool ok = samples_as_autana_plays();
    ok &= auto_tangents_as_keys_file();
    ok &= keys_here();
    ok &= parses_read_tracks();
    ok &= set_tracks_undoes();
    ok &= speeds_match();
    return ok ? 0 : 1;
}
