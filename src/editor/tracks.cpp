#include "editor/tracks.hpp"

#include <algorithm>
#include <iterator>

#include "editor/keys_file.hpp"
#include "engine/autana.hpp"

namespace loupe::editor {

namespace {

bool
is_rotation(const Track& track) {
    return track.member() == "rotation" && track.width == 4;
}

quatf_t
quat(const std::array<float, 4>& q) {
    return {q[0], q[1], q[2], q[3]};
}

// Each key's sign as keys_file.py turns it: -1 for a rotation key on the
// other side of the one before it (as turned), the same turn the short way round.
std::vector<float>
signs(const Track& track) {
    std::vector<float> sign(track.keys.size(), 1.0F);
    if (!is_rotation(track)) {
        return sign;
    }
    for (size_t i = 1; i < track.keys.size(); i++) {
        const float dot = quatf_dot(quat(track.keys[i].v), quat(track.keys[i - 1].v)) * sign[i - 1];
        sign[i] = dot < 0.0F ? -1.0F : 1.0F;
    }
    return sign;
}

Value
scaled(const Value& value, float by) {
    Value out{};
    std::ranges::transform(value, out.begin(), [by](float c) { return c * by; });
    return out;
}

uint8_t
anim_interp(Interp interp) {
    switch (interp) {
        case Interp::Step: return ANIM_STEP;
        case Interp::Cubic: return ANIM_CUBIC;
        case Interp::Linear: break;
    }
    return ANIM_LINEAR;
}

} // namespace

std::string
Track::name() const {
    return track + (path.empty() ? "" : "/" + path) + "." + field;
}

std::string
Track::member() const {
    const size_t dot = field.find('.');
    return dot == std::string::npos ? field : field.substr(dot + 1);
}

bool
Timeline::unsaved() const {
    return tracks != saved;
}

std::string
Timeline::object_of(const Track& track) const {
    const auto bound = bind.find(track.track);
    if (bound == bind.end()) {
        return {};
    }
    return track.path.empty() ? bound->second : bound->second + "/" + track.path;
}

const Track*
Timeline::saved_as(const Track& track) const {
    const auto found = std::ranges::find(saved, track.name(), &Track::name);
    return found == saved.end() ? nullptr : &*found;
}

std::vector<Value>
auto_tangents(const Track& track) {
    const auto& keys = track.keys;
    std::vector<Value> tangents(keys.size(), Value{});
    if (keys.size() < 2) {
        return tangents;
    }
    const std::vector<float> sign = signs(track);
    for (size_t i = 0; i < keys.size(); i++) {
        const auto [before, after] = neighbours(i, keys.size());
        const float dt = keys[after].t - keys[before].t;
        for (size_t c = 0; c < track.width; c++) {
            const float slope = ((keys[after].v[c] * sign[after]) - (keys[before].v[c] * sign[before])) / dt;
            tangents[i][c] = slope * sign[i];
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
    auto& keys = keyed.keys;
    const auto at = std::ranges::lower_bound(keys, t, {}, &TrackKey::t);
    *index = static_cast<size_t>(std::distance(keys.begin(), at));
    if (at != keys.end() && at->t == t) {
        at->v = v;
        return keyed;
    }
    TrackKey key;
    key.t = t;
    key.v = v;
    key.id = next_key_id();
    keys.insert(at, key);
    if (keyed.tangents) {
        const std::vector<Value> tangents = auto_tangents(keyed);
        keys[*index].in = tangents[*index];
        keys[*index].out = tangents[*index];
    }
    return keyed;
}

Curve::Curve(const Track& track)
    : width_(track.width), interp_(anim_interp(track.interp)), quaternion_(is_rotation(track)) {
    const auto& keys = track.keys;
    const bool cubic = track.interp == Interp::Cubic;
    const std::vector<float> sign = signs(track);
    const std::vector<Value> autos = cubic && !track.tangents ? auto_tangents(track) : std::vector<Value>{};
    const auto put = [this](const Value& row, float by) {
        const Value turned = scaled(row, by);
        rows_.insert(rows_.end(), turned.begin(), turned.begin() + width_);
    };
    for (size_t i = 0; i < keys.size(); i++) {
        times_.push_back(keys[i].t);
        if (cubic) {
            put(track.tangents ? keys[i].in : autos[i], sign[i]);
        }
        put(keys[i].v, sign[i]);
        if (cubic) {
            put(track.tangents ? keys[i].out : autos[i], sign[i]);
        }
    }
}

Value
Curve::at(float t) const {
    Value out{};
    if (times_.empty()) {
        return out;
    }
    const anim_track_t view = {.times = times_.data(),
                               .values = rows_.data(),
                               .count = static_cast<uint16_t>(times_.size()),
                               .width = width_,
                               .interp = interp_,
                               .quaternion = static_cast<uint8_t>(quaternion_ ? 1 : 0)};
    std::array<float, ANIM_WIDTH_MAX> sampled{};
    any_engine().anim_track_sample(&view, t, sampled.data());
    std::copy_n(sampled.begin(), out.size(), out.begin());
    return out;
}

Value
with_offset(const Track& track, const Value& value) {
    if (!track.offset) {
        return value;
    }
    const quatf_t turn = quat(track.offset->rotation);
    if (track.member() == "rotation") {
        const quatf_t q = quatf_mul(turn, quat(value));
        return {q.x, q.y, q.z, q.w};
    }
    const auto& by = track.offset->position;
    const vec3f_t p = quatf_rotate(turn, vec3f_t{value[0], value[1], value[2]});
    return {p.x + by[0], p.y + by[1], p.z + by[2], 0.0F};
}

Value
without_offset(const Track& track, const Value& local) {
    if (!track.offset) {
        return local;
    }
    const quatf_t back = quatf_conjugate(quat(track.offset->rotation));
    if (track.member() == "rotation") {
        const quatf_t q = quatf_mul(back, quat(local));
        return {q.x, q.y, q.z, q.w};
    }
    const auto& by = track.offset->position;
    const vec3f_t p = quatf_rotate(back, vec3f_t{local[0] - by[0], local[1] - by[1], local[2] - by[2]});
    return {p.x, p.y, p.z, 0.0F};
}

} // namespace loupe::editor
