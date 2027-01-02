#include "editor/camera_path.hpp"

#include <algorithm>
#include <cmath>
#include <cstddef>
#include <format>

#include "editor/placement.hpp"

namespace loupe::editor {

namespace {

using Quat = std::array<double, 4>; // xyzw

constexpr size_t AXES = 3;
// The fewest keys a path has, as camera_keys.py requires.
constexpr size_t MIN_KEYS = 2;
// A view less level than this has no heading worth keeping.
constexpr float MIN_LEVEL = 1e-3F;

bool
finite(const Point& point) {
    return std::ranges::all_of(point, [](float value) { return std::isfinite(value); });
}

// Python reckons in double: so does the port of camera_keys.py.
double
wide(float value) {
    return static_cast<double>(value);
}

// camera_keys.py's look rotation: glTF xyzw with local -Z forward and world +Y up,
// in double as Python reckons it. None when look_at is the eye or straight
// above or below it.
std::optional<Quat>
look_rotation(const Point& eye, const Point& look_at) {
    const double fx = wide(look_at[0]) - wide(eye[0]), fy = wide(look_at[1]) - wide(eye[1]);
    const double fz = wide(look_at[2]) - wide(eye[2]);
    if ((fx * fx) + (fy * fy) + (fz * fz) == 0.0 || (fx == 0.0 && fz == 0.0)) {
        return std::nullopt;
    }
    // 0.0 - x, not -x: the keys files write whole numbers, and Python negates an integer 0 to +0, not -0,
    // so a key looking straight down -z turns by +pi as camera_keys.py turns it.
    const double yaw = std::atan2(0.0 - fx, 0.0 - fz);
    const double pitch = std::atan2(fy, std::hypot(fx, fz));
    const double sy = std::sin(yaw / 2), cy = std::cos(yaw / 2);
    const double sp = std::sin(pitch / 2), cp = std::cos(pitch / 2);
    return Quat{cy * sp, sy * cp, -sy * sp, cy * cp};
}

float
distance(const Point& a, const Point& b) {
    return std::hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

// How far from the eye look_at stands at `seconds`, between the keys either side.
float
reach_at(const std::vector<CameraKey>& keys, float seconds) {
    const auto next = std::ranges::upper_bound(keys, seconds, {}, &CameraKey::t);
    const CameraKey& b = next == keys.end() ? keys.back() : *next;
    const CameraKey& a = next == keys.begin() ? keys.front() : *(next - 1);
    const float span = b.t - a.t;
    const float share = span > 0.0F ? std::clamp((seconds - a.t) / span, 0.0F, 1.0F) : 0.0F;
    return distance(a.eye, a.look_at) + ((distance(b.eye, b.look_at) - distance(a.eye, a.look_at)) * share);
}

// Rounded as the handles round theirs.
Point
rounded_point(const Point& point) {
    return {rounded(point[0], UNIT_STEP), rounded(point[1], UNIT_STEP), rounded(point[2], UNIT_STEP)};
}

struct KeyFault {
    PathField field;
    const char* text;
};

std::optional<KeyFault>
key_fault(const CameraKey& key, const CameraKey* previous) {
    constexpr auto FINITE = "use finite values.";
    if (!std::isfinite(key.t)) {
        return KeyFault{.field = PathField::Time, .text = FINITE};
    }
    if (!finite(key.eye)) {
        return KeyFault{.field = PathField::Eye, .text = FINITE};
    }
    if (!finite(key.look_at)) {
        return KeyFault{.field = PathField::LookAt, .text = FINITE};
    }
    if (previous != nullptr ? key.t <= previous->t : key.t != 0.0F) {
        return KeyFault{.field = PathField::Time, .text = "times rise from zero."};
    }
    if (!look_rotation(key.eye, key.look_at)) {
        return KeyFault{.field = PathField::LookAt, .text = "aim off the eye's vertical."};
    }
    return std::nullopt;
}

} // namespace

bool
CameraPath::unsaved() const {
    return keys != saved;
}

bool
loops(const std::vector<CameraKey>& keys) {
    return keys.size() >= MIN_KEYS && keys.front().eye == keys.back().eye
           && keys.front().look_at == keys.back().look_at;
}

std::optional<std::string>
path_fault(const std::vector<CameraKey>& keys, std::optional<PathFaultAt>* at) {
    if (at != nullptr) {
        at->reset();
    }
    if (keys.size() < MIN_KEYS) {
        return "a path needs at least two keys";
    }
    if (keys.size() > MAX_CURVE_KEYS) {
        return std::format("a path holds at most {} keys", MAX_CURVE_KEYS);
    }
    for (size_t i = 0; i < keys.size(); i++) {
        if (const auto fault = key_fault(keys[i], i == 0 ? nullptr : &keys[i - 1])) {
            if (at != nullptr) {
                *at = PathFaultAt{.index = i, .field = fault->field};
            }
            return std::format("Key {}: {}", i, fault->text);
        }
    }
    return std::nullopt;
}

PathCurve
path_curve(const std::vector<CameraKey>& keys) {
    PathCurve curve;
    const size_t n = keys.size();
    const bool loop = loops(keys);
    Quat previous{};
    for (size_t i = 0; i < n; i++) {
        auto [before, after] = neighbours(i, n);
        double dt = wide(keys[after].t) - wide(keys[before].t);
        if (loop && (i == 0 || i == n - 1)) {
            before = n - 2;
            after = 1;
            dt = wide(keys[n - 1].t) - wide(keys[before].t) + wide(keys[after].t);
        }
        std::array<float, AXES> tangent{};
        for (size_t axis = 0; axis < AXES; axis++) {
            tangent[axis] = static_cast<float>((wide(keys[after].eye[axis]) - wide(keys[before].eye[axis])) / dt);
        }
        curve.translations.insert(curve.translations.end(), tangent.begin(), tangent.end());
        curve.translations.insert(curve.translations.end(), keys[i].eye.begin(), keys[i].eye.end());
        curve.translations.insert(curve.translations.end(), tangent.begin(), tangent.end());
        Quat q = look_rotation(keys[i].eye, keys[i].look_at).value_or(Quat{0, 0, 0, 1});
        // Each rotation on the side of the one before, so the slerp between them goes the short way.
        if (i > 0 && (q[0] * previous[0]) + (q[1] * previous[1]) + (q[2] * previous[2]) + (q[3] * previous[3]) < 0) {
            std::ranges::transform(q, q.begin(), [](double value) { return -value; });
        }
        previous = q;
        std::ranges::transform(q, std::back_inserter(curve.rotations),
                               [](double value) { return static_cast<float>(value); });
        curve.times.push_back(keys[i].t);
    }
    return curve;
}

float
path_end(const std::vector<CameraKey>& keys) {
    return keys.empty() ? 0.0F : keys.back().t;
}

uint32_t
lap_start_ms(const std::vector<CameraKey>& keys, uint32_t t_ms) {
    const auto end_ms = static_cast<uint32_t>(std::lround(path_end(keys) * static_cast<float>(MS_PER_S)));
    return end_ms == 0 ? 0 : t_ms / end_ms * end_ms;
}

float
clip_seconds(const std::vector<CameraKey>& keys, uint32_t t_ms) {
    if (path_end(keys) <= 0.0F) {
        return 0.0F;
    }
    return static_cast<float>(t_ms - lap_start_ms(keys, t_ms)) / static_cast<float>(MS_PER_S);
}

CameraKey
key_on(const PathCurve& curve, const std::vector<CameraKey>& keys, float seconds) {
    const transformf_t pose = pose_on(curve, seconds);
    const float reach = reach_at(keys, seconds);
    // glTF's camera looks down its local -Z.
    const vec3f_t forward = quatf_rotate(pose.rotation, vec3f_t{0.0F, 0.0F, -1.0F});
    CameraKey key;
    key.t = seconds;
    key.eye = {pose.position.x, pose.position.y, pose.position.z};
    key.look_at = {key.eye[0] + (forward.x * reach), key.eye[1] + (forward.y * reach),
                   key.eye[2] + (forward.z * reach)};
    return key;
}

std::vector<CameraKey>
with_key(const std::vector<CameraKey>& keys, size_t index, const CameraKey& key) {
    std::vector<CameraKey> out = keys;
    const bool loop = loops(keys);
    out[index].t = key.t;
    out[index].eye = key.eye;
    out[index].look_at = key.look_at;
    if (loop && (index == 0 || index == keys.size() - 1)) {
        CameraKey& other = out[index == 0 ? keys.size() - 1 : 0];
        other.eye = key.eye;
        other.look_at = key.look_at;
    }
    return out;
}

float
clamp_time(const std::vector<CameraKey>& keys, size_t index, float t) {
    if (index == 0) {
        return 0.0F;
    }
    const float earliest = keys[index - 1].t + TIME_STEP_S;
    float latest = index + 1 < keys.size() ? keys[index + 1].t - TIME_STEP_S : std::max(t, earliest);
    latest = std::max(latest, earliest);
    return rounded(std::clamp(t, earliest, latest), TIME_STEP_S);
}

std::optional<std::vector<CameraKey>>
with_key_added(const std::vector<CameraKey>& keys, float seconds, size_t* added) {
    if (keys.size() < MIN_KEYS) {
        return std::nullopt;
    }
    seconds = rounded(std::max(seconds, 0.0F), TIME_STEP_S);
    std::vector<CameraKey> out = keys;
    if (seconds >= keys.back().t) {
        // At the end, past it by its last spacing when the time asked is not past it.
        const float spacing = keys.back().t - keys[keys.size() - 2].t;
        CameraKey key = keys.back();
        key.t = seconds > keys.back().t + TIME_STEP_S ? seconds : rounded(keys.back().t + spacing, TIME_STEP_S);
        key.id = next_key_id();
        out.push_back(key);
        *added = out.size() - 1;
        return out;
    }
    const auto next = std::ranges::upper_bound(keys, seconds, {}, &CameraKey::t);
    const auto index = static_cast<size_t>(next - keys.begin());
    if (seconds - keys[index - 1].t < TIME_STEP_S / 2 || keys[index].t - seconds < TIME_STEP_S / 2) {
        return std::nullopt;
    }
    CameraKey key = key_on(path_curve(keys), keys, seconds);
    key.eye = rounded_point(key.eye);
    key.look_at = rounded_point(key.look_at);
    key.id = next_key_id();
    out.insert(out.begin() + static_cast<std::ptrdiff_t>(index), key);
    *added = index;
    return out;
}

std::optional<std::vector<CameraKey>>
with_view(const std::vector<CameraKey>& keys, const PathView& view, float seconds, std::optional<size_t> at,
          size_t* keyed, std::string* why) {
    if (std::hypot(view.forward[0], view.forward[2]) < MIN_LEVEL) {
        *why = "A path cannot look straight up or down.";
        return std::nullopt;
    }
    if (keys.size() < MIN_KEYS) {
        *why = "A path needs at least two keys.";
        return std::nullopt;
    }
    CameraKey key = at ? keys[*at] : CameraKey{.t = rounded(seconds, TIME_STEP_S), .id = next_key_id()};
    const float reach = at ? distance(key.eye, key.look_at) : reach_at(keys, seconds);
    key.eye = rounded_point(view.eye);
    key.look_at = rounded_point({view.eye[0] + (view.forward[0] * reach), view.eye[1] + (view.forward[1] * reach),
                                 view.eye[2] + (view.forward[2] * reach)});
    std::vector<CameraKey> out;
    if (at) {
        *keyed = *at;
        out = with_key(keys, *at, key);
    } else {
        out = keys;
        if (key.t > keys.back().t && loops(keys)) {
            out.back().t = rounded(key.t + keys.back().t - keys[keys.size() - 2].t, TIME_STEP_S);
        }
        const auto next = std::ranges::upper_bound(out, key.t, {}, &CameraKey::t);
        *keyed = static_cast<size_t>(next - out.begin());
        out.insert(next, key);
    }
    if (const std::optional<std::string> fault = path_fault(out)) {
        *why = *fault;
        return std::nullopt;
    }
    return out;
}

std::optional<std::string>
delete_refusal(const std::vector<CameraKey>& keys, size_t index) {
    if (index == 0) {
        return "the first key is where the path starts, at zero";
    }
    if (keys.size() <= MIN_KEYS) {
        return "a path keeps at least two keys";
    }
    return std::nullopt;
}

} // namespace loupe::editor
