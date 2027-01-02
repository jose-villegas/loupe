#include "storyboard/check.hpp"

#include <algorithm>
#include <array>
#include <charconv>
#include <cmath>
#include <format>
#include <numbers>
#include <regex>
#include <string_view>
#include <system_error>
#include <vector>

#include "paths.hpp"
#include "storyboard/recipe.hpp"

namespace loupe::storyboard {

namespace {

constexpr std::array<std::string_view, 8> OPS = {"eq", "ne", "lt", "le", "gt", "ge", "match", "near"};
// near's value: the number wanted and the share of it the seen may be off by;
// for a list, the list wanted, each element within the share of its largest.
constexpr const char NEAR_FORM[] = "near: [WANTED, TOLERANCE], such as [20, 0.01] or [[0, 2, 0], 0.01]";

// One check's field (without loupe.) and comparison; empty when it has not
// exactly one of each, or the field is not loupe.'s.
struct Parts {
    std::string field, op;
    nlohmann::json value;
};

Parts
parts(const nlohmann::json& check) {
    Parts found;
    if (!check.is_object() || check.size() != 2) {
        return {};
    }
    for (const auto& [key, value] : check.items()) {
        if (std::ranges::find(OPS, key) != OPS.end()) {
            found.op = key;
            found.value = value;
        } else if (key.starts_with(LOUPE_KEY_PREFIX) && key.size() > sizeof LOUPE_KEY_PREFIX - 1) {
            found.field = key.substr(sizeof LOUPE_KEY_PREFIX - 1);
        }
    }
    return found.field.empty() || found.op.empty() ? Parts{} : found;
}

} // namespace

std::string
text_of(const nlohmann::json& value) {
    if (value.is_string()) {
        return value.get<std::string>();
    }
    if (value.is_array()) {
        std::string joined;
        for (const nlohmann::json& item : value) {
            joined += (joined.empty() ? "" : " ") + text_of(item);
        }
        return joined;
    }
    return value.dump();
}

namespace {

template <typename T>
bool
compare(const std::string& op, const T& seen, const T& wanted) {
    if (op == "eq") {
        return seen == wanted;
    }
    if (op == "ne") {
        return seen != wanted;
    }
    if (op == "lt") {
        return seen < wanted;
    }
    if (op == "le") {
        return seen <= wanted;
    }
    if (op == "gt") {
        return seen > wanted;
    }
    return seen >= wanted;
}

// Whether the list `seen` is element by element within `tolerance` of the
// share of the largest of `wanted`; none when either holds a non-number or their sizes differ.
std::optional<bool>
is_near_list(const nlohmann::json& seen, const nlohmann::json& wanted, double tolerance) {
    if (!seen.is_array() || seen.size() != wanted.size()) {
        return std::nullopt;
    }
    std::vector<double> want;
    std::vector<double> got;
    for (size_t i = 0; i < seen.size(); i++) {
        const std::optional<double> w = number_of(wanted[i]);
        const std::optional<double> a = seen[i].is_number() ? number_of(seen[i]) : std::nullopt;
        if (!w || !a) {
            return std::nullopt;
        }
        want.push_back(*w);
        got.push_back(*a);
    }
    double largest = 0.0;
    for (const double w : want) {
        largest = std::max(largest, std::abs(w));
    }
    for (size_t i = 0; i < want.size(); i++) {
        if (std::abs(got[i] - want[i]) > tolerance * largest) {
            return false;
        }
    }
    return true;
}

// Whether `seen` is within the tolerance of what `check` wants, a number or
// a list (is_near_list); none when either is not one, or its value not [WANTED, TOLERANCE].
std::optional<bool>
is_near(const nlohmann::json& seen, const Parts& check) {
    const nlohmann::json& near = check.value;
    const bool pair = near.is_array() && near.size() == 2;
    if (pair && near[0].is_array()) {
        const std::optional<double> tolerance = number_of(near[1]);
        return tolerance ? is_near_list(seen, near[0], *tolerance) : std::nullopt;
    }
    const std::optional<double> a = seen.is_number() ? number_of(seen) : std::nullopt;
    const std::optional<double> wanted = pair ? number_of(near[0]) : std::nullopt;
    const std::optional<double> tolerance = pair ? number_of(near[1]) : std::nullopt;
    if (!a || !wanted || !tolerance) {
        return std::nullopt;
    }
    return std::abs(*a - *wanted) <= *tolerance * std::abs(*wanted);
}

bool
holds(const nlohmann::json& observed, const Parts& check, std::string* why) {
    if (!observed.contains(check.field)) {
        *why = std::format("nothing observed is called loupe.{}", check.field);
        return false;
    }
    const nlohmann::json& seen = observed[check.field];
    const std::string seen_text = text_of(seen);
    const std::string wanted_text = text_of(check.value);
    bool ok = false;
    if (check.op == "near") {
        const std::optional<bool> near = is_near(seen, check);
        if (!near) {
            *why = std::format("loupe.{} is \"{}\", not a number near [{}]: {}", check.field, seen_text, wanted_text,
                               NEAR_FORM);
            return false;
        }
        ok = *near;
    } else if (check.op == "match") {
        ok = std::regex_search(seen_text, std::regex(wanted_text));
    } else if (const auto a = number_of(seen), b = number_of(check.value); seen.is_number() && a && b) {
        ok = compare(check.op, *a, *b);
    } else if (check.op == "eq" || check.op == "ne") {
        ok = compare(check.op, seen_text, wanted_text);
    } else {
        *why = std::format("loupe.{} is \"{}\", not a number to compare {} {}", check.field, seen_text, check.op,
                           wanted_text);
        return false;
    }
    if (!ok) {
        *why = std::format("loupe.{} is \"{}\", not {} \"{}\"", check.field, seen_text, check.op, wanted_text);
    }
    return ok;
}

// A time in seconds, or null before it is known: a check on it fails.
nlohmann::json
seconds(const std::optional<double>& value) {
    return value ? nlohmann::json(*value) : nlohmann::json();
}

// A length or angle, or null when it cannot be known: a check on it fails.
nlohmann::json
known(const std::optional<double>& value) {
    return value && std::isfinite(*value) ? nlohmann::json(*value) : nlohmann::json();
}

// The turn from `before` to `after`, both unit forwards: the heading's change
// about the world's up, the shorter way round, plus the pitch's.
double
turn(vec3f_t before, vec3f_t after) {
    const double yaw =
        std::remainder(std::atan2(after.x, after.z) - std::atan2(before.x, before.z), 2.0 * std::numbers::pi);
    const auto pitch = [](vec3f_t forward) { return std::asin(std::clamp(static_cast<double>(forward.y), -1.0, 1.0)); };
    return std::abs(yaw) + std::abs(pitch(after) - pitch(before));
}

// The camera's move over `motion`: how far it went as a share
// of the scene's diagonal and how far it turned, and from those, the seconds
// that pace would take to cross the scene and the turn per pixel of drag.
void
add_motion(const Observed& observed, const StepMotion& motion, nlohmann::json& fields) {
    std::optional<double> moved, turned;
    if (motion.eye && motion.end_eye && observed.scene_diagonal > 0.0) {
        moved = static_cast<double>(vec3f_length(vec3f_sub(*motion.end_eye, *motion.eye))) / observed.scene_diagonal;
    }
    if (motion.forward && motion.end_forward) {
        turned = turn(*motion.forward, *motion.end_forward);
    }
    fields["moved_diag"] = known(moved);
    fields["held_samples"] = motion.held_samples;
    fields["turned_rad"] = known(turned);
    fields["crossing_s"] =
        known(moved && *moved > 0.0 && motion.held_s > 0.0 ? std::optional(motion.held_s / *moved) : std::nullopt);
    fields["turn_rad_per_px"] =
        known(turned && motion.dragged_px > 0.0 ? std::optional(*turned / motion.dragged_px) : std::nullopt);
}

} // namespace

std::optional<double>
number_of(const nlohmann::json& value) {
    if (value.is_number()) {
        return value.get<double>();
    }
    if (!value.is_string()) {
        return std::nullopt;
    }
    const std::string& text = value.get_ref<const std::string&>();
    double parsed = 0.0;
    const auto [end, error] = std::from_chars(text.data(), text.data() + text.size(), parsed);
    return error == std::errc() && end == text.data() + text.size() ? std::optional(parsed) : std::nullopt;
}

std::optional<std::string>
check_refused(const nlohmann::json& checks) {
    if (!checks.is_array() || checks.empty()) {
        return "a check is a list, such as [{loupe.frames: ~, gt: 30}]";
    }
    for (const nlohmann::json& check : checks) {
        const Parts found = parts(check);
        if (found.field.empty()) {
            return std::format("a check is one loupe.FIELD and one of eq ne lt le gt ge match near: {}", check.dump());
        }
        if (found.op == "near" && (!found.value.is_array() || found.value.size() != 2)) {
            return std::format("{}: {}", NEAR_FORM, check.dump());
        }
        // A pattern with a ${NAME} compiles once the run has put its value in.
        if (found.op == "match" && text_of(found.value).find("${") == std::string::npos) {
            try {
                (void)std::regex(text_of(found.value));
            } catch (const std::regex_error& error) {
                return std::format("match {}: {}", text_of(found.value), error.what());
            }
        }
    }
    return std::nullopt;
}

nlohmann::json
observed_fields(const Observed& observed, const StepMotion& motion) {
    nlohmann::json fields = {
        {"screen", observed.screen},
        {"refusal", observed.refusal},
        {"panels", observed.panels},
        {"packages", observed.packages},
        {"packages_selected", observed.packages_selected},
        {"packages_status", observed.packages_status},
        {"packages_busy", observed.packages_busy},
        {"packages_from", observed.packages_from},
        {"packages_head", observed.packages_head},
        {"packages_add", observed.packages_add},
        {"packages_refs", observed.packages_refs},
        {"packages_notice", observed.packages_notice},
        {"autana_question", observed.autana_question},
        {"refreshed", observed.refreshed},
        {"project_checkout", observed.project_checkout},
        {"tool_checkout", observed.tool_checkout},
        {"packages_use", observed.packages_use},
        {"project_file", observed.project_file},
        {"project_selected", observed.project_selected},
        {"demos", observed.demos},
        {"demos_edited", observed.demos_edited},
        {"imports", observed.imports},
        {"import_read", observed.import_read},
        {"probes", observed.probes},
        {"debug_view", observed.debug_view},
        {"ready_made", observed.ready_made},
        {"scene_opens", observed.scene_opens},
        {"unsaved", observed.unsaved},
        {"scene_saving", observed.scene_saving},
        {"quit", observed.quit},
        {"save_status", observed.save_status},
        {"outliner_why", observed.outliner_why},
        {"opening", observed.opening},
        {"ticks", observed.ticks},
        {"boards", observed.boards},
        {"busy", observed.busy},
        {"phase", observed.phase},
        {"frames", observed.frames},
        {"frame_age_s", observed.frame_age_s},
        {"saving", observed.saving},
        {"saved_frames", observed.saved_frames},
        {"recording", utf8(observed.recording)},
        {"recording_bytes", observed.recording_bytes},
        {"listed_s", seconds(observed.listed_s)},
        {"ready_s", seconds(observed.ready_s)},
        {"autana_s", seconds(observed.autana_s)},
        {"linked_s", seconds(observed.linked_s)},
        {"reading_s", seconds(observed.reading_s)},
        {"shown_s", seconds(observed.shown_s)},
        {"view_to_frame_s", seconds(observed.view_to_frame_s)},
        {"fps", observed.fps},
        {"latency_ms", observed.latency_ms},
        {"stall_limit_s", observed.stall_limit_s},
        {"stalled", observed.stalled},
        {"since_press", observed.since_press},
        {"drawn", observed.drawn},
        {"checks_same", observed.checks_same},
        {"checks_differ", observed.checks_differ},
        {"pack_s", seconds(observed.pack_s)},
        {"first_frame_s", seconds(observed.first_frame_s)},
        {"fly_speed", observed.fly_speed},
        {"draw_ms", observed.draw_ms},
        {"frame_current", observed.frame_current},
        {"frame_stale", observed.frame_stale},
        {"frame_visible", known(observed.frame_visible)},
        {"source_objects", observed.source_objects},
        {"source_triangles", observed.source_triangles},
        {"source_images_missing", observed.source_images_missing},
        {"source_up", observed.source_up},
        {"source_selected", observed.source_selected},
        {"compare", observed.compare},
        {"compare_why", observed.compare_why},
        {"source_fetch", observed.source_fetch},
        {"compare_parts", observed.compare_parts},
        {"compare_left_out", observed.compare_left_out},
        {"scene_left_out", observed.scene_left_out},
        {"scene_ready", observed.scene_ready},
        {"scene_samples", observed.scene_samples},
        {"compare_samples", observed.compare_samples},
        {"scene_eye_z", observed.scene_eye_z},
        {"scene_selected", observed.scene_selected},
        {"camera", observed.camera},
        {"textures", observed.textures},
        {"tool", observed.tool},
        {"local_axes", observed.local_axes},
        {"marks", observed.marks},
        {"origin", observed.origin},
        {"toolbox_over_picture", observed.toolbox_over_picture},
        {"camera_view", observed.camera_view},
        {"camera_view_ms", observed.camera_view_ms},
        {"shot_status", observed.shot_status},
        {"compare_matched", observed.compare_matched},
        {"eye", observed.eye ? nlohmann::json{observed.eye->x, observed.eye->y, observed.eye->z} : nlohmann::json()},
        {"track", observed.track},
        {"track_keys", observed.track_keys},
        {"director_ms", observed.director_ms},
        {"director_playing", observed.director_playing},
        {"key_ms", observed.key_ms},
        {"key_v", observed.key_v},
        {"curve_v", observed.curve_v},
        {"track_error", known(observed.track_error)},
        {"not_played", observed.not_played},
        {"playhead_ms", known(observed.playhead_ms)},
        {"key_marks_ms", observed.key_marks_ms},
        {"block_marks_ms", observed.block_marks_ms},
        {"block_clips", observed.block_clips},
        {"curve_key_ms", known(observed.curve_key_ms)},
        {"curve_playhead_ms", known(observed.curve_playhead_ms)}};
    add_motion(observed, motion, fields);
    return fields;
}

bool
checks_hold(const Observed& observed, const nlohmann::json& checks, std::string* why, const StepMotion& motion) {
    if (const std::optional<std::string> refused = check_refused(checks)) {
        *why = *refused;
        return false;
    }
    const nlohmann::json fields = observed_fields(observed, motion);
    return std::ranges::all_of(checks, [&](const nlohmann::json& check) { return holds(fields, parts(check), why); });
}

std::optional<nlohmann::json>
substituted(const nlohmann::json& value, const std::map<std::string, std::string>& names, std::string* why) {
    if (value.is_string()) {
        std::string text = value.get<std::string>();
        for (size_t at = text.find("${"); at != std::string::npos; at = text.find("${", at)) {
            const size_t end = text.find('}', at);
            const std::string name = end == std::string::npos ? "" : text.substr(at + 2, end - at - 2);
            const auto given = names.find(name);
            if (given == names.end()) {
                *why = std::format("no ${{{}}} given: pass --set {}=VALUE", name, name);
                return std::nullopt;
            }
            text.replace(at, end - at + 1, given->second);
            at += given->second.size();
        }
        return text;
    }
    if (!value.is_structured()) {
        return value;
    }
    nlohmann::json out = value;
    for (auto& [key, item] : out.items()) {
        std::optional<nlohmann::json> replaced = substituted(item, names, why);
        if (!replaced) {
            return std::nullopt;
        }
        item = std::move(*replaced);
    }
    return out;
}

} // namespace loupe::storyboard
