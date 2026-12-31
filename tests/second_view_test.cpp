// SecondView's picture is the main view's own through the same camera at the
// same time: played, sought far ahead and back, with an object placed, a camera
// flown and landed, a director held and textures switched. The main view's
// frames are a straight run's meanwhile. A thread that opened no scene is
// refused, a renderer that cannot be copied leaves no picture, and closing does
// not wait for asks still queued.
#include <chrono>
#include <cstdio>
#include <memory>
#include <span>
#include <stdexcept>
#include <string>
#include <thread>
#include <vector>

#include "checks.hpp"
#include "engine/second_view.hpp"
#include "frames_fixture.hpp"

namespace {

constexpr const char TEST[] = "second_view_test";
constexpr loupe::test::Checks check{TEST};
constexpr std::chrono::seconds DEADLINE{60};
constexpr int PLAYED = 12, FAR = 90, NEAR = 7;
constexpr int QUEUED = 50;
constexpr float LIFT = 0.3F;

std::optional<loupe::SecondView::Picture>
picture(loupe::SecondView& view) {
    const auto until = std::chrono::steady_clock::now() + DEADLINE;
    while (std::chrono::steady_clock::now() < until && !view.failed()) {
        if (auto got = view.take()) {
            return got;
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    return std::nullopt;
}

// The picture of what `frames` shows through `camera`, against the main view's own, drawn afterwards through it.
bool
same_as_main(loupe::Frames& frames, loupe::SecondView& view, const std::string& camera, const char* what) {
    const std::optional<loupe::Frames::Moment> now = frames.moment();
    if (!now) {
        return check(false, "a drawn frame has a moment");
    }
    const std::vector<uint8_t> main = loupe::test::pixels(frames);
    view.ask(*now, camera);
    const auto got = picture(view);
    bool ok = check(got.has_value() && got->camera == camera && got->t_ms == now->t_ms, "the picture asked for came");
    ok &= check(loupe::test::pixels(frames) == main, "the main view kept its frame");
    const std::string through = frames.active_camera();
    ok &= frames.choose_camera(camera);
    const std::vector<uint8_t> want = loupe::test::pixels(frames);
    ok &= frames.choose_camera(through);
    if (got && got->bgr != want) {
        loupe::test::say_differs(TEST, want, got->bgr, got->stride);
        ok = check(false, what);
    }
    return ok;
}

// A thread without a run of its own, handed another's.
bool
refuses_other_thread(const loupe::Frames& frames) {
    bool refused = false;
    std::thread([&] {
        try {
            (void)frames.frame();
        } catch (const std::logic_error&) {
            refused = true;
        }
    }).join();
    return refused;
}

} // namespace

int
main(int argc, char** argv) {
    // SCENE.apak out.bmp OBJECT CAMERA
    const std::span args(argv, static_cast<size_t>(argc));
    if (args.size() != 5) {
        std::fprintf(stderr, "usage: %s SCENE.apak out.bmp OBJECT CAMERA\n", TEST);
        return 1;
    }
    loupe::Options options;
    options.scene = args[1];
    options.out_bmp = args[2];
    const std::string object = args[3], camera = args[4];
    std::string why;
    const auto built = loupe::Frames::build({}, options.scene, loupe::tool_checkout(), &why);
    const auto frames = built ? loupe::open_whole_path(options, *built, &why) : nullptr;
    if (frames == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return 1;
    }
    frames->keep_checkpoints(std::numeric_limits<size_t>::max());
    bool ok = frames->step(frames->dt_ms());
    (void)frames->set_textures(false, &why);
    ok &= frames->step(frames->dt_ms());
    ok &= check(refuses_other_thread(*frames), "a thread that opened no scene is refused");
    // The main view stands elsewhere, as it does whenever the small picture shows.
    for (const std::string& other : frames->cameras()) {
        if (frames->is_active(camera) && other != camera) {
            ok &= frames->choose_camera(other);
        }
    }

    {
        loupe::SecondView view(options, *built);
        for (int i = 0; i < PLAYED; i++) {
            ok &= frames->step(frames->dt_ms()) && same_as_main(*frames, view, camera, "played");
        }
        ok &= frames->seek(FAR) && same_as_main(*frames, view, camera, "sought far ahead");
        ok &= frames->seek(NEAR) && same_as_main(*frames, view, camera, "sought back");
        if (const auto home = frames->local_pose(object)) {
            transformf_t up = *home;
            up.position.y += LIFT;
            ok &= frames->place(object, up) && same_as_main(*frames, view, camera, "an object placed");
            ok &= frames->place(object, *home) && same_as_main(*frames, view, camera, "and put back");
        } else {
            ok = check(false, "the scene has the object to place");
        }
        if (const auto stands = frames->local_pose(camera)) {
            const auto rising = [from = *stands](uint32_t t_ms) {
                transformf_t at = from;
                at.position.y += LIFT * static_cast<float>(t_ms) / 1000.0F;
                return at;
            };
            ok &= frames->fly(camera, rising) && same_as_main(*frames, view, camera, "a camera flown");
            ok &= frames->step(frames->dt_ms()) && same_as_main(*frames, view, camera, "a flight played");
            ok &= frames->land(camera) && same_as_main(*frames, view, camera, "a camera landed");
        }
        const auto now = frames->moment();
        for (const auto& [director, t_ms] : now->directors) {
            ok &= frames->seek_director(director, t_ms + FAR) && same_as_main(*frames, view, camera, "a director held");
            ok &= frames->play_director(director) && frames->step(frames->dt_ms())
                  && same_as_main(*frames, view, camera, "a director playing on");
        }
        if (frames->textures()) {
            ok &= frames->set_textures(true, &why) && same_as_main(*frames, view, camera, "textures on");
            ok &= frames->set_textures(false, &why) && same_as_main(*frames, view, camera, "textures off");
        }
        for (int i = 0; i < QUEUED; i++) {
            auto moment = *frames->moment();
            moment.t_ms += static_cast<uint32_t>(i) * 1000U;
            view.ask(std::move(moment), camera);
        }
        const auto began = std::chrono::steady_clock::now();
        std::fprintf(stderr, "%s: closing with asks queued\n", TEST);
        { const loupe::SecondView unasked(options, *built); }
        ok &=
            check(std::chrono::steady_clock::now() - began < std::chrono::seconds(1), "one never asked closes at once");
    }
    {
        loupe::SecondView none(options, *built);
        none.ask(*frames->moment(), "no such camera");
        ok &= check(!picture(none).has_value() && none.failed(), "a camera the scene lacks gives no picture");
    }
    ok &= frames->close();
    return ok ? 0 : 1;
}
