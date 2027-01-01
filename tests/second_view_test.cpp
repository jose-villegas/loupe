// SecondView's picture is the main view's own through the same camera at the
// same time: played, sought far ahead and back, with an object placed, a camera
// flown and landed, a director held, its tracks edited (from the scene file,
// when one is given) and textures switched. The main view's frames are a
// straight run's meanwhile. A thread that opened no scene is refused, a
// renderer whose file changed is not copied, a camera the scene lacks leaves no
// picture, a crash's copies are removed, and closing waits neither for the copy
// being opened nor for the frame being drawn, and leaves no copy.
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <fstream>
#include <future>
#include <limits>
#include <memory>
#include <optional>
#include <span>
#include <stdexcept>
#include <string>
#include <string_view>
#include <thread>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "editor/scene_tool.hpp"
#include "engine/renderer.hpp"
#include "engine/second_view.hpp"
#include "frames_fixture.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"

namespace {

constexpr const char TEST[] = "second_view_test";
constexpr loupe::test::Checks check{TEST};
constexpr std::chrono::seconds DEADLINE{60};
constexpr int PLAYED = 12, FAR = 90, NEAR = 7;
constexpr int QUEUED = 50, SHRINK = 3;
constexpr float LIFT = 0.3F;
constexpr const char REMOVE_LEFT[] = "--remove-left";
constexpr int NO_PROCESS = 2147483646; // a number no system hands out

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

// The moment `frames` shows; an empty one, which check() has refused, before a frame is drawn.
loupe::Frames::Moment
shown_moment(const loupe::Frames& frames) {
    auto now = frames.moment();
    check(now.has_value(), "a drawn frame has a moment");
    return now ? std::move(*now) : loupe::Frames::Moment{};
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

// Asked for smaller, the picture's first pixel is the mean of the square it stands for.
bool
shrinks(loupe::Frames& frames, loupe::SecondView& view, const std::string& camera) {
    view.ask(shown_moment(frames), camera);
    const auto whole = picture(view);
    view.ask(shown_moment(frames), camera, SHRINK);
    const auto small = picture(view);
    if (!whole || !small) {
        return check(false, "both sizes came");
    }
    int sum = 0;
    for (size_t y = 0; y < SHRINK; y++) {
        for (size_t x = 0; x < SHRINK; x++) {
            sum += whole->bgr[(y * whole->stride) + (x * 3)];
        }
    }
    return check(small->width == whole->width / SHRINK && small->height == whole->height / SHRINK
                     && small->bgr[0] == sum / (SHRINK * SHRINK),
                 "the smaller picture is the whole one's mean");
}

// Every numeric track of the scene file's directors moved off its keys.
bool
same_with_tracks(loupe::Frames& frames, loupe::SecondView& view, const std::string& camera, const char* scene) {
    const loupe::Scratch logs("second_view_test-");
    loupe::editor::SceneRead read =
        loupe::editor::read_all({.toml = scene, .tools = loupe::tool_checkout(), .folder = logs.path()});
    bool ok = check(!read.timelines.empty(), "the scene file has tracks: " + read.why + read.unread);
    for (auto& [director, timeline] : read.timelines) {
        for (loupe::editor::Track& track : timeline.tracks) {
            for (loupe::editor::TrackKey& key : track.keys) {
                key.v[1] += LIFT;
            }
        }
        std::string why;
        auto trck = loupe::editor::timeline_trck(timeline, logs.path(), &why);
        const std::vector<uint8_t> before = loupe::test::pixels(frames);
        ok &= check(trck && frames.set_tracks(director, std::move(*trck), &why), "the edited tracks play: " + why);
        ok &= check(loupe::test::pixels(frames) != before, "and change the picture");
        ok &= same_as_main(frames, view, camera, "tracks edited");
        ok &= frames.step(frames.dt_ms()) && same_as_main(frames, view, camera, "edited tracks played");
        ok &= frames.seek(NEAR) && same_as_main(frames, view, camera, "edited tracks sought back");
    }
    return ok;
}

// A renderer whose file changed is not copied. A Loupe starting beside this one leaves its copy alone, and
// removes one whose process is gone.
bool
copies_renderer() {
    namespace fs = std::filesystem;
    const loupe::Scratch folder("second_view_test-");
    std::string why;
    loupe::RendererPtr copy = loupe::second_copy({}, &why);
    if (!check(copy != nullptr, "the bundled renderer is copied: " + why)) {
        return false;
    }
    const fs::path own = loupe::renderer_file(copy), file = folder.path() / loupe::RENDER_FILE;
    fs::copy_file(own, file);
    const loupe::RendererPtr changing = loupe::load_renderer(file, loupe::renderer_version(copy), &why);
    // Windows keeps a loaded file from being written, not from being replaced.
    fs::rename(file, folder.path() / "loaded");
    fs::copy_file(own, file);
    fs::last_write_time(file, fs::last_write_time(file) + std::chrono::hours(1));
    bool ok = check(changing && !loupe::second_copy(changing, &why) && why.find("changed") != std::string::npos,
                    "a renderer whose file changed is not copied");
    const fs::path left = fs::temp_directory_path() / std::format("loupe-renderer-{}-0", NO_PROCESS);
    fs::create_directories(left);
    std::ofstream(left / loupe::RENDER_FILE) << "not loaded";
    ok &= check(loupe::run_logged({loupe::utf8(loupe::exe_path()), REMOVE_LEFT}, folder.path() / "remove.log"),
                "another process removes left copies");
    ok &= check(!fs::exists(left), "one whose process is gone is removed");
    ok &= check(fs::exists(own) && loupe::renderer_loaded(own), "this one's stays, still loaded");
    copy.reset();
    return check(!fs::exists(own.parent_path()), "and goes with its renderer") && ok;
}

void
use_temporary(const std::filesystem::path& folder) {
    for (const char* name : {"TMPDIR", "TMP", "TEMP"}) {
#if defined(_WIN32)
        _putenv_s(name, loupe::utf8(folder).c_str());
#else
        setenv(name, folder.c_str(), 1);
#endif
    }
}

// With no temporary folder the copy fails: no picture, and the main view goes on.
bool
survives_no_copy(loupe::Frames& frames, const loupe::Options& options, const loupe::Frames::BuiltPack& built,
                 const std::string& camera) {
    const std::filesystem::path before = std::filesystem::temp_directory_path();
    loupe::SecondView::wait_for_ended(); // the variables changed next are read on its thread
    use_temporary(before / "second_view_test-missing");
    loupe::SecondView view(options, built);
    view.ask(shown_moment(frames), camera);
    const bool none = !picture(view).has_value() && view.failed();
    view.ask(shown_moment(frames), camera);
    use_temporary(before);
    return check(none, "a copy that cannot be made gives no picture")
           && check(!view.take() && frames.step(frames.dt_ms()), "and the main view draws on");
}

// What a run compares: the scene's frames and the small picture of `camera`.
struct Pair {
    loupe::Frames& frames;
    loupe::SecondView& view;
    std::string camera;

    bool
    same(const char* what) const {
        return same_as_main(frames, view, camera, what);
    }

    bool
    step() const {
        return frames.step(frames.dt_ms());
    }
};

bool
same_in_time(const Pair& pair) {
    bool ok = true;
    for (int i = 0; i < PLAYED; i++) {
        ok &= pair.step() && pair.same("played");
    }
    ok &= pair.frames.seek(FAR) && pair.same("sought far ahead");
    return pair.frames.seek(NEAR) && pair.same("sought back") && ok;
}

bool
same_when_moved(const Pair& pair, const std::string& object) {
    const auto home = pair.frames.local_pose(object);
    const auto stands = pair.frames.local_pose(pair.camera);
    if (!home || !stands) {
        return check(false, "the scene has the object and the camera to move");
    }
    transformf_t up = *home;
    up.position.y += LIFT;
    bool ok = pair.frames.place(object, up) && pair.same("an object placed");
    ok &= pair.frames.place(object, *home) && pair.same("and put back");
    const auto rising = [from = *stands](uint32_t t_ms) {
        transformf_t at = from;
        at.position.y += LIFT * static_cast<float>(t_ms) / 1000.0F;
        return at;
    };
    ok &= pair.frames.fly(pair.camera, rising) && pair.same("a camera flown");
    ok &= pair.step() && pair.same("a flight played");
    return pair.frames.land(pair.camera) && pair.same("a camera landed") && ok;
}

bool
same_when_directed(const Pair& pair) {
    const loupe::Frames::Moment now = shown_moment(pair.frames);
    auto directors = now.directors;
    directors.insert(now.stopped.begin(), now.stopped.end());
    bool ok = true;
    for (const auto& [director, t_ms] : directors) {
        ok &= pair.frames.seek_director(director, t_ms + FAR) && pair.same("a director held");
        ok &= pair.frames.play_director(director) && pair.step() && pair.same("a director playing on");
    }
    return ok;
}

bool
same_with_textures(const Pair& pair) {
    std::string why;
    return !pair.frames.textures()
           || (pair.frames.set_textures(true, &why) && pair.same("textures on") && pair.frames.set_textures(false, &why)
               && pair.same("textures off"));
}

// Whether a second copy of this process's lies in the temporary folder.
bool
copy_left() {
    const std::string own = std::format("loupe-renderer-{}-", loupe::own_process());
    for (const auto& entry : std::filesystem::directory_iterator(std::filesystem::temp_directory_path())) {
        if (loupe::utf8(entry.path().filename()).starts_with(own)) {
            return true;
        }
    }
    return false;
}

// Closing `view` takes less than what its thread still does afterwards, which leaves no copy.
bool
ends_later(std::optional<loupe::SecondView>& view, const char* what) {
    loupe::SecondView::wait_for_ended();
    const auto began = std::chrono::steady_clock::now();
    view.reset();
    const auto closed = std::chrono::steady_clock::now();
    loupe::SecondView::wait_for_ended();
    const auto ended = std::chrono::steady_clock::now();
    const std::chrono::duration<double, std::milli> closing = closed - began, rest = ended - closed;
    return check(closing < rest,
                 std::format("{}: {:.2f} ms, its thread {:.0f} ms more", what, closing.count(), rest.count()))
           && check(!copy_left(), "and no copy is left");
}

bool
closes_at_once(const Pair& pair, std::optional<loupe::SecondView>& view) {
    for (int i = 0; i < QUEUED; i++) {
        loupe::Frames::Moment moment = shown_moment(pair.frames);
        moment.t_ms += static_cast<uint32_t>(i) * 1000U;
        pair.view.ask(std::move(moment), pair.camera);
    }
    return ends_later(view, "closing does not wait for the frame being drawn");
}

// Closed right after the first ask, while the copy is made and opened.
bool
closes_before_a_picture(const loupe::Frames& frames, const loupe::Options& options,
                        const loupe::Frames::BuiltPack& built, const std::string& camera) {
    std::optional<loupe::SecondView> view(std::in_place, options, built);
    view->ask(shown_moment(frames), camera);
    return ends_later(view, "closing does not wait for the copy to open");
}

bool
no_such_camera(const loupe::Frames& frames, const loupe::Options& options, const loupe::Frames::BuiltPack& built) {
    loupe::SecondView none(options, built);
    none.ask(shown_moment(frames), "no such camera");
    return check(!picture(none).has_value() && none.failed(), "a camera the scene lacks gives no picture");
}

// The main view stands elsewhere, as it does whenever the small picture shows.
bool
look_elsewhere(loupe::Frames& frames, const std::string& camera) {
    for (const std::string& other : frames.cameras()) {
        if (other != camera) {
            return !frames.is_active(camera) || frames.choose_camera(other);
        }
    }
    return true;
}

bool
hand_off(loupe::Frames& shown, loupe::Options options, const loupe::Frames::BuiltPack& built) {
    const auto candidate = [&] {
        return std::async(std::launch::async,
                          [&] {
                              std::string why;
                              auto isolated = built;
                              isolated.renderer = loupe::second_copy(built.renderer, &why);
                              if (!isolated.renderer) {
                                  return std::unique_ptr<loupe::Frames>{};
                              }
                              options.out_bmp =
                                  loupe::utf8(loupe::renderer_file(isolated.renderer).parent_path() / "frame.bmp");
                              auto frames = loupe::Frames::open(options, isolated, &why);
                              if (frames && frames->step(frames->dt_ms())) {
                                  frames->release_to_window();
                                  return frames;
                              }
                              return std::unique_ptr<loupe::Frames>{};
                          })
            .get();
    };
    auto drop = candidate();
    if (!check(drop != nullptr, "a candidate opens on another thread")) {
        return false;
    }
    drop.reset();
    bool ok = check(shown.step(shown.dt_ms()), "discarding a candidate preserves the current run");
    auto next = candidate();
    if (!check(next != nullptr, "another candidate opens")) {
        return false;
    }
    ok &= shown.close();
    std::string why;
    if (!check(next->adopt_on_window(&why), "the opened candidate transfers to the window: " + why)) {
        return false;
    }
    ok &= check(next->index() == 1 && next->step(next->dt_ms()), "the adopted run draws its next frame");
    return next->close() && ok;
}

// `args`: the program, SCENE.apak out.bmp OBJECT CAMERA [SCENE.toml].
bool
compares(std::span<char*> args) {
    loupe::Options options;
    options.scene = args[1];
    options.out_bmp = args[2];
    const std::string object = args[3], camera = args[4];
    std::string why;
    const auto built = loupe::Frames::build({}, options.scene, loupe::tool_checkout(), &why);
    if (!built) {
        return check(false, "the scene builds: " + why);
    }
    const auto frames = loupe::open_whole_path(options, *built, &why);
    if (frames == nullptr) {
        return check(false, "the scene opens: " + why);
    }
    frames->keep_checkpoints(std::numeric_limits<size_t>::max());
    bool ok = frames->step(frames->dt_ms());
    (void)frames->set_textures(false, &why);
    ok &= frames->step(frames->dt_ms());
    ok &= check(refuses_other_thread(*frames), "a thread that opened no scene is refused");
    ok &= look_elsewhere(*frames, camera);
    std::optional<loupe::SecondView> view(std::in_place, options, *built);
    const Pair pair{.frames = *frames, .view = *view, .camera = camera};
    ok &= same_in_time(pair);
    ok &= same_when_moved(pair, object);
    ok &= same_when_directed(pair);
    if (args.size() == 6) {
        ok &= same_with_tracks(*frames, *view, camera, args[5]);
    }
    ok &= same_with_textures(pair);
    ok &= shrinks(*frames, *view, camera);
    ok &= closes_at_once(pair, view);
    ok &= closes_before_a_picture(*frames, options, *built, camera);
    ok &= no_such_camera(*frames, options, *built);
    ok &= survives_no_copy(*frames, options, *built, camera);
    loupe::SecondView::wait_for_ended();
    return hand_off(*frames, options, *built) && ok;
}

} // namespace

int
main(int argc, char** argv) {
    const std::span args(argv, static_cast<size_t>(argc));
    if (args.size() == 2 && std::string_view(args[1]) == REMOVE_LEFT) {
        loupe::remove_left_copies();
        return 0;
    }
    if (args.size() != 5 && args.size() != 6) {
        std::fprintf(stderr, "usage: %s SCENE.apak out.bmp OBJECT CAMERA [SCENE.toml]\n", TEST);
        return 1;
    }
    const bool ok = compares(args);
    return copies_renderer() && ok ? 0 : 1;
}
