// A step's checks: comparisons over what the window shows, each a map of one
// loupe.FIELD (its value unused) and one comparison, such as
// {loupe.frames: ~, gt: "30"}; and a recipe's ${NAME}s, given on the command line.
#pragma once

#include <map>
#include <optional>
#include <string>

#include <nlohmann/json.hpp>

#include "window/observed.hpp"

namespace loupe::storyboard {

// The key a step's checks are under.
constexpr const char CHECK_KEY[] = "check";

// What the last hold or drag did to the camera: where the shown frame's
// camera stood and looked as its measure began and as it ended, and over how
// long a key was held or how far it dragged, each 0 when it did not.
struct StepMotion {
    std::optional<vec3f_t> eye{}, forward{}, end_eye{}, end_forward{};
    double held_s = 0.0, dragged_px = 0.0;
    int held_samples = 0;
};

// `value` as a number: itself, or a string that is one whole; none for anything else.
std::optional<double> number_of(const nlohmann::json& value);
// The same spelling for keep and comparisons: lists joined by a space.
std::string text_of(const nlohmann::json& value);

// Why `checks`, a list of checks, cannot be checked; none when it can.
std::optional<std::string> check_refused(const nlohmann::json& checks);
// `observed` as a map of field to value, the fields a check names, with
// those of the camera's move since `motion` began.
nlohmann::json observed_fields(const Observed& observed, const StepMotion& motion = {});
// Whether every check in `checks` holds over `observed`'s fields; when one
// does not, `why` says which and what was seen. A number compares as a
// number; text by eq, ne and match (a regular expression found anywhere in
// it); a list as its items joined by a space. `near: [WANTED, TOLERANCE]`
// holds a number within TOLERANCE times WANTED of WANTED.
bool checks_hold(const Observed& observed, const nlohmann::json& checks, std::string* why,
                 const StepMotion& motion = {});
// `value` with each ${NAME} in its strings replaced by `names`' NAME; none,
// with `why` set, for a name not given.
std::optional<nlohmann::json> substituted(const nlohmann::json& value, const std::map<std::string, std::string>& names,
                                          std::string* why);

} // namespace loupe::storyboard
