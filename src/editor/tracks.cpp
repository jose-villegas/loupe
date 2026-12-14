#include "editor/tracks.hpp"

#include <algorithm>
#include <cmath>
#include <iterator>

#include "editor/camera_path.hpp"

namespace loupe::editor {

namespace {

// q's conjugate turning `v`: the inverse of a unit quaternion's rotation.
std::array<float, 3>
unrotate(const std::array<float, 4>& q, const std::array<float, 3>& v) {
    const std::array<float, 3> u{-q[0], -q[1], -q[2]};
    const float w = q[3];
    const std::array<float, 3> uv{u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]};
    const std::array<float, 3> uuv{u[1] * uv[2] - u[2] * uv[1], u[2] * uv[0] - u[0] * uv[2],
                                   u[0] * uv[1] - u[1] * uv[0]};
    return {v[0] + 2.0F * (w * uv[0] + uuv[0]), v[1] + 2.0F * (w * uv[1] + uuv[1]), v[2] + 2.0F * (w * uv[2] + uuv[2])};
}

// a * b, xyzw.
std::array<float, 4>
qmul(const std::array<float, 4>& a, const std::array<float, 4>& b) {
    return {
        a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
        a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]};
}

// q turning `v`.
std::array<float, 3>
rotate(const std::array<float, 4>& q, const std::array<float, 3>& v) {
    return unrotate({-q[0], -q[1], -q[2], q[3]}, v);
}

Value
normalized(Value q) {
    const float length = std::sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]);
    if (length > 0.0F) {
        for (float& c : q) {
            c /= length;
        }
    }
    return q;
}

bool
is_rotation(const Track& track) {
    return track.field == "rotation" && track.width == 4;
}

// anim_track.c's slerp: the shorter way round, linear when the two are close.
Value
slerp(const Value& a, Value b, float s) {
    float dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
    if (dot < 0.0F) {
        dot = -dot;
        for (float& c : b) {
            c = -c;
        }
    }
    constexpr float CLOSE = 0.9995F;
    Value out{};
    if (dot > CLOSE) {
        for (size_t c = 0; c < out.size(); c++) {
            out[c] = a[c] + (b[c] - a[c]) * s;
        }
        return normalized(out);
    }
    const float theta = std::acos(dot);
    const float wa = std::sin((1.0F - s) * theta) / std::sin(theta);
    const float wb = std::sin(s * theta) / std::sin(theta);
    for (size_t c = 0; c < out.size(); c++) {
        out[c] = wa * a[c] + wb * b[c];
    }
    return out;
}

// From key a to key b, `s` of the way.
Value
linear(const Track& track, const TrackKey& a, const TrackKey& b, float s) {
    if (is_rotation(track)) {
        return slerp(a.v, b.v, s);
    }
    Value out{};
    for (size_t c = 0; c < track.width; c++) {
        out[c] = a.v[c] + ((b.v[c] - a.v[c]) * s);
    }
    return out;
}

// One cubic span: from key a, leaving by `out`, to key b, arriving by `in`;
// `s` of the way through its `dt` seconds.
struct Span {
    const TrackKey &a, &b;
    const Value &out, &in;
    float s, dt;
};

// anim_track.c's hermite: the basis on the values and the time-scaled tangents, a rotation normalized.
Value
hermite(const Track& track, const Span& span) {
    const float s = span.s;
    const float s2 = s * s;
    const float s3 = s2 * s;
    const float h00 = (2.0F * s3) - (3.0F * s2) + 1.0F;
    const float h10 = (s3 - (2.0F * s2) + s) * span.dt;
    const float h01 = (-2.0F * s3) + (3.0F * s2);
    const float h11 = (s3 - s2) * span.dt;
    Value out{};
    for (size_t c = 0; c < track.width; c++) {
        out[c] = (h00 * span.a.v[c]) + (h10 * span.out[c]) + (h01 * span.b.v[c]) + (h11 * span.in[c]);
    }
    return is_rotation(track) ? normalized(out) : out;
}

} // namespace

std::string
Track::name() const {
    return track + (path.empty() ? "" : "/" + path) + "." + field;
}

bool
Timeline::unsaved() const {
    return tracks != saved;
}

const Track*
Timeline::find(const std::string& name) const {
    const auto found = std::ranges::find_if(tracks, [&](const Track& track) { return track.name() == name; });
    return found == tracks.end() ? nullptr : &*found;
}

std::string
Timeline::object_of(const Track& track) const {
    const auto bound = bind.find(track.track);
    if (bound == bind.end()) {
        return {};
    }
    return track.path.empty() ? bound->second : bound->second + "/" + track.path;
}

float
on_ms(float t) {
    return std::round(t * static_cast<float>(KEY_MS_PER_S)) / static_cast<float>(KEY_MS_PER_S);
}

std::vector<Value>
auto_tangents(const Track& track) {
    const auto& keys = track.keys;
    std::vector<Value> tangents(keys.size(), Value{});
    if (keys.size() < 2) {
        return tangents;
    }
    for (size_t i = 0; i < keys.size(); i++) {
        const size_t before = i == 0 ? 0 : i - 1;
        const size_t after = std::min(keys.size() - 1, i + 1);
        const float dt = keys[after].t - keys[before].t;
        for (size_t c = 0; c < track.width; c++) {
            tangents[i][c] = (keys[after].v[c] - keys[before].v[c]) / dt;
        }
    }
    return tangents;
}

Track
with_free_tangents(const Track& track) {
    if (track.tangents) {
        return track;
    }
    Track free = track;
    const std::vector<Value> tangents = auto_tangents(track);
    for (size_t i = 0; i < free.keys.size(); i++) {
        free.keys[i].in = tangents[i];
        free.keys[i].out = tangents[i];
    }
    free.tangents = true;
    return free;
}

Track
with_key_at(const Track& track, float t, const Value& v, size_t* index) {
    Track keyed = track;
    t = on_ms(t);
    auto& keys = keyed.keys;
    const auto at = std::ranges::find_if(keys, [&](const TrackKey& key) { return on_ms(key.t) >= t; });
    if (at != keys.end() && on_ms(at->t) == t) {
        at->v = v;
        *index = static_cast<size_t>(std::distance(keys.begin(), at));
        return keyed;
    }
    TrackKey key;
    key.t = t;
    key.v = v;
    key.id = next_key_id();
    *index = static_cast<size_t>(std::distance(keys.begin(), at));
    keys.insert(at, key);
    if (keyed.tangents) {
        const std::vector<Value> tangents = auto_tangents(keyed);
        keys[*index].in = tangents[*index];
        keys[*index].out = tangents[*index];
    }
    return keyed;
}

Value
without_offset(const Track& track, const Value& local) {
    if (!track.offset) {
        return local;
    }
    const Offset& offset = *track.offset;
    if (track.field == "rotation") {
        const std::array<float, 4> inverse{-offset.rotation[0], -offset.rotation[1], -offset.rotation[2],
                                           offset.rotation[3]};
        return qmul(inverse, {local[0], local[1], local[2], local[3]});
    }
    const std::array<float, 3> moved{local[0] - offset.position[0], local[1] - offset.position[1],
                                     local[2] - offset.position[2]};
    const std::array<float, 3> authored = unrotate(offset.rotation, moved);
    return {authored[0], authored[1], authored[2], 0.0F};
}

Value
sample(const Track& track, float t) {
    const auto& keys = track.keys;
    if (keys.empty()) {
        return {};
    }
    const auto held = [&](const TrackKey& key) { return is_rotation(track) ? normalized(key.v) : key.v; };
    if (keys.size() == 1 || t <= keys.front().t) {
        return held(keys.front());
    }
    if (t >= keys.back().t) {
        return held(keys.back());
    }
    const auto after = std::ranges::upper_bound(keys, t, {}, &TrackKey::t);
    const size_t lo = static_cast<size_t>(std::distance(keys.begin(), after)) - 1;
    const TrackKey& a = keys[lo];
    const TrackKey& b = keys[lo + 1];
    const float dt = b.t - a.t;
    const float s = (t - a.t) / dt;
    if (track.interp == Interp::Step) {
        return held(a);
    }
    if (track.interp == Interp::Linear) {
        return linear(track, a, b, s);
    }
    const std::vector<Value> autos = track.tangents ? std::vector<Value>{} : auto_tangents(track);
    return hermite(track, {.a = a,
                           .b = b,
                           .out = track.tangents ? a.out : autos[lo],
                           .in = track.tangents ? b.in : autos[lo + 1],
                           .s = s,
                           .dt = dt});
}

Value
with_offset(const Track& track, const Value& value) {
    if (!track.offset) {
        return value;
    }
    const Offset& offset = *track.offset;
    if (track.field == "rotation") {
        return qmul(offset.rotation, {value[0], value[1], value[2], value[3]});
    }
    const std::array<float, 3> turned = rotate(offset.rotation, {value[0], value[1], value[2]});
    return {turned[0] + offset.position[0], turned[1] + offset.position[1], turned[2] + offset.position[2], 0.0F};
}

std::optional<float>
speed_to_match(float path_m, float seconds, float ground_mps) {
    if (seconds <= 0.0F || ground_mps <= 0.0F) {
        return std::nullopt;
    }
    return path_m / seconds / ground_mps;
}

} // namespace loupe::editor
