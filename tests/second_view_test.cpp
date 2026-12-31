// SecondView's picture is the main view's own through the same camera at the
// same time: played, sought far ahead and back, with an object placed, a camera
// flown and landed, a director held, its tracks edited (from the scene file,
// when one is given) and textures switched. The main view's frames are a
// straight run's meanwhile. A thread that opened no scene is refused, a
// renderer whose file changed is not copied, a camera the scene lacks leaves no
// picture, a crash's copies are removed, and closing does not wait for asks still queued.
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <fstream>
#include <limits>
#include <memory>
#include <optional>
#include <span>
#include <stdexcept>
#include <string>
#include <string_view>
#include <thread>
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
    view.ask(*frames.moment(), camera);
    const auto whole = picture(view);
    view.ask(*frames.moment(), camera, SHRINK);
    const auto small = picture(view);
    if (!check(whole && small, "both sizes came")) {
        return false;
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
    use_temporary(before / "second_view_test-missing");
    loupe::SecondView view(options, built);
    view.ask(*frames.moment(), camera);
    const bool none = !picture(view).has_value() && view.failed();
    view.ask(*frames.moment(), camera);
    use_temporary(before);
    return check(none, "a copy that cannot be made gives no picture")
           && check(!view.take() && frames.step(frames.dt_ms()), "and the main view draws on");
}

} // namespace

int
main(int argc, char** argv) {
    // SCENE.apak out.bmp OBJECT CAMERA [SCENE.toml]
    const std::span args(argv, static_cast<size_t>(argc));
    if (args.size() == 2 && std::string_view(args[1]) == REMOVE_LEFT) {
        loupe::remove_left_copies();
        return 0;
    }
    if (args.size() != 5 && args.size() != 6) {
        std::fprintf(stderr, "usage: %s SCENE.apak out.bmp OBJECT CAMERA [SCENE.toml]\n", TEST);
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
        auto directors = now->directors;
        directors.insert(now->stopped.begin(), now->stopped.end());
        for (const auto& [director, t_ms] : directors) {
            ok &= frames->seek_director(director, t_ms + FAR) && same_as_main(*frames, view, camera, "a director held");
            ok &= frames->play_director(director) && frames->step(frames->dt_ms())
                  && same_as_main(*frames, view, camera, "a director playing on");
        }
        if (args.size() == 6) {
            ok &= same_with_tracks(*frames, view, camera, args[5]);
        }
        if (frames->textures()) {
            ok &= frames->set_textures(true, &why) && same_as_main(*frames, view, camera, "textures on");
            ok &= frames->set_textures(false, &why) && same_as_main(*frames, view, camera, "textures off");
        }
        ok &= shrinks(*frames, view, camera);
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
    ok &= survives_no_copy(*frames, options, *built, camera);
    ok &= frames->close();
    ok &= copies_renderer();
    return ok ? 0 : 1;
}
