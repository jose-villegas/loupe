// A camera flown in Loupe keeps the frame history the engine keeps for one on
// its clip, unless it jumped. Paused, a frame flown elsewhere is at once what
// playing on from there shows. Played, a path flown draws byte for byte the
// frames of the same path in the scene, opened on it or rewound to its start.
//
//   flight_test flight.apak OUT.bmp
#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <iterator>
#include <map>
#include <memory>
#include <optional>
#include <span>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "frames_fixture.hpp"

namespace {

constexpr const char TEST[] = "flight_test";
constexpr const char CAMERA[] = "camera";
constexpr uint32_t DT_MS = 100;
constexpr int PLAYED = 120;
// Frames paused at, and those whose places on the path they are flown to.
constexpr int PAUSED[] = {41, 43};
constexpr int FLOWN_TO[] = {5, 70, 115};
// More frames than the engine spreads its level picks over.
constexpr int PLAYED_ON = 8;

constexpr loupe::test::Checks check{TEST};

// A constant camera path.
loupe::Frames::PoseAt
still(const transformf_t& pose) {
    return [pose](uint32_t /*t_ms*/) { return pose; };
}

// Pauses `options`' scene through `camera`, drawn under `view`, and flies it down the path `stood` holds.
bool
paused_flights(loupe::Options options, const std::string& camera, const std::string& view,
               const std::map<uint32_t, transformf_t>& stood) {
    // A held view refines over later frames whatever its levels are: off, so only the levels can change it.
    options.render.sets = {"render.settle.frame_us=0"};
    options.render.camera = camera;
    const std::unique_ptr<loupe::Frames> frames = loupe::test::open_or_report(TEST, options);
    if (frames == nullptr) {
        return false;
    }
    frames->keep_checkpoints(SIZE_MAX);
    bool ok = true;
    while (frames->index() < PAUSED[0]) {
        ok &= frames->step(DT_MS);
    }
    // Picked on the paused frame, as the picker does it.
    const std::vector<loupe::DebugView> views = loupe::debug_views();
    const auto picked = std::ranges::find(views, view, &loupe::DebugView::name);
    if (!check(picked != views.end() && frames->set_view(picked->id), view + " is a view to pick")) {
        return false;
    }
    const std::string through = view + ", " + camera + " paused at frame ";
    for (const int at : PAUSED) {
        ok &= frames->land(camera) && frames->seek(at);
        for (const int to : FLOWN_TO) {
            const std::string flight =
                through + std::to_string(at) + ", flown to frame " + std::to_string(to) + "'s view: ";
            // The first pose holds the state later ones are redrawn from: taken off, then flown.
            ok &= frames->fly(camera, still(stood.at(frames->time_ms(at))));
            const std::vector<uint8_t> was = loupe::test::pixels(*frames);
            ok &= frames->fly(camera, still(stood.at(frames->time_ms(to))));
            const std::vector<uint8_t> paused = loupe::test::pixels(*frames);
            ok &= check(paused != was, flight + "another picture");
            for (int i = 0; i < PLAYED_ON; i++) {
                ok &= frames->step(DT_MS);
            }
            const std::vector<uint8_t> played = loupe::test::pixels(*frames);
            loupe::test::say_differs(TEST, paused, played, frames->frame().stride);
            ok &= check(played == paused, flight + "played on, the same picture");
            ok &= frames->seek(at);
        }
    }
    ok &= check(frames->view() == picked->id, view + " stays picked while flying");
    return frames->close() && ok;
}

// The frames of `options`' scene flown on `path` from the start: opened on it, or, `rewound`, played on the clip,
// paused, flown about and only then given the path and taken back to the first frame a seek reaches.
std::optional<loupe::test::Straight>
played(const loupe::Options& options, const loupe::Frames::PoseAt& path, bool rewound) {
    const std::unique_ptr<loupe::Frames> frames = loupe::test::open_or_report(TEST, options);
    if (frames == nullptr) {
        return std::nullopt;
    }
    frames->keep_checkpoints(SIZE_MAX);
    loupe::test::Straight straight;
    bool ok = true;
    if (rewound) {
        ok &= loupe::test::step_straight(*frames, PAUSED[0], {}, &straight);
        ok &= frames->fly(CAMERA, still(path(0))) && frames->fly(CAMERA, still(path(PLAYED * DT_MS)));
        ok &= frames->fly(CAMERA, path) && frames->seek(loupe::Frames::FIRST_SEEKABLE);
        straight = {{loupe::Frames::FIRST_SEEKABLE, loupe::test::pixels(*frames)}};
    } else {
        ok &= frames->fly(CAMERA, path);
    }
    ok &= loupe::test::step_straight(*frames, PLAYED, {}, &straight);
    return frames->close() && ok ? std::optional(std::move(straight)) : std::nullopt;
}

// The frames after the first a seek reaches, `path` given to a camera flown about while paused there: each place it
// was flown to took one engine frame to draw.
std::optional<loupe::test::Straight>
played_on_from_start(const loupe::Options& options, const loupe::Frames::PoseAt& path) {
    const std::unique_ptr<loupe::Frames> frames = loupe::test::open_or_report(TEST, options);
    if (frames == nullptr) {
        return std::nullopt;
    }
    frames->keep_checkpoints(SIZE_MAX);
    loupe::test::Straight straight;
    bool ok = loupe::test::step_straight(*frames, loupe::Frames::FIRST_SEEKABLE + 1, {}, &straight);
    straight.clear();
    for (const int to : FLOWN_TO) {
        const int64_t before = frames->drawn();
        ok &= frames->fly(CAMERA, still(path(static_cast<uint32_t>(to) * DT_MS)));
        const int64_t draws = frames->drawn() - before;
        ok &= check(draws == 1, "paused at the first frame, a move takes one draw: " + std::to_string(draws));
    }
    ok &= frames->fly(CAMERA, path) && loupe::test::step_straight(*frames, PLAYED, {}, &straight);
    return frames->close() && ok ? std::optional(std::move(straight)) : std::nullopt;
}

bool
free_view(const loupe::Options& options, const std::map<uint32_t, transformf_t>& stood) {
    const auto frames = loupe::test::open_or_report(TEST, options);
    if (!frames) {
        return false;
    }
    frames->keep_checkpoints(SIZE_MAX);
    const auto outside = stood.at(DT_MS);
    bool ok = frames->seek(PAUSED[0]);
    const auto before = frames->drawn();
    const auto original = loupe::test::pixels(*frames);
    ok &= frames->view_from(outside);
    ok &= check(frames->drawn() == before + 1 && loupe::test::pixels(*frames) != original,
                "leaving the camera takes one draw");
    const auto fresh = loupe::test::pixels(*frames);
    ok &= frames->view_from(stood.at(PLAYED * DT_MS));
    ok &= frames->view_from(outside, true);
    ok &= check(loupe::test::pixels(*frames) == fresh, "a jump draws the new view without the old view's history");
    ok &= frames->seek(PLAYED - 1) && frames->seek(PAUSED[1]);
    const auto view = frames->view_camera();
    const auto camera = frames->local_pose(CAMERA);
    const auto expected = stood.at(frames->time_ms(PAUSED[1]));
    ok &= check(view && camera && vec3f_length(vec3f_sub(view->eye, outside.position)) < 0.001F
                    && vec3f_length(vec3f_sub(camera->position, expected.position)) < 0.001F,
                "the view stays put while the camera follows its path through seeks");
    const auto away = frames->drawn();
    ok &= frames->view_from(std::nullopt);
    const auto returned = frames->view_camera();
    ok &= check(returned && vec3f_length(vec3f_sub(returned->eye, expected.position)) < 0.001F
                    && frames->drawn() == away + 1,
                "returning takes one draw at the camera's current pose");
    return frames->close() && ok;
}

// Whether both runs drew, and every frame `now` holds is `then`'s byte for byte.
bool
same_frames(const std::optional<loupe::test::Straight>& now, const std::optional<loupe::test::Straight>& then,
            const std::string& what) {
    if (!now || !then) {
        return check(false, what + ": both runs draw");
    }
    int differ = 0;
    for (const auto& [frame, bytes] : *now) {
        if (bytes != then->at(frame) && differ++ == 0) {
            std::fprintf(stderr, "%s: frame %d is the first to differ\n", TEST, frame);
        }
    }
    return check(differ == 0, what + ", " + std::to_string(differ) + " frames differ");
}

} // namespace

int
main(int argc, char** argv) {
    const std::span<char*> args(argv, static_cast<size_t>(argc));
    if (args.size() != 3) {
        std::fprintf(stderr, "usage: %s flight.apak OUT.bmp\n", TEST);
        return 1;
    }
    loupe::Options options;
    options.scene = args[1];
    options.out_bmp = args[2];
    options.render.camera = CAMERA;
    options.dt_ms = DT_MS;
    options.frames = PLAYED + PLAYED_ON;
    const std::unique_ptr<loupe::Frames> frames = loupe::test::open_or_report(TEST, options);
    if (frames == nullptr) {
        return 1;
    }
    // The scene's own path: its frames, and where it put the camera at each frame's time.
    loupe::test::Straight clip;
    std::map<uint32_t, transformf_t> stood;
    bool ok = loupe::test::step_straight(*frames, PLAYED, {}, &clip, [&](int shown) {
        const auto pose = frames->local_pose(CAMERA);
        if (pose) {
            stood[frames->time_ms(shown)] = *pose;
        }
        return pose.has_value();
    });
    if (!check(frames->close() && ok && stood.size() == PLAYED, "the path plays")) {
        return 1;
    }
    const auto in_scene = [&stood](uint32_t t_ms) {
        const auto at = stood.lower_bound(t_ms);
        return at == stood.end() ? std::prev(at)->second : at->second;
    };
    ok &= same_frames(played(options, in_scene, false), clip, "the scene's path flown is the scene's");
    ok &= same_frames(played(options, in_scene, true), clip, "the scene's path flown, rewound, is the scene's");
    ok &= same_frames(played_on_from_start(options, in_scene), clip,
                      "the scene's path flown from its paused first frame is the scene's");
    // An edited path's every pose is its own: a rounding away where no key moved, or elsewhere from the start on.
    for (const float aside : {1e-5F, 0.5F}) {
        const auto edited = [&in_scene, aside](uint32_t t_ms) {
            transformf_t pose = in_scene(t_ms);
            pose.position.x += aside;
            pose.cached = false;
            return pose;
        };
        ok &= same_frames(played(options, edited, true), played(options, edited, false),
                          "a path " + std::to_string(aside) + " aside, rewound, is as opened on it");
    }
    ok &= paused_flights(options, CAMERA, "shaded", stood);
    ok &= paused_flights(options, "still", "shaded", stood);
    ok &= paused_flights(options, CAMERA, "wireframe", stood);
    ok &= free_view(options, stood);
    return ok ? 0 : 1;
}
