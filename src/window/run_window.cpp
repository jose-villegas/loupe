#include "window/run_window.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <filesystem>
#include <format>
#include <functional>
#include <future>
#include <memory>
#include <optional>
#include <stop_token>
#include <string>
#include <system_error>
#include <thread>
#include <utility>
#include <vector>

#include "board/boards.hpp"
#include "editor/file_edit.hpp"
#include "editor/scene_text.hpp"
#include "engine/frames.hpp"
#include "engine/second_view.hpp"
#include "failure.hpp"
#include "imgui.h"
#include "imgui_internal.h"
// After imgui.h, whose types its header uses without including it.
#include "ImGuizmo.h"
#include "library.hpp"
#include "log/log.hpp"
#include "pack.hpp"
#include "packages/autanas.hpp"
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "project/authoring.hpp"
#include "project/demos.hpp"
#include "project/new_import.hpp"
#include "project/project.hpp"
#include "record/live_meter.hpp"
#include "scratch.hpp"
#include "tools.hpp"
#include "ui/draw_failure.hpp"
#include "ui/filter_box.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/message.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "update/update.hpp"
#include "version.hpp"
#include "window/asset_inspector.hpp"
#include "window/autana_choice.hpp"
#include "window/autana_question.hpp"
#include "window/background_job.hpp"
#include "window/board_link.hpp"
#include "window/camera_view.hpp"
#include "window/compare_view.hpp"
#include "window/console.hpp"
#include "window/demo_project.hpp"
#include "window/dock_panels.hpp"
#include "window/editor.hpp"
#include "window/files.hpp"
#include "window/frame_texture.hpp"
#include "window/gpu.hpp"
#include "window/left.hpp"
#include "window/new_project.hpp"
#include "window/observer.hpp"
#include "window/outliner_menu.hpp"
#include "window/packages_panel.hpp"
#include "window/panels.hpp"
#include "window/project_panel.hpp"
#include "window/scene_marks.hpp"
#include "window/scene_view.hpp"
#include "window/source_fetch.hpp"
#include "window/source_view.hpp"
#include "window/store.hpp"
#include "window/visuals.hpp"

namespace loupe {

namespace {

constexpr const char TITLE[] = "loupe";
constexpr const char BUILDING_RENDERER[] = "Building the renderer. Open Packages for progress.";
// The scratch frame autana's close writes (Window::scratch_), and the suffix
// of the engine's stdout beside it, which the log reads as ENGINE's lines.
constexpr const char FRAME_BMP[] = "frame.bmp";
constexpr const char ENGINE_OUT_SUFFIX[] = ".console";
// Why a scene is not changed or opened while Git moves a checkout.
// What stands for an import not written yet, as a change is tried.
constexpr const char NEW_IMPORT[] = "new.import.toml";
constexpr const char REFRESHING[] = "Packages is refreshing: try again once that is done";
constexpr const char ENGINE[] = "autana";
// Where the Inspector reads imports, under the scratch folder: import_edit.py's log and JSON.
constexpr const char IMPORT_READS[] = "imports";
// Where an unscripted window keeps its log, in the settings folder.
constexpr const char LOG_FILE[] = "loupe.log";
// What an unscripted window remembers, in the settings folder, and where in it (window/store.hpp).
constexpr const char STATE_FILE[] = "state.json";
constexpr const char WINDOW_PLACE[] = "/loupe/window";
constexpr const char PANELS_PLACE[] = "/loupe/panels";
constexpr const char FOLDED_LISTS_PLACE[] = "/loupe/folded_lists";
// How often it looks whether they changed.
constexpr double REMEMBER_EVERY_S = 2;
// The last board listing, kept in the settings folder to show at once next time.
constexpr const char BOARDS_FILE[] = "boards.json";
// Where a board's recordings are kept, in the settings folder.
constexpr const char RECORDINGS_DIR[] = "recordings";
// Where each board's autana record keeps its output, in the settings folder.
constexpr const char LOGS_DIR[] = "logs";
// The Console's size when it first opens over the start panel, undocked.
constexpr ImVec2 CONSOLE_SIZE(720, 280);
// How long a look at the project's autana takes before Use bundled is offered in its place.
constexpr double LOOK_OFFERS_AFTER_S = 2;
// How long a tick may replay a seek's frames.
constexpr std::chrono::milliseconds SEEK_SPAN(10);
// The outliner's line for a recording, which draws no scene file.
constexpr const char RECORDING_NO_EDITOR[] = "a recording has no scene file to edit";

using ui::tool_button;
using window::DockPanels;
using window::Panel;
using window::Refusal;

struct Rebuilding {
    window::SceneLeft left;
    uint32_t time_ms = 0;
};

struct PreparedScene {
    std::unique_ptr<Frames> frames;
    window::SceneLeft left;
    window::ViewFlight camera;
    std::string out_bmp;
};

// What opening a scene brought: its pack, ready-made or built, or why there is
// none, and with a pack, what the editor opens over it.
struct Built {
    std::optional<Frames::BuiltPack> pack;
    window::ShotVersions versions;
    bool ready_made = false;
    Refusal refused;
    editor::SceneRead read;
    std::optional<PreparedScene> prepared;
};

// `scene`'s pack, off the window's thread: `sample`, the ready-made one, while
// the scene is the demo it was made from, else built by `checkout`'s tool. A
// request on `stop` ends it.
Built
build_scene(const packages::RendererTrust& trust, const std::filesystem::path& scene,
            const std::filesystem::path& checkout, const std::optional<ScenePack>& sample, const std::stop_token& stop,
            packages::BuildProgress& progress) {
    const auto began = std::chrono::steady_clock::now();
    Built built;
    if (sample && project::as_shipped(scene, stop)) {
        log::info(std::format("{} is as this Loupe ships it: opening its ready-made pack", utf8(scene.filename())));
        const std::chrono::duration<double> took = std::chrono::steady_clock::now() - began;
        built.pack = Frames::BuiltPack{.pack = *sample, .seconds = took.count()};
        built.ready_made = true;
    } else {
        log::info(std::format("building the pack of {}", utf8(scene.filename())));
        built.pack = Frames::build(trust, scene, checkout, &built.refused.why, stop, &built.refused.files, &progress);
    }
    if (built.pack) {
        const bool baked = !built.ready_made && utf8(scene.filename()).ends_with(SCENE_SUFFIX);
        built.versions = window::shot_versions(*built.pack, baked, checkout, stop);
    }
    return built;
}

// build_scene() with the editor's read of `scene` run beside it, which ends when
// there is no pack to edit over. An untrusted checkout runs neither: the build refuses it.
Built
build_and_read(const packages::RendererTrust& trust, const std::filesystem::path& scene,
               const std::filesystem::path& checkout, const std::optional<ScenePack>& sample,
               const std::stop_token& stop, packages::BuildProgress& progress) {
    if (!trust.contains(checkout)) {
        return build_scene(trust, scene, checkout, sample, stop, progress);
    }
    std::stop_source unread;
    const std::stop_callback both(stop, [&unread] { unread.request_stop(); });
    std::future<editor::SceneRead> read =
        std::async(std::launch::async, [&scene, &checkout, ended = unread.get_token()] {
            return window::read_for_editor(scene, checkout, ended);
        });
    Built built = build_scene(trust, scene, checkout, sample, stop, progress);
    if (built.pack) {
        built.read = read.get();
    } else {
        unread.request_stop();
    }
    return built;
}

// Where the autanas Loupe fetches are kept: the package cache, or, for a story, its own settings folder.
packages::Fetched
fetched_in(const std::filesystem::path& config, bool scripted) {
    return scripted && !config.empty() ? packages::Fetched(config / "fetched") : packages::Fetched();
}

// Why Loupe does not open a .blend.
constexpr const char BLEND_REFUSED[] =
    "Loupe does not read .blend files: export it from Blender as .glb or .fbx, and open that";

// Open on the first seekable frame. A scene's run covers all its directors.
std::unique_ptr<Frames>
open_run(const Options& options, bool textured, const Frames::BuiltPack& built, std::string* why) {
    std::unique_ptr<Frames> frames = open_whole_path(options, built, why);
    if (frames == nullptr) {
        return nullptr;
    }
    if (frames->count() <= Frames::FIRST_SEEKABLE) {
        *why = std::format("the window needs a run of more than {} frames", Frames::FIRST_SEEKABLE);
        return nullptr;
    }
    frames->keep_checkpoints(options.checkpoint_mb.value_or(DEFAULT_CHECKPOINT_MB) * MIB);
    bool ok = true;
    while (frames->index() <= Frames::FIRST_SEEKABLE) {
        if (frames->index() == Frames::FIRST_SEEKABLE) {
            std::string refusal;
            if (!frames->set_textures(textured, &refusal)) {
                log::error(refusal);
            }
        }
        ok &= frames->step(frames->dt_ms());
    }
    if (!ok) {
        *why = "the scene's first frames failed";
        return nullptr;
    }
    return frames;
}

// A recording's stream, open on its first frame when it has one; null, with
// `why` set, when it cannot be shown. A live stream (no scene) opens empty.
std::unique_ptr<Frames>
open_recording(const Options& options, const std::filesystem::path& packs, std::string id, std::string* why) {
    std::unique_ptr<Frames> frames = Frames::open_stream(options, packs, std::move(id), why);
    if (frames != nullptr && frames->count() > 0 && !frames->seek(0)) {
        *why = "the stream's first frame failed";
        return nullptr;
    }
    return frames;
}

// What View readies for `board`, off the frame loop: the reservation when a
// person holds it (`held`), logged to `log`, then autana `commit`'s firmware
// packs, which an install keeps in `shipped` (firmware_packs(), pack.hpp).
// With `lock_token`, the window's own hold, it records inside that instead.
struct ReadyJob {
    std::string board, lock_token;
    std::optional<Board> held;
    std::string commit;
    std::filesystem::path shipped, log;
};

// No packs, with `why` set, when either step of `job` failed.
window::Reserved
ready_recording(const ReadyJob& job) {
    window::Reserved reserved{.board = job.board, .token = job.lock_token, .why = "", .packs = {}};
    if (job.lock_token.empty() && job.held) {
        reserved.token = reservation_token(*job.held, job.log, &reserved.why);
        if (reserved.token.empty()) {
            return reserved;
        }
    }
    reserved.packs = firmware_packs(job.commit, job.shipped, &reserved.why).value_or(std::filesystem::path());
    return reserved;
}

// Where a recording from board `id` is kept: <config>/recordings/<board>-<local time>.framerec,
// <board> being board_file_stem(id). A second recording within the same second
// takes -2, -3, ... rather than overwrite.
std::filesystem::path
recording_file(const std::filesystem::path& config, const std::string& id) {
    const std::string board = board_file_stem(id);
    const auto now = std::chrono::zoned_time(
        std::chrono::current_zone(), std::chrono::floor<std::chrono::seconds>(std::chrono::system_clock::now()));
    const std::string stem = std::format("{}-{:%Y%m%d-%H%M%S}", board, now);
    std::filesystem::path file = config / RECORDINGS_DIR / std::format("{}{}", stem, RECORDING_SUFFIX);
    for (int n = 2; std::filesystem::exists(file); n++) {
        file = config / RECORDINGS_DIR / std::format("{}-{}{}", stem, n, RECORDING_SUFFIX);
    }
    return file;
}

// The project open and what became of its demos, into `seen`.
void
observe_project(const std::optional<window::ProjectView>& project, const window::DemoProject& demos, Observed& seen) {
    if (project) {
        seen.project_file = utf8(project->work.docs.project.file);
        seen.project_selected = utf8(project->selected.filename());
        seen.import_read = window::import_read_state(*project);
        seen.probes = project->probes.shown;
        for (const auto& [source, state] : project->imports.queue.states()) {
            seen.imports.push_back(std::format("{} {}", utf8(source.filename()), project::stage_name(state.stage)));
        }
    }
    if (demos.opened) {
        seen.demos = project::DEMO_REFRESH_NAMES.at(static_cast<size_t>(demos.opened->refresh));
        seen.demos_edited = demos.opened->edited;
    }
}

// Packages into `seen`: its rows and the selected one while it is `open`, and
// what the last Refresh said.
void
observe_packages(const window::Packages& panel, bool open, const std::optional<window::ProjectAutana>& project,
                 Observed& seen) {
    seen.refreshed = panel.refreshed;
    seen.tool_checkout = utf8(tool_checkout());
    if (project) {
        seen.project_checkout = packages::checkout_label(project->tools);
    }
    if (!open) {
        return;
    }
    seen.packages_status = panel.status;
    seen.packages_busy = !panel.listed || panel.job.running() || panel.opening;
    seen.packages_add = panel.adding.why();
    seen.packages_refs = panel.adding.offered();
    seen.packages_notice = panel.fetched.notice();
    for (const packages::Copy& copy : panel.copies) {
        seen.packages.push_back(packages::row_line(copy));
    }
    if (panel.selected && *panel.selected < panel.copies.size()) {
        const packages::Copy& copy = panel.copies[*panel.selected];
        seen.packages_selected = packages::row_line(copy);
        seen.packages_from = packages::origin(copy);
        seen.packages_head = copy.branch.empty() ? copy.subject : copy.branch + ": " + copy.subject;
        seen.packages_use = std::string(window::name(window::use_offer(panel.copies[*panel.selected], project)));
    }
}

// A saved recording's counts into `seen`: its frames, those drawn, and how
// the drawn ones compared with their CHECKs.
void
observe_saved(const Frames& frames, Observed& seen) {
    seen.frames = frames.count();
    seen.drawn = frames.index();
    for (int i = 0; i < seen.drawn; ++i) {
        const Frames::Check check = frames.check(i);
        seen.checks_same += check == Frames::Check::Same ? 1 : 0;
        seen.checks_differ += check == Frames::Check::Differs || check == Frames::Check::OtherSize ? 1 : 0;
    }
}

// The open scene's run and what the window keeps for it.
struct Shown {
    std::unique_ptr<Frames> frames;
    // A board's link feeding a live stream; none for a scene or a saved recording.
    std::unique_ptr<window::BoardLink> link;
    // The live board's id, and what Record saves of its stream.
    std::string board;
    StreamSaver saver;
    // What the viewport names while waiting (the board, our packs' autana,
    // whether a frame was drawn), and where the wait stood last tick, logged
    // as it moves on.
    window::WaitFor wait;
    std::optional<window::Waiting> waited;
    window::BoardControls controls;
    window::FrameTexture texture;
    // The engine frames drawn (Frames::drawn()) when the texture was last uploaded.
    int64_t uploaded = 0;
    // The share of the image's height the Viewport last showed; none before it drew one.
    std::optional<float> frame_visible;
    bool toolbox_over_picture = false;
    window::Timeline timeline;
    window::Observer observer;
    window::ViewFlight camera;
    std::vector<std::string> cameras;
    // The scene's reference beside it; none when not comparing.
    std::optional<window::CompareView> compare;
    window::SceneView scene;
    std::chrono::steady_clock::time_point next_placement_draw;
    window::SceneLeft left;  // as it opened, and the switches nothing else holds (left_of())
    std::string compare_why; // why the last one asked for did not come
    std::vector<DebugView> views;
    // The editor over the scene file; none for a pack, or where the pack tool misses a program, `editor_why` saying why.
    std::optional<window::Editor> editor;
    std::string editor_why;
    // What opened a scene or a recording, which Refresh opens again after moving its checkout; none for a board.
    std::optional<Options> source;
    bool stale = false;
    bool ready_made = false; // opened from an existing sample or matching firmware pack
    // A live stream's pace; when the bytes last taken began to arrive; when it opened.
    LiveMeter meter;
    std::chrono::steady_clock::time_point arrived, opened_at = std::chrono::steady_clock::now();
    // Each wait step's time since autana record started, once reached, and
    // when the first frame showed.
    std::array<std::optional<double>, window::WAITING_NAMES.size()> reached;
    std::optional<std::chrono::steady_clock::time_point> shown_at;
    // When it was asked to open, and the seconds from then to its first frame in the viewport.
    std::chrono::steady_clock::time_point asked_at;
    std::optional<double> open_s;
    window::CameraView corner;

    window::Editor*
    viewport_editor() {
        return editor && !observer.on ? &*editor : nullptr;
    }

    window::Editor*
    active_editor() {
        return stale ? nullptr : viewport_editor();
    }

    Shown(window::Gpu& gpu, std::unique_ptr<Frames> opened, std::chrono::steady_clock::time_point asked)
        : frames(std::move(opened)), texture(gpu, frames->frame()), uploaded(frames->drawn()),
          views(frames->has_views() ? debug_views() : std::vector<DebugView>{}), asked_at(asked), corner(gpu) {
        window::order_views(views);
        if (!frames->stream_state()) {
            cameras = frames->cameras();
        }
    }
};

// What the panels asked of the shown frame this tick: another view, or the
// observer turned on, off or moved.
struct Asked {
    std::optional<int> view;
    bool observe = false;
    bool jump = false;
    std::string follow;
};

// The bottom panels, which open with each scene.
struct TimePanels {
    DockPanels& panels;
    std::filesystem::path scene = {}; // whose panels these are: opened again, it keeps them
    bool opening = false;             // Timeline waits to come to the front
    void close();
    void leave(const std::filesystem::path& next);
    void open(const std::filesystem::path& file, bool stream);
    // As a scene opens with them, a recording or a board with the Frame debugger alone.
    void start(bool stream);
    void draw(Shown* shown);
};

// Whether Curves has a track to show.
bool
has_tracks(const window::Editor* editor) {
    return editor != nullptr && !editor->work.docs.timelines.empty();
}

void
draw_playback(Shown* shown, window::Editor* editor) {
    if (!shown || shown->frames->stream_state()) {
        ui::hint(shown ? "Use the Frame debugger for a recording or live board."
                       : "Open a scene with a mesh or a pack to play and scrub its frames.");
        return;
    }
    ImGui::BeginDisabled(shown->observer.on || shown->stale);
    window::draw_timeline(editor, *shown->frames, shown->timeline);
    ImGui::EndDisabled();
}

void
TimePanels::close() {
    scene.clear();
    opening = false;
    for (const Panel panel : {Panel::Timeline, Panel::Curves, Panel::Debugger}) {
        panels.set_open(panel, false);
    }
}

void
TimePanels::leave(const std::filesystem::path& next) {
    if (scene != next) {
        close();
    }
}

void
TimePanels::start(bool stream) {
    panels.set_open(Panel::Timeline, !stream);
    panels.set_open(Panel::Curves, !stream);
    panels.set_open(Panel::Debugger, stream);
    opening = !stream;
}

void
TimePanels::open(const std::filesystem::path& file, bool stream) {
    if (scene != file) {
        scene = file;
        start(stream);
    }
}

// Let a click, a menu or a field being typed in finish before a new tab takes focus.
bool
busy_opening_timeline() {
    return ImGui::GetIO().WantTextInput || ImGui::IsAnyMouseDown()
           || ImGui::IsPopupOpen(nullptr, ImGuiPopupFlags_AnyPopup);
}

void
TimePanels::draw(Shown* shown) {
    window::Editor* editor = shown && shown->editor ? &*shown->editor : nullptr;
    if (editor) {
        window::follow_clock(editor->timeline, *shown->frames);
        editor->timeline.drawn.forget_timeline();
        editor->timeline.drawn.curves = {};
    }
    if (opening && panels.is_open(Panel::Timeline) && !busy_opening_timeline()) {
        panels.bring(Panel::Timeline);
    }
    opening &= !panels.coming(Panel::Timeline);
    if (panels.is_open(Panel::Timeline) && !opening) {
        if (panels.begin(Panel::Timeline)) {
            draw_playback(shown, editor);
        }
        ImGui::End();
    }
    if (!panels.is_open(Panel::Curves)) {
        return;
    }
    if (panels.begin(Panel::Curves, ImGuiWindowFlags_NoFocusOnAppearing)) {
        if (has_tracks(editor)) {
            ImGui::BeginDisabled(shown->stale);
            window::draw_curves(*editor, *shown->frames, shown->timeline);
            ImGui::EndDisabled();
        } else {
            ui::hint("Curves needs a track timeline. Edit camera path keys in the Inspector.");
        }
    }
    ImGui::End();
}

// A scene's, or a saved recording's: its frames (observe_saved), its timeline's,
// its pack and first frame times, frames per second and draw time, camera, box and hand flight's speed.
void
observe_scene(const Shown& shown, Observed& seen) {
    seen.ready_made = shown.ready_made;
    const int view = shown.views.empty() ? -1 : shown.frames->view();
    if (const auto picked = std::ranges::find(shown.views, view, &DebugView::id); picked != shown.views.end()) {
        seen.debug_view = picked->name;
    }
    observe_saved(*shown.frames, seen);
    if (!shown.frames->stream_state()) {
        seen.camera = shown.frames->active_camera();
        seen.textures = shown.frames->textures().value_or(false);
    }
    if (shown.editor) {
        seen.scene_ready = shown.scene.sources && shown.scene.flight.camera.width > 0;
        if (shown.scene.sources) {
            seen.scene_samples = shown.scene.sources->reference->samples();
            seen.scene_left_out = window::left_out_line(*shown.scene.sources);
        }
        seen.scene_eye_z = static_cast<double>(shown.scene.flight.fly.pose.position.z);
        seen.scene_selected = shown.editor->selected;
        seen.tool = window::tool_name(shown.editor->handle);
        seen.local_axes = shown.editor->local_axes;
        seen.marks = shown.editor->marks.shown;
        seen.origin = shown.editor->marks.origin;
        seen.save_status = shown.editor->status;
        window::observe_timeline(*shown.editor, *shown.frames, seen);
    }
    seen.compare_why = shown.compare_why;
    if (shown.compare) {
        window::observe_compare(*shown.compare, seen);
    }
    if (shown.open_s) {
        seen.pack_s = shown.frames->built().seconds;
        seen.first_frame_s = *shown.open_s - *seen.pack_s;
    }
    seen.fps = shown.meter.fps(std::chrono::steady_clock::now());
    seen.draw_ms = shown.frames->draw_ms();
    seen.frame_current = shown.frames->drawn() == shown.uploaded;
    seen.frame_stale = shown.stale;
    seen.shot_status = shown.scene.shot.status;
    seen.frame_visible = shown.frame_visible;
    seen.toolbox_over_picture = shown.toolbox_over_picture;
    if (shown.corner.shown && shown.corner.asked == shown.corner.drawn) {
        seen.camera_view = shown.corner.camera;
        seen.camera_view_ms = shown.corner.draw_ms;
    }
    if (const std::optional<ViewCamera> camera = shown.frames->view_camera()) {
        seen.eye = camera->eye;
        seen.forward = camera->forward;
    }
    const box3f_t box = shown.frames->scene_box();
    seen.scene_diagonal = box3f_is_empty(box) ? 0.0 : static_cast<double>(vec3f_length(vec3f_sub(box.hi, box.lo)));
    if (shown.observer.on) {
        seen.eye = shown.observer.flight.fly.pose.position;
        seen.forward = quatf_rotate(shown.observer.flight.fly.pose.rotation, vec3f_forward());
        seen.fly_speed = static_cast<double>(shown.observer.flight.fly.speed);
    } else if (!shown.frames->following()) {
        seen.fly_speed = static_cast<double>(shown.camera.fly.speed);
    }
}

// Replays frames toward `target` for SEEK_SPAN, at least one, so the window stays live however long the seek.
void
seek_tick(Frames& frames, window::Timeline& timeline, int target, bool* ok) {
    const auto end = std::chrono::steady_clock::now() + SEEK_SPAN;
    bool drew = false;
    do {
        drew = frames.seek_tick(target);
    } while (drew && frames.index() - 1 != target && std::chrono::steady_clock::now() < end);
    *ok &= drew;
    if (!drew || frames.index() - 1 == target) {
        timeline.seek_to.reset();
    } else if (!timeline.seeking_since || frames.index() - 1 < timeline.from) {
        timeline.from = frames.index() - 1;
        timeline.seeking_since = ImGui::GetTime();
    }
}

// Applies one of what the panels asked for this tick, a picked view first, then
// the observer, which pauses the timeline while on; true when the frame on screen
// changed. A failure clears `ok`, and a failed step stops play. A live
// stream plays one tick at a time (Frames::play_live_tick()).
bool
apply(Frames& frames, window::Timeline& timeline, window::Observer& observer, const Asked& asked, bool* ok) {
    if (asked.view) {
        // Draws the shown frame again under the view, playing or not, and leaves the observer.
        observer.on = false;
        *ok &= frames.set_view(*asked.view);
        return true;
    }
    if (observer.on) {
        timeline.playing = false;
        timeline.seek_to.reset();
    }
    if (asked.observe) {
        *ok &= frames.observe(observer.on ? std::optional(observer.flight.fly.pose) : std::nullopt);
        return true;
    }
    if (timeline.seek_to) {
        seek_tick(frames, timeline, *timeline.seek_to, ok);
        return true;
    }
    if (!timeline.playing) {
        return false;
    }
    if (frames.index() >= frames.count()) {
        // The run's last frame; a live stream's play waits for the next.
        timeline.playing = frames.live();
        return false;
    }
    if (!(frames.live() ? frames.play_live_tick() : frames.step(frames.dt_ms()))) {
        *ok = false;
        timeline.playing = false;
    }
    return true;
}

// Record turns saving on, into a new file under <config>/recordings, or off.
void
toggle_record(Shown& shown, const Folders& folders) {
    if (shown.saver.state() != StreamSaver::State::Off) {
        shown.saver.stop();
        return;
    }
    std::string why;
    if (!shown.saver.start(recording_file(folders.config, shown.board), &why)) {
        log::error(why);
    }
}

// `line` to the live board's console, whoever sends it: the frames since it
// count again from 0, and FREEZE and RESUME set whether the board is frozen.
// False without a live board or once its link is closed.
bool
send_line(Shown& shown, std::string_view line) {
    if (!shown.link || !shown.link->send(line)) {
        return false;
    }
    shown.meter.mark();
    if (line == window::FREEZE || line == window::RESUME) {
        shown.controls.paused = line == window::FREEZE;
    }
    return true;
}

// A board the live view froze, let go before its link stops: it would stay
// frozen after, and the next live view on it would wait for frames forever.
void
unfreeze_board(Shown& shown) {
    if (shown.controls.paused) {
        (void)send_line(shown, window::RESUME);
    }
}

// What a live board's controls asked, sent to the board, then the bytes it
// sent since the last tick fed to the stream and to the save. A save that
// ends joins the recent list.
void
drive_link(Shown& shown, const Folders& folders) {
    if (!shown.link) {
        return;
    }
    if (shown.controls.send) {
        (void)send_line(shown, *shown.controls.send);
        shown.controls.send.reset();
    }
    if (shown.controls.record) {
        toggle_record(shown, folders);
        shown.controls.record = false;
    }
    const StreamSaver::State was = shown.saver.state();
    std::vector<uint8_t> bytes;
    if (shown.link->take(bytes, &shown.arrived) > 0) {
        shown.meter.took(bytes.size(), shown.arrived);
        (void)shown.frames->feed(bytes);
        shown.saver.feed(bytes);
    }
    if (was == StreamSaver::State::Saving && shown.saver.state() == StreamSaver::State::Off) {
        (void)remember(folders, shown.saver.file());
    }
}

// What a live board's screen is (live_line()); empty for a scene or a saved recording.
std::string
screen_what(const Shown& shown, const std::optional<window::BoardLink::Status>& status) {
    if (!shown.link) {
        return "";
    }
    const bool saving = shown.saver.state() != StreamSaver::State::Off;
    return window::live_line(shown.wait.board, saving ? shown.saver.file() : std::filesystem::path(),
                             status && status->running);
}

// What the viewport says in place of a recording's frame until the first one
// shows; each step is logged with its time, so the wait can be measured.
// Waiting::Shown for a scene or a saved recording.
window::Waiting
draw_wait(Shown& shown, const std::optional<window::BoardLink::Status>& status) {
    const std::optional<Frames::StreamState> stream = shown.frames->stream_state();
    if (!status || !stream) {
        return window::Waiting::Shown;
    }
    const window::WaitLine line = window::waiting_for_frames(*status, *stream, shown.wait);
    if (line.phase != shown.waited) {
        const double seconds = std::chrono::duration<double>(status->elapsed).count();
        log::info(std::format("recording {}: wait step {} at {:.3f} s", shown.wait.board, static_cast<int>(line.phase),
                              seconds));
        shown.reached.at(static_cast<size_t>(line.phase)) = seconds;
        if (line.phase == window::Waiting::Shown) {
            shown.shown_at = std::chrono::steady_clock::now();
        }
        shown.waited = line.phase;
    }
    if (line.phase != window::Waiting::Shown) {
        window::draw_waiting(line);
    }
    return line.phase;
}

// The reference's reading, the fetch of the scene's sources, and what the Compare menu asked.
struct CompareBar {
    window::BackgroundJob<window::ReferenceRead>& reading;
    window::SourceProgress fetching;
    window::CompareAsk ask = window::CompareAsk::None;
};

// How the open scene stands now, for the next time it opens.
window::SceneLeft
left_of(const Shown& shown) {
    window::SceneLeft left = shown.left;
    left.camera = shown.source ? shown.source->render.camera : "";
    left.flown = shown.frames->following() ? std::nullopt : std::optional(window::flown_of(shown.camera));
    left.scene_tab = shown.scene.left;
    const int view = shown.views.empty() ? -1 : shown.frames->view();
    if (const auto seen = std::ranges::find(shown.views, view, &DebugView::id); seen != shown.views.end()) {
        left.view = seen->name;
    }
    if (shown.editor) {
        left.marks = shown.editor->marks.shown;
        left.origin = shown.editor->marks.origin;
        left.object = shown.editor->selected;
    }
    return left;
}

void
apply_open_flags(window::SceneLeft& left, const RenderFlags& asked, bool again) {
    // A rebuild's camera flag normally names the camera already in use.
    if (!asked.camera.empty() && !(again && asked.camera == left.camera)) {
        left.camera = asked.camera;
        left.flown.reset();
    }
    left.textured |= !asked.textured.empty();
    if (!asked.view.empty()) {
        left.view.clear();
    }
}

// Shows `frames` through the camera, the flown pose and the debug view it was
// `left` with, those still there. What it is flown from, started over the scene.
window::ViewFlight
look_back(Frames& frames, window::SceneLeft& left, bool* ok) {
    const std::vector<std::string> cameras = frames.cameras();
    if (std::ranges::find(cameras, left.camera) != cameras.end()) {
        *ok &= frames.is_active(left.camera) || frames.choose_camera(left.camera);
    } else if (!left.camera.empty()) {
        left.camera.clear();
        left.flown.reset();
    }
    window::ViewFlight flight;
    if (left.flown) {
        window::start_camera(flight, transformf_identity(), frames.scene_box());
        window::fly_back(flight, *left.flown);
        *ok &= frames.view_from(flight.fly.pose);
    }
    if (!left.view.empty() && frames.has_views()) {
        const std::vector<DebugView> views = debug_views();
        const auto view = std::ranges::find(views, left.view, &DebugView::name);
        if (view != views.end() && view->id != frames.view()) {
            *ok &= frames.set_view(view->id);
        }
    }
    return flight;
}

// Engine work on a private renderer, including replay to the time the old picture shows.
void
prepare_rebuild(Built& built, Options options, Rebuilding rebuild, const std::stop_token& stop) {
    if (!built.pack || !built.read.scene || stop.stop_requested()) {
        return;
    }
    Frames::BuiltPack isolated = *built.pack;
    isolated.renderer = second_copy(isolated.renderer, &built.refused.why);
    if (!isolated.renderer) {
        return;
    }
    options.out_bmp = utf8(renderer_file(isolated.renderer).parent_path() / FRAME_BMP);
    constexpr size_t REPLAY_CHECKPOINT_MB = 64;
    options.checkpoint_mb = std::min(options.checkpoint_mb.value_or(DEFAULT_CHECKPOINT_MB), REPLAY_CHECKPOINT_MB);
    const auto* chosen = built.read.scene->find(rebuild.left.camera);
    options.render.camera = chosen && std::ranges::find(chosen->components, "camera") != chosen->components.end()
                                ? rebuild.left.camera
                                : "";
    auto frames = open_run(options, rebuild.left.textured, isolated, &built.refused.why);
    if (!frames) {
        return;
    }
    while (!stop.stop_requested() && frames->index() < frames->count()
           && frames->time_ms(frames->index() - 1) < rebuild.time_ms) {
        if (!frames->step(frames->dt_ms())) {
            built.refused.why = "could not draw the replacement scene at the current time";
            return;
        }
    }
    if (stop.stop_requested()) {
        return;
    }
    bool ok = true;
    const auto camera = look_back(*frames, rebuild.left, &ok);
    if (!ok) {
        built.refused.why = "could not restore the view in the replacement scene";
        return;
    }
    frames->release_to_window();
    built.prepared = PreparedScene{
        .frames = std::move(frames), .left = std::move(rebuild.left), .camera = camera, .out_bmp = options.out_bmp};
}

void
draw_textures(Shown& shown, bool on) {
    if (!tool_button("Textures", ui::icon::TEXTURES, on, "Textures: show the pack's textures")) {
        return;
    }
    std::string why;
    if (!shown.frames->set_textures(!on, &why)) {
        log::error(why);
        return;
    }
    shown.left.textured = !on;
}

void
draw_camera(Shown& shown, Asked& asked) {
    const std::string name = shown.frames->active_camera();
    const float side = ImGui::GetFrameHeight();
    constexpr float MAX_NAME = 8.0F;
    const auto caption = ui::cut_to(
        ui::label_of(name), std::min(ImGui::GetFontSize() * MAX_NAME, ImGui::GetContentRegionAvail().x - 2 * side));
    const auto label = std::format("{} {}", ui::icon::CAMERA, caption);
    const float width = ui::button_width(label.c_str());
    const bool choice = shown.cameras.size() > 1;
    const float gap = ImGui::GetStyle().FramePadding.y;
    ui::flow(width + (choice ? gap + side : 0));
    const bool following = shown.frames->following();
    const auto tip = std::format("{} {}. Hold the right button to fly.", following ? "Following" : "Return to", name);
    if (tool_button("Camera", label.c_str(), following, tip.c_str(), width) && !following) {
        asked.follow = name;
    }
    if (!choice) {
        return;
    }
    ImGui::SameLine(0, gap);
    if (!ImGui::BeginCombo("###Cameras", nullptr, ImGuiComboFlags_NoPreview)) {
        ImGui::SetItemTooltip("Cameras");
        return;
    }
    for (const auto& camera : shown.cameras) {
        // manual: data, the pack's cameras
        if (ImGui::MenuItem(ui::label_of(camera).c_str(), nullptr, camera == name)) {
            asked.follow = camera;
        }
    }
    ImGui::EndCombo();
}

// Group square buttons on one background. In a narrower panel each button can still wrap.
void
begin_tools(int count, bool right) {
    const auto& style = ImGui::GetStyle();
    const float side = ImGui::GetFrameHeight();
    const float gap = style.FramePadding.y;
    const float width = static_cast<float>(count) * (side + gap) - gap;
    const float room = ImGui::GetContentRegionAvail().x;
    ui::flow(std::min(width, room));
    if (width <= room) {
        if (right) {
            ImGui::SetCursorPosX(ImGui::GetCursorPosX() + ImGui::GetContentRegionAvail().x - width);
        }
        const ImVec2 at = ImGui::GetCursorScreenPos();
        ImGui::GetWindowDrawList()->AddRectFilled(at, {at.x + width, at.y + side}, ImGui::GetColorU32(ImGuiCol_FrameBg),
                                                  style.FrameRounding);
    }
    ImGui::PushStyleVar(ImGuiStyleVar_ItemSpacing, {gap, style.ItemSpacing.y});
}

void
draw_settings(Shown& shown) {
    const auto textures = shown.frames->textures();
    if (!textures && !shown.editor) {
        return;
    }
    begin_tools(textures && shown.editor ? 2 : 1, false);
    if (textures) {
        draw_textures(shown, *textures);
    }
    if (shown.editor) {
        if (textures) {
            ui::flow(ImGui::GetFrameHeight());
        }
        window::draw_axes(*shown.editor);
    }
    ImGui::PopStyleVar();
}

void
draw_viewport_controls(Shown& shown, CompareBar& compare, Asked& asked) {
    auto* editor = shown.viewport_editor();
    const bool stream = shown.frames->stream_state().has_value();
    ImGui::BeginDisabled(shown.stale);
    int view = shown.frames->view();
    if (!shown.views.empty() && window::draw_view_picker(shown.views, &view)) {
        asked.view = view;
    }
    if (editor) {
        window::draw_marks_buttons(editor->marks);
    }
    window::draw_observer_toggle(*shown.frames, shown.observer);
    if (!stream && !shown.observer.on) {
        draw_settings(shown);
        draw_camera(shown, asked);
    }
    if (editor) {
        window::draw_key_view(*editor, *shown.frames);
    }
    ImGui::EndDisabled();
    if (stream) {
        return;
    }
    begin_tools(editor ? 4 : 2, true);
    if (editor) {
        shown.scene.focus |=
            tool_button("Scene", window::SCENE.icon, false, "Scene: fly over the source meshes in a separate tab");
        ImGui::BeginDisabled(shown.stale);
        compare.ask = window::draw_compare_menu(shown.compare.has_value(), compare.reading, compare.fetching);
        ImGui::EndDisabled();
        ui::flow(ImGui::GetFrameHeight());
    }
    window::draw_shot(shown.scene.shot, *shown.frames);
    ImGui::PopStyleVar();
    if (editor) {
        ImGui::BeginDisabled(shown.stale);
        if (shown.compare) {
            window::draw_lighting(*shown.compare, *shown.frames);
        }
        if (!shown.compare_why.empty()) {
            ui::draw_failure(headline(shown.compare_why), detail(shown.compare_why));
        }
        ImGui::EndDisabled();
    }
}

window::ViewFlight*
viewport_flight(Shown& shown) {
    if (shown.stale || (!shown.observer.on && shown.frames->stream_state())) {
        return nullptr;
    }
    auto& flight = shown.observer.on ? shown.observer.flight : shown.camera;
    const auto camera = shown.frames->view_camera();
    if (camera) {
        flight.camera = *camera;
    } else if (!shown.observer.on) {
        return nullptr;
    } else {
        flight.camera.width = shown.texture.width();
        flight.camera.height = shown.texture.height();
        flight.camera.fx = flight.camera.fy = static_cast<float>(shown.texture.height());
    }
    if (shown.observer.on) {
        const auto& pose = flight.fly.pose;
        flight.camera.eye = pose.position;
        flight.camera.forward = quatf_rotate(pose.rotation, vec3f_forward());
        flight.camera.up = quatf_rotate(pose.rotation, vec3f_up());
        flight.camera.right = quatf_rotate(pose.rotation, vec3f_right());
    } else if (shown.frames->following()) {
        transformf_t pose = transformf_identity();
        pose.position = flight.camera.eye;
        pose.rotation = quatf_looking(flight.camera.forward, flight.camera.up);
        if (flight.diagonal == 0) {
            window::start_camera(flight, pose, shown.frames->scene_box());
        } else {
            flight.fly.pose = pose;
        }
    }
    flight.changed = false;
    return &flight;
}

void
frame_selection(Shown& shown, window::ViewFlight& flight) {
    box3f_t box = shown.frames->scene_box();
    if (shown.editor && !shown.editor->selected.empty()) {
        if (const auto world = shown.frames->world(shown.editor->selected)) {
            const vec3f_t centre = mat4f_apply(&*world, {});
            constexpr float SHARE = 0.05F;
            const float radius = SHARE * fly_motion_start_speed(box) * FLY_MOTION_CROSSING_S;
            const vec3f_t half{radius, radius, radius};
            box = {.lo = vec3f_sub(centre, half), .hi = vec3f_add(centre, half)};
        }
    }
    if (!box3f_is_empty(box)) {
        window::frame_box(flight, box);
    }
}

void
draw_seek(window::Timeline& timeline, const Frames& frames) {
    if (!timeline.seek_to || !timeline.seeking_since || *timeline.seek_to <= timeline.from) {
        return;
    }
    const auto done = static_cast<float>(frames.index() - 1 - timeline.from);
    const auto total = static_cast<float>(*timeline.seek_to - timeline.from);
    const auto label = std::format("Seeking frame {}", *timeline.seek_to);
    const auto notice = ui::wait_notice(label, ImGui::GetTime() - *timeline.seeking_since, done / total);
    ImGui::PushID("seek");
    if (ui::draw_wait_notice(notice, true)) {
        timeline.seek_to.reset();
    }
    ImGui::PopID();
}

// What the selected camera sees, in the corner of `panel`; a click asks to look through it.
void
draw_corner(Shown& shown, const ImRect& panel, Asked& asked) {
    auto* editor = shown.active_editor();
    shown.corner.camera = editor && !shown.compare ? window::corner_camera(*editor, *shown.frames) : "";
    if (window::draw_camera_view(shown.corner, shown.frames->frame(), panel)) {
        asked.follow = shown.corner.camera;
    }
}

void
draw_frame_controls(Shown& shown) {
    if (shown.stale) {
        return;
    }
    if (shown.editor) {
        window::key_view_key(*shown.editor);
    }
    draw_seek(shown.timeline, *shown.frames);
}

struct DrawnViewport {
    bool observer_moved = false;
    std::optional<ImVec2> notice_at = {};
};

// The frame or comparison, with the editor's handles and tools.
DrawnViewport
draw_viewport(Shown& shown, const std::optional<window::BoardLink::Status>& status, CompareBar& compare, Asked& asked,
              const std::optional<ui::MessageMark>& mark) {
    if (draw_wait(shown, status) != window::Waiting::Shown) {
        return {};
    }
    draw_viewport_controls(shown, compare, asked);
    draw_frame_controls(shown);
    auto* editor = shown.active_editor();
    const ImVec2 at = ImGui::GetCursorScreenPos();
    auto* flight = viewport_flight(shown);
    const bool look = editor && editor->handle == window::Handle::Look;
    if (flight && std::exchange(flight->frame_selected, false)) {
        frame_selection(shown, *flight);
        asked.jump = flight->changed;
    }
    const window::FrameRect rect = shown.compare ? window::draw_compare(*shown.compare, shown.texture, *shown.frames,
                                                                        shown.observer.on, flight, look)
                                                 : window::draw_frame(shown.texture);
    if (flight && !shown.compare) {
        window::navigate(*flight, ImGui::IsWindowFocused(), look);
    }
    const ImRect seen = ImGui::GetCurrentWindow()->InnerClipRect;
    shown.frame_visible =
        std::max(0.0F, std::min(rect.max.y, seen.Max.y) - std::max(rect.min.y, seen.Min.y)) / (rect.max.y - rect.min.y);
    if (!shown.link) {
        const auto now = std::chrono::steady_clock::now();
        if (!shown.open_s) {
            shown.open_s = std::chrono::duration<double>(now - shown.asked_at).count();
        }
        // A scene's engine frames counted as a live stream's are, for its fps.
        shown.meter.saw(static_cast<int>(shown.frames->drawn()), now, now);
    }
    shown.toolbox_over_picture = false;
    ImVec2 notice_at = at;
    if (editor) {
        window::draw_handles(*editor, *shown.frames, rect, !shown.compare);
    }
    if (auto* tools = shown.viewport_editor()) {
        ImGui::SetCursorScreenPos({at.x, rect.min.y});
        ImGui::BeginDisabled(shown.stale);
        window::draw_toolbox(*tools);
        ImGui::EndDisabled();
        shown.toolbox_over_picture = ImGui::GetItemRectMax().x > rect.min.x;
        notice_at.x = ImGui::GetItemRectMax().x + ImGui::GetStyle().ItemSpacing.x;
    }
    draw_corner(shown, {{at.x, rect.min.y}, seen.Max}, asked);
    if (mark && rect.max.y - rect.min.y >= ImGui::GetFrameHeight()) {
        const ImVec2 pad = ImGui::GetStyle().FramePadding;
        ui::draw_message_mark(*mark, {rect.min.x + pad.x, rect.max.y - pad.y}, rect.max.x - rect.min.x - 2 * pad.x);
    }
    return {.observer_moved = shown.observer.on && shown.observer.flight.changed, .notice_at = notice_at};
}

// The editor's tick: its keys and the Edit menu applied, its save stepped, then its
// placements, camera paths and timelines synced to the frames.
void
edit_tick(window::Editor& editor, Shown& shown, const window::EditMenu& menu, bool* ok) {
    window::EditAsk ask = window::edit_keys(editor);
    ask.save |= menu.save;
    window::apply(editor, ask);
    window::step_save(editor);
    // The observer's view is not one to key.
    editor.path.key_asked &= shown.active_editor() != nullptr;
    // A seek under way lands first: the view is keyed at the time it was taken to.
    if (!shown.timeline.seek_to) {
        window::step_key_view(editor, *shown.frames);
    }
    if (shown.active_editor()) {
        *ok &=
            window::sync(editor, [&shown](const std::string& object, const transformf_t& local, const Driven& driven) {
                return shown.frames->stage_place(object, local, driven);
            });
        // Scene reads the engine's placements each tick. Give it ticks between processed draws during its drag.
        if (!shown.scene.dragging || std::chrono::steady_clock::now() >= shown.next_placement_draw) {
            *ok &= shown.frames->draw_placements();
            constexpr auto PLACEMENT_REST = std::chrono::milliseconds(50);
            shown.next_placement_draw = std::chrono::steady_clock::now() + PLACEMENT_REST;
        }
        *ok &= window::sync_paths(
            editor,
            [&shown](const std::string& camera, Frames::PoseAt pose) {
                return shown.frames->fly(camera, std::move(pose));
            },
            [&shown](const std::string& camera) { return shown.frames->land(camera); });
        for (const auto& [camera, keys] : editor.path.flown) {
            shown.frames->cover(static_cast<uint32_t>(std::lround(editor::path_end(keys) * editor::MS_PER_S)));
        }
        if (editor.scratch != nullptr) {
            *ok &= window::sync_timelines(editor, *shown.frames, editor.scratch->path());
        }
    }
}

// The open scene's tick after its panels: what they and the Edit menu asked of
// it, a live board's link driven, the observer's and the editor's moves
// applied, and the frame uploaded when it changed.
void
apply_shown(Shown& shown, const Folders& folders, Asked asked, bool moved, bool was_on, const window::EditMenu& menu,
            bool* ok) {
    asked.observe = moved || shown.observer.on != was_on;
    drive_link(shown, folders);
    // Uploaded after the frame is drawn, for the observer's input over it; still this tick's picture.
    bool changed = apply(*shown.frames, shown.timeline, shown.observer, asked, ok);
    if (!asked.follow.empty()) {
        if (shown.frames->is_active(asked.follow)) {
            *ok &= shown.frames->view_from(std::nullopt);
        } else if (shown.source) {
            *ok &= shown.frames->choose_camera(asked.follow);
            shown.source->render.camera = shown.frames->active_camera();
        }
        shown.camera = {};
    } else if (!shown.observer.on && std::exchange(shown.camera.changed, false)) {
        *ok &= shown.frames->view_from(shown.camera.fly.pose, asked.jump);
    }
    if (shown.editor) {
        edit_tick(*shown.editor, shown, menu, ok);
    }
    // Whatever drew this tick, the panels' seeks and plays included.
    changed |= shown.frames->drawn() != shown.uploaded;
    if (changed) {
        shown.texture.upload(shown.frames->frame());
        shown.uploaded = shown.frames->drawn();
        // From the first frame shown on, a later refusal leaves it in view.
        shown.wait.drew = true;
    }
    if (shown.source) {
        window::step_camera_view(shown.corner, *shown.frames, *shown.source);
    }
}

// Ends the tick's frame; with `picture`, also reads back what it drew, left
// empty, and said, when it could not be.
void
end_frame(window::Gpu& gpu, std::optional<window::Picture>* picture) {
    if (picture == nullptr) {
        gpu.end_frame();
        return;
    }
    std::string why;
    *picture = gpu.end_frame_read_back(&why);
    if (!*picture) {
        log::error(std::format("cannot read the window back: {}", why));
    }
}

// The Project panel over `view`: an asset picked takes the selection from
// `editor`'s object; what it asked. `open_scene` is the scene shown.
window::ProjectAsk
draw_project_panel(DockPanels& panels, window::ProjectView& view, window::Editor* editor,
                   const window::OpenScene& open_scene) {
    window::ProjectAsk ask;
    if (!panels.is_open(Panel::Project)) {
        return ask;
    }
    if (panels.begin(Panel::Project)) {
        ask = window::draw_project(view, open_scene);
        if (ask.selected && editor != nullptr) {
            editor->selected.clear();
        }
    }
    ImGui::End();
    return ask;
}

// A scene file that draws no mesh yet, open without autana, whose pack tool
// refuses one: what opened it, its objects as its file has them, and the one selected.
struct EmptyScene {
    Options options;
    std::vector<editor::Object> objects;
    window::ObjectTree tree;
    std::string selected;

    void
    update(project::Outline outline) {
        objects.clear();
        for (auto& row : outline.objects) {
            auto& object = objects.emplace_back();
            object.path = std::move(row.name);
            object.parent = std::move(row.parent);
            object.components = std::move(row.components);
        }
        tree = window::object_tree(objects);
    }
};

// The Outliner: `source`'s objects, or `editor`'s, or `empty`'s, or why `shown` has none; empty with nothing
// shown. Under them, why the last change asked of `menu` was not made.
void
draw_outliner_panel(DockPanels& panels, const Shown* shown, window::Editor* editor, window::SourceView* source,
                    EmptyScene* empty, window::OutlinerMenu& menu) {
    if (!panels.is_open(Panel::Outliner)) {
        return;
    }
    if (panels.begin(Panel::Outliner)) {
        if (source != nullptr || editor != nullptr || empty != nullptr) {
            ui::filter_box(menu.filter, ui::icon::SEARCH);
        }
        if (source != nullptr) {
            window::draw_source_outliner(*source, menu.filter);
        } else if (editor != nullptr) {
            window::draw_outliner(*editor, menu);
        } else if (empty != nullptr) {
            window::draw_objects(empty->tree, empty->objects, menu, empty->selected, nullptr);
        } else if (shown != nullptr) {
            ImGui::TextWrapped("%s", shown->editor_why.c_str());
        }
        if (!menu.why.empty()) {
            ImGui::TextWrapped("%s", menu.why.c_str());
        }
        if (menu.held && editor != nullptr) {
            ui::draw_wait_notice(window::save_notice(*editor));
        }
    }
    ImGui::End();
}

// The one Inspector, its mode the selection's: the asset selected in `view`
// (its import read into `folder`), or `editor`'s or `source`'s object; a live
// board has no project, so no `view`. The scene a Used by link asked to open, if any.
std::optional<std::filesystem::path>
draw_inspector_panel(DockPanels& panels, window::ProjectView* view, const window::InspectorScene& scene,
                     const window::SourceView* source, const std::filesystem::path& folder) {
    std::optional<std::filesystem::path> open;
    if (!panels.is_open(Panel::Inspector)) {
        return open;
    }
    if (panels.begin(Panel::Inspector)) {
        if (view != nullptr && !view->selected.empty()) {
            open = window::draw_asset_inspector(*view, folder, scene);
        } else if (scene.editor != nullptr) {
            window::follow_driven(*scene.editor, *scene.frames);
            window::draw_inspector(*scene.editor, scene.folded);
        } else if (source != nullptr) {
            window::draw_source_inspector(*source);
        }
    }
    ImGui::End();
    return open;
}

// The import `mesh` is drawn from already: itself, or its source's first among `assets`; empty for none.
std::filesystem::path
known_import(const std::filesystem::path& mesh, const std::vector<project::Asset>& assets) {
    if (project::kind_of(mesh) == project::AssetKind::Import) {
        return mesh;
    }
    const auto source = std::ranges::find(assets, mesh, &project::Asset::path);
    return source == assets.end() || source->imports.empty() ? std::filesystem::path() : source->imports.front();
}

// A scene file and its text.
struct SceneText {
    std::filesystem::path file;
    std::string text;
};

// `scene`'s text with `ask` made, a mesh added drawn from `import`; none, with `why` set, when it is refused.
std::optional<std::string>
changed_scene(const SceneText& scene, const window::ObjectAsk& ask, const std::filesystem::path& import,
              std::string* why) {
    const std::string& text = scene.text;
    const auto added = [&](std::string_view wanted, const std::vector<std::string>& component) {
        std::vector<std::string> lines = {"[[objects]]",
                                          std::format("name = \"{}\"", editor::free_object_name(text, wanted)), ""};
        lines.insert(lines.end(), component.begin(), component.end());
        return editor::with_object(text, lines, why);
    };
    switch (ask.task) {
        case window::ObjectTask::AddCamera: return added("camera", {"[objects.camera]"});
        case window::ObjectTask::AddLight: return added("light", {"[objects.light]", "type = \"directional\""});
        case window::ObjectTask::Duplicate:
            return editor::with_copy(text, ask.object, editor::free_object_name(text, ask.object), why);
        case window::ObjectTask::Rename: return editor::with_renamed(text, ask.object, ask.name, why);
        case window::ObjectTask::Delete: return editor::without_object(text, ask.object, why);
        case window::ObjectTask::AddMesh: break;
    }
    const std::string name = editor::free_object_name(text, utf8(ask.mesh.stem().stem()));
    return editor::with_object(text, project::mesh_object(name, import, scene.file.parent_path()), why);
}

// Why `ask` is not made to `scene`, a mesh added drawn from `import`, empty for
// one still to be written; empty when it can be. Nothing is written.
std::string
change_refused(const SceneText& scene, const window::ObjectAsk& ask, const std::filesystem::path& import) {
    const bool adds = ask.task == window::ObjectTask::AddMesh;
    // Their pack tool takes every mesh from the list autana made, which has what their own scenes draw, as they draw it.
    if (adds && (!project::demos_around(ask.mesh).empty() || !project::demos_around(scene.file).empty())) {
        return std::format("the demo project's scenes take no more meshes: add {} to a project of your own",
                           utf8(ask.mesh.filename()));
    }
    std::string why = adds && import.empty() ? project::import_refused(ask.mesh) : "";
    if (why.empty()) {
        (void)changed_scene(scene, ask, import.empty() ? scene.file.parent_path() / NEW_IMPORT : import, &why);
    }
    return why;
}

// Whether `refused` is about `file`, empty for none: one that does not say begins with the file it names.
bool
is_about(const Refusal& refused, const std::filesystem::path& file) {
    return !file.empty() && (refused.file == file || refused.why.starts_with(utf8(file)));
}

// Why `ask` cannot take its object's name from the scene: a track of one of
// `timelines` moves it, or one under it, by that name below a role's object.
// Empty when none does.
std::string
timeline_naming(const std::map<std::string, editor::Timeline>& timelines, const window::ObjectAsk& ask) {
    if (ask.task != window::ObjectTask::Rename && ask.task != window::ObjectTask::Delete) {
        return "";
    }
    for (const auto& [director, timeline] : timelines) {
        for (const editor::Track& track : timeline.tracks) {
            if (("/" + track.path + "/").find("/" + ask.object + "/") != std::string::npos) {
                return std::format("{} moves {} by its name, in {}", director, ask.object,
                                   utf8(timeline.keys_toml.filename()));
            }
        }
    }
    return "";
}

// The window's state between ticks: the open project and its scene, a live
// board, or the start panel's.
class Window {
  public:
    // A `scripted` window (--ticks, a recipe) neither updates nor remembers
    // what it opened, and its `store` keeps nothing; its settings and
    // recordings go in `config` when given, and View records inside the hold
    // `lock_token` names when given.
    Window(window::Gpu& gpu, window::Store& store, const Options& options, bool scripted,
           const std::filesystem::path& config = {}, const std::string& lock_token = "");
    // Opens `options`' file: a loupe.project.toml as the project, or a scene or
    // recording in place of the open one, in the open project when it lies
    // under its roots and in an untitled project around its folder otherwise.
    // A scene opens once its pack has built off this thread. What became of
    // it, said on the start panel or in the viewport when it did not open,
    // take_landed() gives.
    void open(const Options& options);

    // Whether the last open asked for opened, once known: at once, or when
    // its build lands or is stopped. Each result is given once.
    std::optional<bool>
    take_landed() {
        return std::exchange(landed_, std::nullopt);
    }

    // Shows `reserved.board` live in place of the open scene, inside the
    // lock its token names when not empty; false, said on the start panel,
    // when it did not start.
    bool attach(const window::Reserved& reserved);
    // One tick's panels, then the file they asked for; with `picture`, also
    // what the tick drew, which stays empty when it could not be read back.
    void tick(std::optional<window::Picture>* picture = nullptr);
    // Closes the open project; false when a run failed along the way.
    bool finish();
    // What the last tick left on screen.
    Observed observe() const;
    // Which screen the window is on, as Observed::screen names it.
    const char* screen() const;
    // `line` to the live board's console, as its controls send theirs; false
    // without a live board or once its link is closed.
    bool send_board(const std::string& line);

    // Whether the window closes now: asked to (ask_quit()), or by Restart to
    // update, whose staged build finish() puts in and starts.
    bool
    quit() const {
        return quit_ || restart_;
    }

    // A window close asks about unsaved changes, like closing the project.
    void ask_quit();

    // About shows `copy`'s update, as a scripted window's story: read from
    // its folder, never checked or applied.
    void show_update(update::Copy copy);

    // Fetches demos' sources through a story's stand-in for GitHub.
    void
    fetch_demos(Script::DemoFetch through) {
        demo_sources_.use(std::move(through.fetch));
        source_fetch_.say_waited(through.waited_s);
    }

  private:
    // Has the store write the window's place, the panels' and what is open when they changed, looking `every_s` seconds.
    void remember_window(double every_s);
    // Gives the store, and `reselect_`, the open project and scene as they stand.
    void remember_open();
    // How `options`' scene was left: by the one just closed when it opens again, else as
    // remembered. A camera or a view `options` names goes before it.
    window::SceneLeft left_at(const Options& options) const;
    // Which panels have something to show, for the Window menu; without a project the dock goes.
    void offer_panels();
    // Every panel as the default layout has it, those of the open scene included.
    void reset_layout();
    // The project's docked panels and its scene's tick.
    void draw_docked(const window::EditMenu& menu);
    void draw_debugger_panel(const std::optional<window::BoardLink::Status>& status);
    // The viewport: the shown frame, its wait, or what to open; true when the observer moved.
    bool draw_viewport_panel(const std::optional<window::BoardLink::Status>& status, Asked& asked);
    // The scene or source being opened, how long it has taken, and Cancel.
    void draw_opening(const std::filesystem::path& scene);
    std::optional<ui::MessageMark> rebuild_mark(const Shown& shown) const;
    void draw_rebuild_refusal(const Shown& shown, std::optional<ImVec2> at);
    // The Viewport with no scene: the refusal, what kept a demo project from
    // its refresh, or a hint, each with the buttons that mend it.
    void draw_refusal();
    // The hint alone, or the demo project's scenes when that is the one open.
    void draw_nothing_open();
    void draw_recovery();
    void draw_build_notice();
    void draw_demo_choices(const project::DemosOpened& opened, const project::Project& project);
    // The Outliner, the Project panel and the Inspector, one selection across
    // them; `object_before` is the object selected before this tick's panels.
    void draw_selection_panels(const std::string& object_before, Asked& asked);
    // The Project panel over `view`; `object_before` is the object selected as the tick began.
    void draw_assets(window::ProjectView& view, window::Editor* editor, const std::string& object_before);
    // Does `then` once the scene is saved or its changes discarded. Cancel drops the request.
    void when_saved(std::function<void()> then);
    void open_file(const Options& asked);
    window::Closing draw_closing() const;
    void follow_closing(window::Closing pressed);
    // What the menus, the start panel, the panels and the dialogs asked, after the tick.
    void follow(const window::FileMenu& file, const window::Start& start);
    // The file picked on the start panel, the Project panel or a dialog, or dropped on the window,
    // which opens with the provider's defaults; the dialogs for other files are followed.
    std::optional<std::filesystem::path> picked_file(const window::Start& start);
    // The object selected in the scene's editor, or the source's; empty with none.
    std::string selected_object() const;
    // Opens the project `file`; false, said on the start panel, when it does not read.
    bool open_project(const std::filesystem::path& file);
    // Opens the scene last open in the project, while it is there, with `options`' flags.
    void open_last_scene(Options options);
    // Opens the demo project in `folder`, made there first when it is no copy,
    // once it has been refreshed off this thread (take_demos()); then `scene`,
    // one of its scenes, when given. A copy made for the dialog says there why
    // it failed, the open project staying open.
    void open_demos(const std::filesystem::path& folder, bool from_dialog, std::optional<Options> scene = {});
    // Takes the demo project's copy and refresh once they have landed, and opens it.
    void take_demos();
    void show_demos(const window::DemoProject::Landed& landed);
    // Opens the dialog on a folder with no demos in it yet, beside the open demo project when there is one.
    void ask_demos();
    // What the start panel (`ask`) and the demo project's dialog asked for this tick.
    void follow_demos(bool ask);
    // What the start panel or the File menu (`ask`) and the New Project dialog asked for this tick.
    void follow_new_project(bool ask);
    // Makes the change the Outliner asked for this tick in the open scene's file, as one undo step, and opens it again.
    // It waits for a save under way, and for one of the moves not saved yet.
    void follow_outliner();
    // Makes `ask` in the scene `opened` was opened with, and opens it again; why not goes in the Outliner.
    void change_object(const window::ObjectAsk& ask, const Options& opened);
    // Follows the open scene's file, and the history's, where a rename in the Project panel took them.
    void follow_rename(const project::Renamed& renamed);
    // What the Project panel's menus wait for.
    window::OpenScene held_scene() const;
    // Makes the dialog's project and opens it, on a first scene when its folder has none.
    void make_project();
    // Opens `options`' scene without autana when it draws no mesh yet; false for any other.
    bool open_empty(const Options& options);
    // Scans the project again when its files changed, and reads the open empty scene again.
    void follow_files();
    // Copies what was dropped and imports what came or changed; the open scene opens again when it draws one made anew.
    void follow_imports();
    // Whether opening the open scene again now would take something from the
    // person editing it: a drag, a name being typed, or a move undone that can be done again.
    bool in_hand() const;
    // Takes `scene`, the open one, as outdated when it draws one of the imports `made` anew.
    void outdate(const std::vector<std::filesystem::path>& made, const std::filesystem::path& scene);
    // Takes what is held over the window or was dropped on it, for the Project panel to say which folder it is over.
    void take_held();
    // What was dropped on the window this tick: into the project, on the folder it is over; else the file to open, if any.
    std::optional<std::filesystem::path> follow_drop();
    // Reads the open empty scene again: opened in full once it draws a mesh.
    void follow_empty();
    // The scene file the window shows; empty for none, as over a live view.
    std::filesystem::path open_scene_file() const;
    // The scene the open editor edits, whose sources Compare and the Scene tab read; empty for none.
    std::filesystem::path edited_scene() const;
    // What the open scene was opened with; none with none open.
    std::optional<Options> opened_options() const;
    // Puts the folder the dialog's Browse... picked in its field.
    void pick_demo_folder(const std::filesystem::path& picked);
    // Makes `opened` the open one, its roots scanned and watched, and its checkout the tools'.
    void use_project(project::Project opened);
    // Opens `options`' scene in the open project, in place of the open scene:
    // a recording at once, a scene once its pack has built off this thread
    // (take_open()).
    void open_scene(const Options& options);
    bool waiting_for_packages(const Options& options);
    void start_open();
    struct Opening;
    void take_rebuild(const Opening& opening, Built built);
    // Takes the open's build once it has landed, and shows its scene.
    void take_open();
    // Shows `frames`, `options`' scene opened `asked_at`, as the open one, its
    // editor over what was `read`, none for a recording; refused for `why` when null.
    void show_opened(const Options& options, std::unique_ptr<Frames> frames, const Refusal& refused,
                     std::chrono::steady_clock::time_point asked_at, std::optional<editor::SceneRead> read = {},
                     std::optional<PreparedScene> prepared = {});
    // Opens `options`' source file in place of the open scene, read off this thread (take_source()).
    void open_source(const Options& options, std::chrono::steady_clock::time_point asked_at);
    // Takes the source file once it has been read, and shows it.
    void take_source();
    // What the source view asked: it is turned, or read again with its images in the folder picked; both are kept.
    void follow_source(const window::SourceAsk& ask);
    void follow_compare(window::CompareAsk ask);
    // Reads `other`, or the scene's own sources when empty, off this thread to stand beside it (take_reference()).
    void compare_with(const std::filesystem::path& other);
    void take_reference();
    void locate_textures(const std::filesystem::path& folder);
    void keep_source_settings();
    // Stops a scene or a demo project opening, so nothing opens when its work lands.
    void stop_opening(bool keep_rebuild = false);
    // `options` as a scene opens with in this window: its frames written to the scratch folder.
    Options frame_options(const Options& options) const;
    // Writes the open project where Save Project As... picked, as loupe.project.toml.
    void save_project_as(const std::filesystem::path& picked);
    // Closes the open scene, if any.
    void close();
    // Close Project waits for a live link to drain.
    void leave();
    // Starts a board listing when asked, off this thread; takes it when done.
    void list_boards();
    // Shows the board View was pressed for, live. A person's reservation is
    // first taken off this thread, so the link runs inside it.
    void view_asked();
    // Opens the window under all the others, over the whole viewport; end it with ImGui::End().
    void begin_window();
    // Notes when the live board's stream last brought a frame.
    void count_frames();
    // Closes the open project and its scene, back to the start panel.
    void close_project();
    // The Console, when open: under the viewport when it opens over a project, over the start panel otherwise.
    void draw_console();
    // Packages, when open: listed as it opens and after each Refresh.
    void draw_packages();
    // The project's undo and redo, from the Edit menu or Ctrl+Z, Ctrl+Y and
    // Ctrl+Shift+Z; not while a drag is under way.
    void undo_redo(const window::EditMenu& menu);
    // Why a step that writes `file` waits: for the save under way, or for one not made (step_refused()); empty when
    // it can be taken.
    std::string undo_waits(const std::filesystem::path& file) const;
    // Takes back why the last Undo or Redo waited, once it need not.
    void let_undo_go();
    // Takes a look at the project's autana once it has landed (window/autana_choice.hpp),
    // then opens the scene that waited for it.
    void take_autana();
    void answer(const window::AutanaQuestion& question, window::AutanaAnswer answer);
    // Each tick: after a change of what the project runs, whoever made it, the
    // rows are listed again and the open scene opens again over its tools.
    void follow_autana();
    // Says what could not be kept or done in the settings or the project's file, where the user is looking.
    void say_unkept(const std::string& why);
    // Whether the refused scene's project runs another autana, which Use bundled leaves.
    bool offers_bundled() const;
    // The project runs the autana bundled with Loupe, its file's autana line
    // taken out with `drop_line`; a scene that waited opens.
    void use_bundled(bool drop_line = false);
    std::optional<window::ProjectAutana> project_autana() const;
    void draw_looking();
    // Each tick: Packages' Add..., and Update and Remove on a fetched row.
    void step_add();
    void step_fetched();
    // Remove on `copy`, or on `folder`, fetched, whose deletion is settled.
    void remove_package(const packages::Copy& copy);
    void remove_fetched(const std::filesystem::path& folder);
    // Takes the autana line out of the project's file.
    void drop_named();
    // Whether the open scene's editor holds changes its files do not, those being saved included.
    bool scene_unsaved() const;
    bool scene_saving() const;
    // Why the open scene, with unsaved changes, is not closed for another file.
    std::string scene_busy() const;
    // The Edit menu as it stands: shown with a project open, its undo and redo
    // held while Packages refreshes or a scene opens, Save with a scene's editor not dragging.
    window::EditMenu edit_menu() const;
    // Takes Packages' job once it is done: its rows, and after a Refresh what
    // it said and the scene it closed, opened again; then selects a row.
    void take_packages();
    // `drop_line`: once `folder` is in use, its line leaves the project's file.
    void prepare_package(const std::filesystem::path& folder, bool drop_line = false);
    void take_renderer();
    void say_no_renderer(const window::Prepared& got, bool cancelled);
    void use_renderer(const window::Prepared& got);
    void choose_package();
    void confirm_package();
    // Selects the row of the checkout a refusal or Refresh is about, else the
    // open project's, else the bundled one.
    void select_package();
    // Says `refused` where the window says what did not open, Open demo project under it for a scene's own files.
    void say_refusal(Refusal refused);
    // `options`' scene refused for `why`; kept for Packages to open again when
    // its checkout writes formats this Loupe does not read.
    void refuse(const Options& options, const Refusal& refused);
    // The user's folders, and the open and recent projects' choices and files.
    packages::Known known_autanas() const;
    // Starts Refresh on `copy` off this thread, closing the open scene first
    // when its tools run from that checkout.
    void refresh_package(const packages::Copy& copy);
    // Runs `work`, which moves the checkout `folder` and says how that went, as refresh_package() does.
    void move_package(
        const std::filesystem::path& folder,
        std::function<bool(const std::filesystem::path& scratch, const std::stop_token& stop, std::string* said)> work);
    // What About asked of the update this tick: another channel followed
    // (`follow_changed`); Check now; Restart to update, done by finish().
    void act_on_update(update::Updater& updater, bool follow_changed);

    window::Gpu& gpu_;
    window::Store& store_;
    double remembered_s_ = 0; // when remember_window() last ran
    ui::FoldedLists folded_lists_;
    // A window run's stand-in for -o: autana's close writes the last frame, to
    // stdout without -o, and with it the engine's stdout beside the image
    // (out.bmp.console). Both go here: the image unwanted, until autana can
    // close a run without writing one, the engine's stdout read into the log.
    Scratch scratch_;
    std::optional<size_t> checkpoint_mb_;
    Folders folders_;
    window::AutanaChoice autana_;
    // The scene asked for while its project's autana was looked at.
    std::optional<Options> waiting_;
    update::Copy copy_;
    // Only a window someone uses updates and remembers what it opened.
    bool scripted_ = false;
    window::About about_;
    std::optional<update::Updater> updater_;
    bool restart_ = false, quit_ = false;
    std::function<void()> closing_; // what when_saved() put off; none when nothing waits
    Library library_;
    window::Attach attach_;
    // The last board listing's time and View's last reservation's, in seconds.
    std::optional<double> listed_s_, ready_s_;
    Refusal refusal_; // said until something opens; none with no `why`
    window::DemoProject demos_;
    window::NewProject new_project_;
    window::OutlinerMenu outliner_;
    std::optional<window::Dropped> dropped_; // on the window this tick
    // Before shown_, whose Scene tab reads through them.
    project::DemoSources demo_sources_;
    window::SourceFetch source_fetch_{demo_sources_};
    window::SourceProgress source_progress_; // the open scene's, this tick
    // Before shown_: the open scene's editor holds references into the project's work.
    std::optional<window::ProjectView> project_;
    std::optional<Shown> shown_;
    std::optional<EmptyScene> empty_; // in place of shown_, never beside it
    std::optional<double> leaving_;   // when leave() asked a recording to end
    int scene_opens_ = 0;             // the scenes opened, for a recipe to see one opened again
    int ticks_ = 0;                   // the ticks drawn, for a recipe to see the window go on while a scene opens
    // The asset the Project panel asked to open, opened after the tick.
    std::optional<std::filesystem::path> open_asset_;
    DockPanels panels_;
    TimePanels time_panels_{.panels = panels_};
    // The open scene's engine output, read into the log each tick.
    std::optional<log::Tail> engine_out_;
    window::Console console_;
    window::Packages packages_;

    // A scene being opened, its pack building and its files read in open_job_: what was asked, and when.
    struct Opening {
        Options options;
        std::chrono::steady_clock::time_point asked_at;
        bool rebuilding = false;
        std::optional<Rebuilding> replacement = {};
    };

    std::optional<Opening> opening_;
    // A source file being read, or shown: in place of shown_, never beside it.
    window::BackgroundJob<window::SourceRead> source_job_;
    std::optional<window::SourceView> source_;
    window::SourceAsk source_ask_;
    // The reference being read to stand beside shown_.
    window::BackgroundJob<window::ReferenceRead> reference_job_;
    window::CompareAsk compare_ask_ = window::CompareAsk::None;
    packages::BuildProgress open_progress_;
    window::BackgroundJob<Built> open_job_;
    // Whether the last open asked for opened, once that is known (take_landed()).
    std::optional<bool> landed_;

    // A scene to open again once Refresh has moved `checkout`, the checkout
    // its pack builds from: one its formats refused, or one Refresh closed.
    struct Reopen {
        Options options;
        std::filesystem::path checkout;
    };

    std::optional<Reopen> reopen_;
    std::string undo_held_;           // why the last Undo or Redo waits for a save; empty for none
    std::filesystem::path undo_file_; // what it would write

    // How the scene open last was left, for when it opens again; `object`, when set, is selected in its place.
    struct Reselect {
        std::filesystem::path scene;
        std::string object;
        std::optional<window::SceneLeft> left;
    } reselect_;

    std::filesystem::path outdated_; // the open scene, when a mesh it draws was made since it opened; empty for none
    bool ok_ = true;
};

// The folders a window keeps its files in, its settings in `config` when given.
Folders
folders_in(const std::filesystem::path& config) {
    Folders found = window::folders();
    if (!config.empty()) {
        found.config = config;
    }
    return found;
}

Window::Window(window::Gpu& gpu, window::Store& store, const Options& options, bool scripted,
               const std::filesystem::path& config, const std::string& lock_token)
    : gpu_(gpu), store_(store), checkpoint_mb_(options.checkpoint_mb), folders_(folders_in(config)),
      autana_(folders_.config, fetched_in(folders_.config, scripted)),
      copy_{.id = build_id(folders_.exe_dir), .exe = exe_path(), .config = folders_.config}, scripted_(scripted),
      library_(library(folders_)) {
    attach_.lock_token = lock_token;
    if (std::optional<window::Arrangement> kept = store_.read<window::Arrangement>(PANELS_PLACE)) {
        panels_.restore(std::move(*kept));
    }
    folded_lists_ = store_.read<ui::FoldedLists>(FOLDED_LISTS_PLACE).value_or(ui::FoldedLists{});
    // The last listing at once, a new one under way: the pool can take seconds to answer.
    if (!scripted_ && !copy_.config.empty()) {
        attach_.list = kept_boards(copy_.config / BOARDS_FILE);
        attach_.listed = !attach_.list.boards.empty();
        attach_.refresh = true;
    }
    if (!scripted_ && !copy_.config.empty() && !log::sink().open_file(copy_.config / LOG_FILE)) {
        log::warn(std::format("cannot write the log in {}", utf8(copy_.config / LOG_FILE)));
    }
    if (!scripted_) {
        demo_sources_.use(
            [](const std::filesystem::path& log, const std::stop_token& stop) { return update::curl(log, stop); });
    }
    about_.version = version_line(copy_.id);
    if (!scripted_ && update::can_update(copy_)) {
        about_.updated = update::settle(copy_).value_or("");
        updater_.emplace(copy_, update::curl_checks(copy_), start_unwaited).check();
    }
    about_.can_update = updater_.has_value();
}

void
Window::show_update(update::Copy copy) {
    updater_.reset();
    copy_ = std::move(copy);
    about_.version = version_line(copy_.id);
    about_.can_update = true;
    updater_.emplace(
        copy_,
        [](const std::stop_token&) -> update::Fetch {
            return [](const std::string&, const std::string&, const std::filesystem::path&, std::string* why) {
                *why = "a story asks no one";
                return false;
            };
        },
        [](const std::filesystem::path&, const std::vector<std::string>&) { return false; });
}

void
Window::remember_window(double every_s) {
    if (store_.keeps() && ImGui::GetTime() - remembered_s_ >= every_s) {
        remembered_s_ = ImGui::GetTime();
        store_.keep(WINDOW_PLACE, gpu_.place());
        store_.keep(PANELS_PLACE, panels_.arrangement());
        store_.keep(FOLDED_LISTS_PLACE, folded_lists_);
        remember_open();
    }
    store_.tick();
}

void
Window::remember_open() {
    if (project_ && !project_->work.docs.project.file.empty()) {
        if (const std::filesystem::path scene = open_scene_file(); !scene.empty()) {
            project_->left.scene = utf8(scene);
        }
        window::keep(store_, project_->work.docs.project.file, project_->left);
    }
    if (!shown_ || shown_->frames->stream_state()) {
        return;
    }
    if (const std::optional<Options>& source = shown_->source) {
        reselect_.scene = source->scene;
        reselect_.left = left_of(*shown_);
        window::keep(store_, source->scene, *reselect_.left);
    }
}

window::SceneLeft
Window::left_at(const Options& options) const {
    const bool again = reselect_.scene == options.scene;
    window::SceneLeft left =
        again && reselect_.left ? *reselect_.left : window::scene_left(store_, folders_.config, options.scene);
    if (again && !reselect_.object.empty()) {
        left.object = reselect_.object;
    }
    apply_open_flags(left, options.render, again);
    return left;
}

void
Window::act_on_update(update::Updater& updater, bool follow_changed) {
    if (follow_changed && !updater.set_follow(about_.follow)) {
        log::error(std::format("cannot save the update setting in {}", utf8(copy_.config)));
    }
    if (about_.check_now) {
        updater.check();
    }
    if (about_.cancel) {
        updater.cancel();
    }
    if (about_.restart) {
        when_saved([this] { restart_ = true; });
    }
}

void
Window::count_frames() {
    if (!shown_ || !shown_->link) {
        return;
    }
    shown_->meter.saw(shown_->frames->count(), shown_->arrived, std::chrono::steady_clock::now());
}

void
Window::begin_window() {
    const ImGuiViewport* viewport = ImGui::GetMainViewport();
    ImGui::SetNextWindowPos(viewport->WorkPos);
    ImGui::SetNextWindowSize(viewport->WorkSize);
    // Docked panels stand on the empty dock's background.
    const ImGuiCol background = project_ || shown_ ? ImGuiCol_DockingEmptyBg : ImGuiCol_WindowBg;
    ImGui::PushStyleColor(ImGuiCol_WindowBg, ImGui::GetStyleColorVec4(background));
    ImGui::Begin(TITLE, nullptr,
                 ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoMove | ImGuiWindowFlags_MenuBar
                     | ImGuiWindowFlags_NoDocking | ImGuiWindowFlags_NoBringToFrontOnFocus);
    ImGui::PopStyleColor();
}

void
Window::tick(std::optional<window::Picture>* picture) {
    ++ticks_;
    take_autana();
    step_add();
    step_fetched();
    follow_autana();
    take_demos();
    take_open();
    take_source();
    take_reference();
    source_fetch_.take();
    take_renderer();
    begin_window();
    ImGuizmo::BeginFrame();
    window::EditMenu menu = edit_menu();
    if (updater_) {
        about_.status = updater_->status();
        about_.follow = updater_->follow();
    }
    window::FileMenu file{.project = project_.has_value(), .can_close = (project_ || shown_) && !leaving_};
    panels_.tick();
    offer_panels();
    window::WindowMenu windows{.panels = panels_};
    const bool follow_changed = window::draw_menu(about_, file, menu, windows, gpu_.app_icon());
    if (windows.reset) {
        reset_layout();
    }
    undo_redo(menu);
    // A story's About is only shown (show_update()).
    if (updater_ && !scripted_) {
        act_on_update(*updater_, follow_changed);
    }
    window::Start start;
    take_held();
    if (project_ || shown_) {
        // A save writes what this follows, and takes it back when the scene refuses it: seen once it is done.
        if (!scene_saving()) {
            follow_files();
        }
        draw_docked(menu);
    } else {
        window::draw_start(library_, refusal_, reopen_.has_value(), start);
        if (demos_.job.running() && !demos_.job.cancelled() && !demos_.from_dialog) {
            ui::draw_wait_notice(ui::wait_notice("Opening the demo project", demos_.job.elapsed_s()));
        }
        window::draw_attach(attach_);
    }
    window::draw_demo_dialog(demos_);
    window::draw_new_project(new_project_);
    const window::Closing pressed = draw_closing();
    ImGui::End();
    draw_console();
    draw_packages();
    end_frame(gpu_, picture);
    follow_closing(pressed);
    list_boards();
    view_asked();
    count_frames();
    remember_window(REMEMBER_EVERY_S);
    follow(file, start);
}

void
Window::follow(const window::FileMenu& file, const window::Start& start) {
    if (file.close_project) {
        when_saved([this] { leave(); });
    }
    if (start.packages) {
        panels_.bring(Panel::Packages);
    }
    follow_demos(start.demos);
    follow_new_project(start.new_project || file.new_project);
    if (project_ && !project_->menu.new_scene.empty()) {
        when_saved([this, folder = std::exchange(project_->menu.new_scene, {})] {
            if (const auto made = window::make_scene(project_->menu, folder)) {
                window::rescan(*project_);
                Options options;
                options.scene = *made;
                options.checkpoint_mb = checkpoint_mb_;
                open_scene(options);
            }
        });
    }
    follow_outliner();
    if (start.browse || file.open) {
        window::browse(gpu_.sdl_window(), window::Dialog::Scene);
    }
    if (start.browse_project || file.open_project) {
        window::browse(gpu_.sdl_window(), window::Dialog::Project);
    }
    if (file.save_project_as && project_) {
        window::browse(gpu_.sdl_window(), window::Dialog::SaveProject,
                       project_->work.docs.project.roots.front() / project::PROJECT_FILE);
    }
    const std::optional<std::filesystem::path> picked = picked_file(start);
    follow_source(source_ask_);
    follow_compare(compare_ask_);
    if (picked) {
        Options options;
        options.scene = *picked;
        options.checkpoint_mb = checkpoint_mb_;
        open(options);
    }
}

std::optional<std::filesystem::path>
Window::picked_file(const window::Start& start) {
    std::optional<std::filesystem::path> picked =
        start.picked ? start.picked : std::exchange(open_asset_, std::nullopt);
    if (const std::optional<window::Browsed> browsed = window::browsed()) {
        if (browsed->dialog == window::Dialog::SaveProject) {
            save_project_as(browsed->file);
        } else if (browsed->dialog == window::Dialog::ProjectFolder) {
            window::set_location(new_project_, browsed->file);
        } else if (browsed->dialog == window::Dialog::DemoFolder) {
            pick_demo_folder(browsed->file);
        } else if (browsed->dialog == window::Dialog::TextureFolder) {
            locate_textures(browsed->file);
        } else if (browsed->dialog == window::Dialog::AutanaFolder) {
            packages_.adding.show(utf8(browsed->file));
        } else if (browsed->dialog == window::Dialog::Reference) {
            compare_with(browsed->file);
        } else {
            picked = browsed->file;
        }
    }
    if (std::optional<std::filesystem::path> dropped = follow_drop()) {
        picked = std::move(dropped);
    }
    return picked;
}

std::string
Window::selected_object() const {
    if (source_ && source_->selected) {
        return std::to_string(*source_->selected); // two of a source's objects may share a name
    }
    if (empty_) {
        return empty_->selected;
    }
    return shown_ && shown_->editor ? shown_->editor->selected : "";
}

void
Window::follow_demos(bool ask) {
    if (ask) {
        ask_demos();
    }
    if (demos_.browse) {
        window::browse(gpu_.sdl_window(), window::Dialog::DemoFolder);
    }
    if (demos_.go) {
        when_saved([this] { open_demos(window::asked_folder(demos_), true); });
    }
}

void
Window::follow_new_project(bool ask) {
    if (ask) {
        window::ask_new_project(new_project_);
    }
    if (new_project_.browse) {
        window::browse(gpu_.sdl_window(), window::Dialog::ProjectFolder);
    }
    if (new_project_.go) {
        when_saved([this] { make_project(); });
    }
}

void
Window::make_project() {
    const std::filesystem::path folder = window::new_project_folder(new_project_);
    const std::optional<std::filesystem::path> file =
        project::create_project(folder, new_project_.name.data(), &new_project_.why);
    if (!file) {
        log::error(new_project_.why);
        new_project_.ask = true;
        return;
    }
    new_project_.close = true;
    landed_ = open_project(*file);
    // A folder of assets made a project keeps its own scenes.
    if (!project_
        || std::ranges::find(project_->assets, project::AssetKind::Scene, &project::Asset::kind)
               != project_->assets.end()) {
        return;
    }
    std::string why;
    Options first;
    if (const auto scene = project::create_scene(file->parent_path(), std::string(project::FIRST_SCENE), &why)) {
        first.scene = *scene;
        first.checkpoint_mb = checkpoint_mb_;
        open(first);
    } else {
        say_refusal({.why = why});
    }
}

void
Window::follow_outliner() {
    std::optional<window::ObjectAsk> ask = std::exchange(outliner_.asked, std::nullopt);
    const std::optional<Options> opened = opened_options();
    if (outliner_.held) {
        if (ask) {
            outliner_.why = window::saving_refused(open_scene_file());
        }
        if (scene_saving()) {
            return;
        }
        ask = std::exchange(outliner_.held, std::nullopt);
        if (shown_ && shown_->editor && !shown_->editor->save_failed.empty()) {
            outliner_.why = shown_->editor->status;
            outliner_.field.take_keys = true;
            return;
        }
    }
    if (!ask || !project_ || !opened) {
        return;
    }
    outliner_.why.clear();
    if (scene_saving()) {
        outliner_.held = std::move(ask);
        return;
    }
    change_object(*ask, *opened);
    if (outliner_.held) {
        return;
    }
    if (outliner_.why.empty()) {
        outliner_.renaming.clear();
    } else {
        outliner_.field.take_keys = true; // a name refused is tried again
    }
}

void
Window::change_object(const window::ObjectAsk& ask, const Options& opened) {
    if (packages_.refreshing) { // the scene could not be opened again
        outliner_.why = REFRESHING;
        return;
    }
    if (!project_) {
        return;
    }
    if (outliner_.why = timeline_naming(project_->work.docs.timelines, ask); !outliner_.why.empty()) {
        return;
    }
    std::filesystem::path import = known_import(ask.mesh, project_->assets);
    // Asked first: a change refused saves nothing, and writes no import.
    outliner_.why = change_refused({.file = opened.scene, .text = read_text(opened.scene)}, ask, import);
    if (!outliner_.why.empty()) {
        log::error(outliner_.why);
        return;
    }
    // The file is changed as it stands: moves not saved yet are saved into it first.
    if (scene_unsaved() && shown_ && shown_->editor) {
        window::apply(*shown_->editor, {.save = true, .as_step = true});
        outliner_.held = ask;
        return;
    }
    if (ask.task == window::ObjectTask::AddMesh && import.empty()) {
        import = project::create_import(ask.mesh, &outliner_.why).value_or(std::filesystem::path());
        if (import.empty()) {
            log::error(outliner_.why);
            return;
        }
    }
    const std::string before = read_text(opened.scene);
    std::optional<std::string> after =
        changed_scene({.file = opened.scene, .text = before}, ask, import, &outliner_.why);
    if (!after || !editor::write_text(opened.scene, *after, &outliner_.why)) {
        log::error(outliner_.why);
        return;
    }
    project_->work.push(std::make_unique<editor::SetFileText>(opened.scene, before, std::move(*after)));
    open_scene(opened);
}

void
Window::follow_rename(const project::Renamed& renamed) {
    if (!project_) {
        return;
    }
    project_->work.edits.moved(renamed);
    reselect_.scene = project::moved(reselect_.scene, renamed);
    time_panels_.scene = project::moved(time_panels_.scene, renamed);
    if (reopen_) {
        reopen_->options.scene = project::moved(reopen_->options.scene, renamed);
    }
    if (source_ && project::within(renamed.from, source_->file)) { // it is held whole: nothing is read again
        source_->file = project::moved(source_->file, renamed);
        source_->settings.textures = project::moved(source_->settings.textures, renamed);
        gpu_.set_title(std::format("{}: {}", TITLE, utf8(source_->file.filename())));
        keep_source_settings();
    }
    const std::filesystem::path open = opening_ ? opening_->options.scene : open_scene_file();
    if (shown_ && shown_->source) { // remembered under its new name
        shown_->source->scene = project::moved(shown_->source->scene, renamed);
    }
    if (project::within(renamed.from, open)) {
        open_asset_ = project::moved(open, renamed);
    }
}

window::OpenScene
Window::held_scene() const {
    window::OpenScene held = {
        .file = open_scene_file(), .busy = packages_.refreshing ? REFRESHING : "", .edited = {}, .project = {}};
    held.refreshing = packages_.refreshing;
    if (scene_unsaved() && !held.refreshing) {
        held.busy = scene_busy();
    }
    if (opening_) {
        held.file = opening_->options.scene;
    } else if (source_) {
        held.file = source_->file;
    } else if (packages_.refreshing && reopen_) { // closed until Refresh is done
        held.file = reopen_->options.scene;
    }
    if (project_) {
        held.project = project_->work.docs.project.roots;
        held.project.push_back(project_->work.docs.project.file);
        for (const auto& [camera, path] : project_->work.docs.paths) {
            held.edited.push_back(path.keys_toml);
        }
        for (const auto& [director, timeline] : project_->work.docs.timelines) {
            held.edited.push_back(timeline.keys_toml);
        }
        for (const auto& [name, probes] : project_->work.docs.probes) {
            held.edited.push_back(probes.toml);
        }
    }
    return held;
}

bool
Window::open_empty(const Options& options) {
    if (!utf8(options.scene.filename()).ends_with(SCENE_SUFFIX)) {
        return false;
    }
    std::string why;
    std::optional<project::Outline> outline = project::read_outline(options.scene, &why);
    // One that does not parse is the pack tool's to refuse, which says where.
    if (!outline || outline->draws) {
        return false;
    }
    if (shown_) {
        close();
    }
    empty_.emplace();
    empty_->options = options;
    empty_->update(std::move(*outline));
    time_panels_.open(options.scene, false);
    refusal_ = {};
    reopen_.reset();
    landed_ = true;
    ++scene_opens_;
    if (!scripted_) {
        (void)remember(folders_, options.scene);
    }
    gpu_.set_title(std::format("{}: {}", TITLE, utf8(options.scene.filename())));
    log::info(std::format("opened {}: it draws no mesh yet", utf8(options.scene.filename())));
    return true;
}

void
Window::follow_files() {
    if (project_ && window::refresh(*project_)) {
        follow_empty();
    }
    follow_imports();
}

void
Window::follow_imports() {
    if (!project_) {
        return;
    }
    // A scene that opens makes the meshes it draws itself; and no mesh is made by
    // another autana than the project's while which one that is waits for an answer.
    const auto [made, distrusted] = window::run_imports(*project_, autana_.trusted(), tool_checkout(),
                                                        opening_ || packages_.refreshing || !autana_.ready());
    if (distrusted) {
        autana_.look(); // it is asked about again
    }
    const std::optional<Options> opened = opened_options();
    if (!opened || opened->scene != outdated_) {
        outdated_.clear(); // one opened since has the new mesh
    }
    if (!opened) {
        return;
    }
    outdate(made, opened->scene);
    if (opening_) {
        return;
    }
    if (!outdated_.empty() && !scene_unsaved() && !packages_.refreshing && !in_hand()) {
        outdated_.clear();
        reselect_.scene = opened->scene;
        reselect_.object = selected_object();
        if (shown_ && shown_->editor) {
            window::keep_saves(*shown_->editor);
        }
        open_scene(*opened);
    } else if (shown_ && shown_->editor) {
        shown_->editor->reopens = !outdated_.empty();
    }
}

void
Window::outdate(const std::vector<std::filesystem::path>& made, const std::filesystem::path& scene) {
    if (made.empty() || !outdated_.empty()) {
        return;
    }
    const std::vector<std::filesystem::path> drawn = project::scene_imports(scene);
    if (std::ranges::find_first_of(drawn, made, {}, told_apart, told_apart) == drawn.end()) {
        return;
    }
    outdated_ = scene;
    if (scene_unsaved()) {
        log::info(std::format("{} shows its new mesh once it is saved", utf8(scene.filename())));
    } else if (in_hand()) {
        log::info(std::format("{} shows its new mesh once its edit is done", utf8(scene.filename())));
    }
}

bool
Window::in_hand() const {
    if (!project_ || !shown_ || !shown_->editor) {
        return false;
    }
    const editor::EditStack& edits = project_->work.edits;
    return window::dragging(*shown_->editor) || edits.redo_on_scene() || !outliner_.renaming.empty();
}

void
Window::take_held() {
    dropped_ = gpu_.take_dropped();
    if (project_) {
        project_->drop_into.clear();
        project_->held_over =
            dropped_ ? std::optional(window::Place{.x = dropped_->x, .y = dropped_->y}) : gpu_.held_over();
    }
}

std::optional<std::filesystem::path>
Window::follow_drop() {
    const std::optional<window::Dropped> dropped = std::exchange(dropped_, std::nullopt);
    if (!dropped) {
        return std::nullopt;
    }
    const std::filesystem::path& first = dropped->files.front();
    const bool one = dropped->files.size() == 1;
    if (one && first.filename() == project::PROJECT_FILE) {
        return first;
    }
    const bool opens = one && project::opens(project::kind_of(first));
    if (project_ && (!opens || !project_->drop_into.empty())) {
        const std::filesystem::path root = project_->work.docs.project.roots.front();
        project_->imports.drops.push_back(
            {.files = dropped->files, .into = project_->drop_into.empty() ? root : project_->drop_into});
        return std::nullopt;
    }
    std::error_code error;
    if (one && std::filesystem::is_regular_file(first / project::PROJECT_FILE, error)) {
        return first / project::PROJECT_FILE;
    }
    if (!opens) {
        say_refusal(
            {.why = "Open a project or make one first: what is dropped on the window goes into it", .waits = true});
        return std::nullopt;
    }
    return first;
}

std::optional<Options>
Window::opened_options() const {
    if (empty_) {
        return empty_->options;
    }
    return shown_ ? shown_->source : std::nullopt;
}

std::filesystem::path
Window::open_scene_file() const {
    if (empty_) {
        return empty_->options.scene;
    }
    return shown_ && shown_->source ? shown_->source->scene : std::filesystem::path();
}

std::filesystem::path
Window::edited_scene() const {
    return shown_ && shown_->editor ? shown_->editor->work.docs.scene.toml : std::filesystem::path();
}

void
Window::follow_empty() {
    if (!empty_) {
        return;
    }
    const Options options = empty_->options;
    std::error_code error;
    if (!std::filesystem::exists(options.scene, error)) {
        close();
        time_panels_.close();
        return;
    }
    std::string why;
    std::optional<project::Outline> outline = project::read_outline(options.scene, &why);
    if (!outline) {
        log::warn(why);
    } else if (outline->draws) {
        open_scene(options);
    } else {
        empty_->update(std::move(*outline));
    }
}

void
Window::pick_demo_folder(const std::filesystem::path& picked) {
    // `picked` holds it: one that is a copy opens as it is, and the demos never mix with other files.
    const bool copy = project::read_demos(picked).has_value();
    window::ask_folder(demos_, copy ? picked : project::free_folder(picked / from_utf8(project::DEMOS_NAME)));
}

void
Window::offer_panels() {
    if (!project_ && !shown_) {
        panels_.put_away();
    }
    const window::Editor* editor = shown_ && shown_->editor ? &*shown_->editor : nullptr;
    const bool stream = shown_ && shown_->frames->stream_state();
    panels_.set_has(Panel::Viewport, project_ || shown_);
    panels_.set_has(Panel::Scene, editor != nullptr);
    panels_.set_has(Panel::Outliner, shown_ || source_ || empty_);
    panels_.set_has(Panel::Inspector, project_.has_value());
    panels_.set_has(Panel::Project, project_.has_value());
    panels_.set_has(Panel::Timeline, shown_ && !stream);
    panels_.set_has(Panel::Curves, has_tracks(editor));
    panels_.set_has(Panel::Debugger, shown_.has_value());
}

void
Window::reset_layout() {
    panels_.reset();
    if (shown_ || empty_) {
        time_panels_.start(shown_ && shown_->frames->stream_state());
    }
}

void
Window::draw_docked(const window::EditMenu& menu) {
    const ImGuiID dock = ImGui::GetID("panels");
    panels_.lay_out(dock, ImGui::GetContentRegionAvail());
    ImGui::DockSpace(dock);
    Asked asked;
    const bool was_on = shown_ && shown_->observer.on;
    if (shown_ && shown_->editor) {
        window::follow_frame(shown_->editor->path, *shown_->frames);
    }
    // Taken before the viewport, whose click may pick an object.
    const std::string object_before = selected_object();
    const std::optional<window::BoardLink::Status> status =
        shown_ && shown_->link ? std::optional(shown_->link->status()) : std::nullopt;
    source_ask_ = {};
    compare_ask_ = window::CompareAsk::None;
    draw_debugger_panel(status);
    source_progress_ = source_fetch_.progress(edited_scene(), ImGui::GetTime());
    if (shown_ && shown_->editor) {
        window::draw_scene_view(panels_, shown_->scene, *shown_->editor, *shown_->frames, gpu_, folders_.config,
                                {.demos = demo_sources_, .fetching = source_progress_},
                                shown_->active_editor() != nullptr, !scripted_);
    }
    const bool moved = draw_viewport_panel(status, asked);
    if (shown_ && shown_->editor) {
        window::finish_handles(*shown_->editor, shown_->active_editor() != nullptr);
    }
    draw_selection_panels(object_before, asked);
    if (shown_ && !shown_->stale) {
        apply_shown(*shown_, folders_, asked, moved, was_on, menu, &ok_);
    }
}

void
Window::draw_debugger_panel(const std::optional<window::BoardLink::Status>& status) {
    if (!panels_.is_open(Panel::Debugger)) {
        return;
    }
    if (panels_.begin(Panel::Debugger)) {
        if (shown_) {
            ImGui::BeginDisabled(shown_->stale);
            window::draw_debugger({.frames = *shown_->frames,
                                   .observing = shown_->observer.on,
                                   .stream = shown_->frames->stream_state(),
                                   .link = status,
                                   .saving = shown_->saver.state(),
                                   .what = screen_what(*shown_, status)},
                                  shown_->controls, shown_->timeline);
            ImGui::EndDisabled();
        } else {
            ui::hint("Open a scene, pack or recording to step through frames, or view a live board.");
        }
    }
    ImGui::End();
}

bool
Window::draw_viewport_panel(const std::optional<window::BoardLink::Status>& status, Asked& asked) {
    bool moved = false;
    if (panels_.begin(Panel::Viewport)) {
        if (leaving_) {
            ui::draw_wait_notice(ui::wait_notice("Stopping live view", ImGui::GetTime() - *leaving_));
        }
        draw_build_notice();
        if (shown_) {
            CompareBar compare = {.reading = reference_job_, .fetching = source_progress_};
            const auto view = draw_viewport(*shown_, status, compare, asked, rebuild_mark(*shown_));
            moved = view.observer_moved;
            compare_ask_ = compare.ask;
            draw_rebuild_refusal(*shown_, view.notice_at);
        } else if (source_) {
            source_ask_ = window::draw_source(*source_, !scripted_);
        } else if (empty_ && !autana_.question()) { // which its meshes wait for
            ui::hint("This scene is empty: drop a mesh from the Project panel on the Outliner");
        } else if (opening_) {
            draw_opening(opening_->options.scene);
        } else if (autana_.looking() && !packages_.preparing.running()) {
            draw_looking();
        } else {
            draw_refusal();
        }
    }
    ImGui::End();
    return moved;
}

void
Window::draw_build_notice() {
    // Keep an existing scene in sight while a request for another waits.
    if ((shown_ || source_) && packages_.preparing.running() && !refusal_.why.empty()) {
        draw_refusal();
    }
}

void
Window::draw_opening(const std::filesystem::path& scene) {
    const std::string name = utf8(scene.filename());
    const auto fraction = open_progress_.fraction();
    const auto notice = source_job_.running() && !source_job_.cancelled()
                            ? ui::wait_notice("Reading " + name, source_job_.elapsed_s())
                            : ui::wait_notice_at_once(fraction ? "Building renderer" : "Preparing " + name,
                                                      open_job_.elapsed_s(), fraction);
    if (ui::draw_wait_notice(notice, true)) {
        stop_opening();
    }
}

std::optional<ui::MessageMark>
Window::rebuild_mark(const Shown& shown) const {
    if (!shown.stale) {
        return std::nullopt;
    }
    if (!opening_ && !waiting_) {
        return ui::MessageMark{.type = ui::MessageType::Error, .text = "Not updated", .tooltip = refusal_.why};
    }
    const auto elapsed =
        opening_ ? std::chrono::steady_clock::now() - opening_->asked_at : std::chrono::steady_clock::duration::zero();
    const auto fraction = open_job_.cancelled() ? std::nullopt : open_progress_.fraction();
    auto notice = ui::wait_notice_at_once("Updating", std::chrono::duration<double>(elapsed).count(), fraction);
    const auto phase = scripted_ ? 0 : std::chrono::duration_cast<std::chrono::milliseconds>(elapsed).count();
    return ui::MessageMark{.type = ui::MessageType::Info,
                           .text = std::move(notice.text),
                           .widest = std::move(notice.widest),
                           .spinner_ms = phase};
}

void
Window::draw_rebuild_refusal(const Shown& shown, std::optional<ImVec2> at) {
    if (at && shown.stale && !opening_ && !waiting_ && !refusal_.why.empty()) {
        // Put the reason beside the toolbox after laying out the picture, so neither shifts.
        ImGui::SetCursorScreenPos(*at);
        ImGui::BeginGroup();
        draw_refusal();
        ImGui::EndGroup();
    }
}

void
Window::draw_demo_choices(const project::DemosOpened& opened, const project::Project& demo) {
    if (opened.refresh == project::DemoRefresh::Current || opened.refresh == project::DemoRefresh::Refreshed) {
        // Save Project As moves the project file and keeps its asset roots.
        open_asset_ = window::draw_demo_scenes(demo.roots.front());
    } else if (window::draw_demo_notice(opened)) {
        ask_demos();
    }
}

void
Window::draw_nothing_open() {
    if (demos_.opened && project_) {
        draw_demo_choices(*demos_.opened, project_->work.docs.project);
    } else {
        ui::hint("Double-click a scene or a pack in the Project panel");
    }
}

void
Window::draw_refusal() {
    const bool building = packages_.preparing.running();
    if (const auto question = building ? std::nullopt : autana_.question()) {
        if (!refusal_.why.empty() && refusal_.why != window::question_text(*question)) {
            window::draw_refusal(refusal_);
        }
        answer(*question, window::draw_question(*question, &autana_.ticked));
        return;
    }
    if (refusal_.why.empty() && !building) {
        draw_nothing_open();
        return;
    }
    if (building) {
        if (window::draw_renderer_wait(packages_).empty()) {
            return;
        }
    } else {
        window::draw_refusal(refusal_);
        if (project_ && is_about(refusal_, project_->work.edits.undo_file())) {
            ui::hint("Edit > Undo takes back the last change to it");
        }
    }
    draw_recovery();
}

void
Window::draw_recovery() {
    if (refusal_.files && (demos_.opened ? ImGui::Button("Open a fresh copy") : ImGui::Button("Open demo project"))) {
        ask_demos();
    }
    if ((reopen_ || packages_.preparing.running())
        && ImGui::Button(ui::titled(window::PACKAGES.icon, "Open Packages").data())) {
        panels_.bring(Panel::Packages);
    }
    if (offers_bundled() && !packages_.preparing.running()) {
        ImGui::SameLine();
        if (ImGui::Button("Use bundled")) {
            use_bundled();
        }
    }
}

void
Window::draw_assets(window::ProjectView& view, window::Editor* editor, const std::string& object_before) {
    window::ProjectAsk ask = draw_project_panel(panels_, view, editor, held_scene());
    if (ask.open) {
        open_asset_ = std::move(ask.open);
    }
    if (ask.renamed) {
        follow_rename(*ask.renamed);
    }
    // Picking an object in any panel takes the Inspector from the asset.
    const std::string object = selected_object();
    const bool picked = !object.empty() && object != object_before;
    if (picked || ui::clear_selection_key()) {
        view.selected.clear();
    }
}

void
Window::draw_selection_panels(const std::string& object_before, Asked& asked) {
    window::Editor* editor = shown_ && shown_->editor ? &*shown_->editor : nullptr;
    window::SourceView* source = source_ ? &*source_ : nullptr;
    draw_outliner_panel(panels_, shown_ ? &*shown_ : nullptr, editor, source, empty_ ? &*empty_ : nullptr, outliner_);
    time_panels_.draw(shown_ ? &*shown_ : nullptr);
    window::ProjectView* view = project_ ? &*project_ : nullptr;
    if (view != nullptr) {
        view->probes.shown.clear();
        view->probes.editable = false;
        draw_assets(*view, editor, object_before);
    }
    const window::InspectorScene current{.editor = editor,
                                         .frames = shown_ ? shown_->frames.get() : nullptr,
                                         .views = shown_ ? std::span<const DebugView>(shown_->views)
                                                         : std::span<const DebugView>{},
                                         .pick = asked.view,
                                         .folded = folded_lists_};
    ImGui::BeginDisabled(shown_ && shown_->stale && editor != nullptr);
    const auto scene = draw_inspector_panel(panels_, view, current, source, scratch_.path() / IMPORT_READS);
    ImGui::EndDisabled();
    if (scene) {
        open_asset_ = scene;
    }
    if (editor != nullptr && (view == nullptr || !view->probes.editable)) {
        editor->probe_edit.end(editor->work);
    }
}

const char*
Window::screen() const {
    if (source_) {
        return "source";
    }
    if (empty_) {
        return "empty";
    }
    if (!shown_) {
        return "start";
    }
    return shown_->link ? "live" : "scene";
}

std::string
words_of(const window::SourceProgress& progress) {
    return progress ? progress->text : "";
}

Observed
Window::observe() const {
    Observed seen;
    seen.screen = screen();
    seen.quit = quit();
    seen.scene_opens = scene_opens_;
    seen.unsaved = scene_unsaved();
    seen.scene_saving = scene_saving();
    seen.outliner_why = outliner_.why;
    seen.ticks = ticks_;
    seen.opening = opening_ || waiting_;
    seen.refusal = refusal_.why;
    observe_project(project_, demos_, seen);
    observe_packages(packages_, panels_.is_open(Panel::Packages), project_autana(), seen);
    seen.panels = panels_.shown_names();
    if (const auto question = shown_ ? std::nullopt : autana_.question()) {
        seen.autana_question = window::question_text(*question);
    }
    for (const Board& board : attach_.list.boards) {
        seen.boards.push_back(board.id);
        if (!board.busy.empty()) {
            seen.busy.push_back(std::format("{} {}", board.id, board.busy));
        }
    }
    seen.listed_s = listed_s_;
    seen.ready_s = ready_s_;
    if (source_) {
        window::observe_source(*source_, seen);
    }
    if (shown_ && !shown_->link) {
        observe_scene(*shown_, seen);
        seen.source_fetch = words_of(source_progress_);
    }
    if (!shown_ || !shown_->link) {
        return seen;
    }
    if (shown_->waited) {
        seen.phase = window::WAITING_NAMES.at(static_cast<size_t>(*shown_->waited));
    }
    const auto at = [&](window::Waiting step) { return shown_->reached.at(static_cast<size_t>(step)); };
    seen.autana_s = at(window::Waiting::Autana);
    seen.linked_s = at(window::Waiting::Linked);
    seen.reading_s = at(window::Waiting::Reading);
    seen.shown_s = at(window::Waiting::Shown);
    if (shown_->shown_at) {
        seen.view_to_frame_s = std::chrono::duration<double>(*shown_->shown_at - attach_.reserving_since).count();
    }
    const auto now = std::chrono::steady_clock::now();
    const LiveMeter& meter = shown_->meter;
    seen.frames = meter.count();
    seen.frame_age_s = std::chrono::duration<double>(now - meter.last().value_or(shown_->opened_at)).count();
    seen.fps = meter.fps(now);
    seen.latency_ms = meter.latency_ms();
    seen.stall_limit_s = meter.stall_limit_s();
    seen.stalled = meter.stalled(now);
    seen.since_press = meter.since_mark();
    switch (shown_->saver.state()) {
        case StreamSaver::State::Off: seen.saving = "off"; break;
        case StreamSaver::State::Waiting: seen.saving = "waiting"; break;
        case StreamSaver::State::Saving: seen.saving = "saving"; break;
    }
    seen.saved_frames = shown_->saver.frames();
    seen.recording = shown_->saver.file();
    std::error_code error;
    const uintmax_t bytes = seen.recording.empty() ? 0 : std::filesystem::file_size(seen.recording, error);
    seen.recording_bytes = error ? 0 : bytes;
    return seen;
}

bool
Window::send_board(const std::string& line) {
    return shown_ && send_line(*shown_, line);
}

std::string
Window::undo_waits(const std::filesystem::path& file) const {
    if (!project_) {
        return {};
    }
    return !file.empty() && scene_saving() ? window::saving_refused(open_scene_file())
                                           : window::step_refused(project_->work.docs, file, open_scene_file());
}

void
Window::let_undo_go() {
    if (undo_held_.empty() || undo_held_ == undo_waits(undo_file_)) {
        return;
    }
    if (outliner_.why == undo_held_) {
        outliner_.why.clear();
    }
    undo_held_.clear();
}

void
Window::undo_redo(const window::EditMenu& menu) {
    let_undo_go();
    if (!project_) {
        return;
    }
    if (!menu.undo && !menu.redo) {
        return;
    }
    const editor::EditStack& edits = project_->work.edits;
    const std::filesystem::path file = menu.undo ? edits.undo_file() : edits.redo_file();
    if (std::string held = undo_waits(file); !held.empty()) {
        undo_file_ = file;
        undo_held_ = held;
        outliner_.why = std::move(held);
        return;
    }
    const std::string text = file.empty() ? std::string() : read_text(file);
    const bool did = window::undo_redo(project_->work, shown_ && shown_->editor ? &*shown_->editor : nullptr, menu.undo,
                                       menu.redo && !menu.undo);
    if (!did || file.empty()) {
        return;
    }
    outliner_.why.clear();
    if (read_text(file) == text) {
        outliner_.why =
            std::format("{} is as it was: it was changed elsewhere, or cannot be written", utf8(file.filename()));
        return;
    }
    // Its scene, whichever is open: what the step changed is what is shown.
    Options scene = opened_options().value_or(Options{});
    if (scene.scene != file) {
        scene = {};
        scene.scene = file;
        scene.checkpoint_mb = checkpoint_mb_;
    }
    open_scene(scene);
}

window::EditMenu
Window::edit_menu() const {
    if (!project_) {
        return {};
    }
    return {.shown = true,
            .can_undo = !packages_.refreshing && !packages_.opening && project_->work.edits.can_undo(),
            .can_redo = !packages_.refreshing && !packages_.opening && project_->work.edits.can_redo(),
            .can_save = shown_ && !shown_->stale && shown_->editor && !window::dragging(*shown_->editor)};
}

bool
Window::scene_unsaved() const {
    return scene_saving() || (shown_ && shown_->editor && window::unsaved(*shown_->editor));
}

bool
Window::scene_saving() const {
    return shown_ && shown_->editor && window::saving(*shown_->editor);
}

std::string
Window::scene_busy() const {
    return scene_saving() ? window::saving_refused(open_scene_file()) : window::unsaved_refused(open_scene_file());
}

void
Window::ask_quit() {
    when_saved([this] { quit_ = true; });
    if (closing_) {
        gpu_.restore(); // minimized, it would not tick, nor show what it waits for
    }
}

void
Window::when_saved(std::function<void()> then) {
    if (closing_) {
        return;
    }
    if (scene_unsaved()) {
        closing_ = std::move(then);
    } else {
        then();
    }
}

window::Closing
Window::draw_closing() const {
    return window::draw_saving(closing_ && shown_ && shown_->editor ? &*shown_->editor : nullptr);
}

void
Window::follow_closing(window::Closing pressed) {
    if (leaving_ && (!shown_ || !shown_->link || !shown_->link->status().running)) {
        leaving_.reset();
        close_project();
    }
    if (!closing_) {
        return;
    }
    if (pressed == window::Closing::Cancel) {
        closing_ = nullptr;
        landed_ = false;
        return;
    }
    window::Editor* editor = shown_ && shown_->editor ? &*shown_->editor : nullptr;
    if (pressed == window::Closing::Save && editor != nullptr) {
        window::apply(*editor, {.save = true});
        return;
    }
    const bool failed = editor != nullptr && !editor->save_failed.empty();
    // A change of the Outliner's that waited for the same save is made first.
    if (!outliner_.held && (pressed == window::Closing::Leave || (!scene_unsaved() && !failed))) {
        std::exchange(closing_, nullptr)();
    }
}

std::optional<window::ProjectAutana>
Window::project_autana() const {
    if (!project_) {
        return std::nullopt;
    }
    return window::ProjectAutana{.tools = autana_.tools(),
                                 .named = autana_.named(),
                                 .asked = autana_.looking() || autana_.question().has_value()};
}

void
Window::take_autana() {
    if (!autana_.poll()) {
        return;
    }
    if (const std::optional<Options> waited = std::exchange(waiting_, std::nullopt)) {
        open(*waited);
    }
}

void
Window::draw_looking() {
    ui::draw_wait_notice(ui::wait_notice("Looking at the project's autana", autana_.looking_s()));
    if (autana_.looking_s() > LOOK_OFFERS_AFTER_S && ImGui::Button("Use bundled")) {
        use_bundled();
    }
}

void
Window::answer(const window::AutanaQuestion& question, window::AutanaAnswer answer) {
    std::string why;
    switch (answer) {
        case window::AutanaAnswer::None: break;
        case window::AutanaAnswer::Packages: panels_.bring(Panel::Packages); break;
        case window::AutanaAnswer::Fetch:
            panels_.bring(Panel::Packages);
            packages_.adding.show(question.address);
            packages_.adding.add();
            break;
        case window::AutanaAnswer::Use:
            if (const bool drop = autana_.ticked;
                question.trusted || autana_.trust(question.folder, question.source, &why)) {
                prepare_package(question.folder, drop);
            } else {
                say_unkept(why);
            }
            break;
        case window::AutanaAnswer::Bundled: use_bundled(autana_.ticked); break;
    }
}

void
Window::say_unkept(const std::string& why) {
    packages_.refreshed = why;
    packages_.unkept = true;
    if (!shown_ && !source_) {
        refusal_ = {.why = why};
    }
    log::error(why);
}

void
Window::follow_autana() {
    if (scene_saving() || closing_) {
        return;
    }
    if (autana_.changed()) {
        packages_.listed = false;
    }
    if (!autana_.moved() || !project_) {
        return;
    }
    log::info(
        std::format("the project {} runs its tools from {}", project_->work.docs.project.name, utf8(tool_checkout())));
    if (!shown_ || !scene_unsaved()) {
        packages_.reader.clear();
    }
    // The open scene's packs are the old checkout's: closed and opened again
    // over the new one, as Refresh does; one with unsaved changes stays.
    if (shown_ && shown_->source && !scene_unsaved()) {
        const Options again = *shown_->source;
        close();
        open(again);
    } else if (shown_) {
        log::info("the open scene keeps the tools it opened with until it is opened again");
    }
}

void
Window::prepare_package(const std::filesystem::path& folder, bool drop_line) {
    packages_.confirm.clear();
    packages_.failed.clear();
    packages_.failure.clear();
    packages_.refreshed.clear();
    packages_.renderer_folder = folder;
    if (reopen_) {
        refusal_ = {.why = BUILDING_RENDERER, .waits = true};
    }
    packages_.preparing.start(
        [folder, drop_line, trust = autana_.trusted(), &progress = packages_.progress](const std::stop_token& stop) {
            window::Prepared got;
            got.folder = folder;
            got.drop_line = drop_line;
            got.renderer = packages::prepare_renderer(trust, folder, packages::cache_root(), &got.why, stop, &progress);
            return got;
        });
}

void
Window::take_renderer() {
    // A cached build can beat the listing requested when trust was saved.
    // Keep Use in place until the row has its commit.
    const bool cancelled = packages_.preparing.cancelled();
    if (packages_.preparing.running() && panels_.is_open(Panel::Packages) && packages_.job.running() && !cancelled) {
        packages_.opening = true;
        return;
    }
    const auto got = packages_.preparing.take();
    packages_.opening = open_job_.running() || packages_.preparing.running();
    if (!got) {
        return;
    }
    packages_.listed = false;
    if (shown_ || source_) {
        refusal_ = {};
    }
    if (cancelled || !got->renderer) {
        say_no_renderer(*got, cancelled);
    } else {
        use_renderer(*got);
    }
}

void
Window::say_no_renderer(const window::Prepared& got, bool cancelled) {
    packages_.failed = got.folder;
    packages_.cancelled = cancelled;
    packages_.failure = cancelled ? "Renderer build cancelled" : got.why;
    if (reopen_ || autana_.question()) {
        refusal_ = {.why = packages_.failure + (cancelled ? ". Open Packages to try again." : ""), .waits = cancelled};
    }
    (cancelled ? log::info : log::error)(packages_.failure);
}

void
Window::use_renderer(const window::Prepared& got) {
    if (!project_) {
        return;
    }
    const auto refused = shown_ ? std::nullopt : reopen_;
    refusal_ = {};
    std::string why;
    if (!autana_.choose(got.folder, got.drop_line, &why)) {
        say_unkept(why);
    }
    follow_autana(); // now, as a move clears the reader set next
    if (!shown_) {
        packages_.reader = renderer_formats(got.renderer);
    }
    if (refused) {
        reopen_.reset();
        open(refused->options);
    }
    packages_.opening = open_job_.running();
}

void
Window::take_packages() {
    std::optional<window::Listed> got = window::take_listing(packages_);
    if (!got) {
        return;
    }
    if (packages_.refreshing) {
        packages_.refreshing = false;
        packages_.refreshed = got->refreshed;
        packages_.unkept = !got->moved;
        (got->moved ? log::info : log::error)(got->refreshed);
        autana_.look();
        // Moved or not, the scene Refresh closed opens again; one its formats refused is refused again.
        if (reopen_ && same_folder(reopen_->checkout, got->folder)) {
            const Options again = reopen_->options;
            reopen_.reset();
            open(again);
        }
    }
    select_package();
}

void
Window::select_package() {
    if (!packages_.select.empty()) {
        const auto added = std::ranges::find_if(
            packages_.copies, [&](const packages::Copy& copy) { return copy.folder == packages_.select; });
        if (added != packages_.copies.end()) {
            packages_.selected = static_cast<size_t>(added - packages_.copies.begin());
            packages_.select.clear();
        }
        return;
    }
    const auto question = autana_.question();
    const auto ours = reopen_ ? reopen_->checkout : question ? question->folder : autana_.tools();
    const auto row = std::ranges::find(packages_.copies, ours, &packages::Copy::folder);
    if (row != packages_.copies.end() && (!packages_.selected || reopen_)) {
        packages_.selected = static_cast<size_t>(row - packages_.copies.begin());
    }
}

void
Window::draw_packages() {
    take_packages();
    if (!panels_.is_open(Panel::Packages)) {
        packages_.listed = false;
        packages_.confirm.clear();
        return;
    }
    if (window::listing_due(packages_)) {
        window::start_listing(
            packages_,
            [trust = autana_.trusted(), known = known_autanas(), scratch = scratch_.path() / "packages",
             reader = packages_.reader](const std::stop_token& stop) {
                window::Listed got;
                known.store.sweep();
                got.copies = packages::list(trust, known, scratch, stop, reader);
                return got;
            },
            false);
    }
    if (!packages_.confirm.empty()) {
        ImGui::SetNextWindowScroll(ImVec2(0, 0));
    }
    const ImVec2 room = ImGui::GetMainViewport()->WorkSize;
    const auto [width, height] = window::first_size(ImGui::GetStyle().FontScaleDpi, {room.x, room.y});
    ImGui::SetNextWindowSize(ImVec2(width, height), ImGuiCond_FirstUseEver);
    const bool visible = panels_.begin(Panel::Packages);
    if (visible) {
        window::draw_packages(packages_, project_autana());
    }
    ImGui::End();
    if (visible) {
        choose_package();
    }
}

void
Window::choose_package() {
    if (packages_.adding.browse()) {
        window::browse(gpu_.sdl_window(), window::Dialog::AutanaFolder);
    }
    if (packages_.drop_line) {
        drop_named();
    }
    if (packages_.refresh && packages_.selected) {
        refresh_package(packages_.copies[*packages_.selected]);
    }
    if (packages_.remove && packages_.selected) {
        remove_package(packages_.copies[*packages_.selected]);
    } else if (packages_.use && packages_.selected && project_) {
        const packages::Copy& copy = packages_.copies[*packages_.selected];
        if (copy.folder.empty()) {
            use_bundled();
        } else if (copy.tree != packages::Tree::Untrusted) {
            prepare_package(copy.folder);
        } else {
            packages_.confirm_refresh = false;
            packages_.confirm = copy.folder;
        }
    } else if (packages_.confirmed && !packages_.confirm.empty()) {
        confirm_package();
    }
}

void
Window::drop_named() {
    if (std::string why; !autana_.drop_line(&why)) {
        say_unkept(why);
    }
}

void
Window::step_add() {
    const auto folder = packages_.adding.step(autana_.store(), autana_.trusted());
    if (!folder) {
        return;
    }
    if (std::string why; !autana_.add(*folder, &why)) {
        packages_.adding.show(utf8(*folder));
        packages_.adding.refuse(why);
        return;
    }
    log::info(std::format("added the autana {}", shown(*folder)));
    packages_.select = *folder;
    autana_.look(); // the project's file may name its address
}

void
Window::step_fetched() {
    window::FetchedRow& row = packages_.fetched;
    const window::FetchedRow::Act act = row.step(autana_.store());
    if (act == window::FetchedRow::Act::Remove) {
        remove_fetched(row.folder());
    } else if (act == window::FetchedRow::Act::Move) {
        move_package(row.folder(), [store = autana_.store(), folder = row.folder(),
                                    commit = row.commit()](const auto& scratch, const auto& stop, auto* said) {
            const auto source = store.source(folder);
            if (!source || stop.stop_requested()) {
                *said = "Update stopped before " + utf8(folder) + " moved";
                return false;
            }
            // Once its files move, git finishes: one stopped there would leave some of each.
            if (!store.move_to(folder, commit,
                               {.address = source->address, .scratch = scratch, .stop = {}, .observe = {}}, said)) {
                return false;
            }
            *said = std::format("Updated {} to {}", shown(folder.filename()), packages::short_hash(commit));
            return true;
        });
    }
}

void
Window::remove_fetched(const std::filesystem::path& folder) {
    std::string why;
    if (project_) {
        window::let_go(*project_, folder); // Windows renames no folder a program runs from
    }
    const std::filesystem::path taken = autana_.store().take_out(folder, &why);
    if (taken.empty()) {
        say_unkept(why);
        return;
    }
    if (!autana_.remove(folder, &why)) {
        say_unkept(why);
        if (autana_.lists(folder)) {
            (void)autana_.store().put_back(taken, folder);
            return;
        }
    }
    log::info(std::format("removed the autana {} from Packages, and deletes its folder", shown(folder)));
    packages_.selected.reset();
    packages_.failed.clear();
    autana_.look(); // the project's file may name its address
    packages_.erasing.start([store = autana_.store(), taken](const std::stop_token&) { return store.erase(taken); });
}

void
Window::remove_package(const packages::Copy& copy) {
    if (copy.source) {
        packages_.fetched.remove(copy.folder); // which may ask first; then remove_fetched()
        return;
    }
    const std::filesystem::path folder = copy.folder;
    std::string why;
    if (autana_.remove(folder, &why)) {
        log::info(std::format("removed the autana {} from Packages; its folder stays", shown(folder)));
        packages_.selected.reset();
        packages_.failed.clear();
    } else {
        say_unkept(why);
    }
}

void
Window::confirm_package() {
    const auto folder = std::exchange(packages_.confirm, {});
    // The row the question was drawn from.
    const auto row = std::ranges::find(packages_.copies, folder, &packages::Copy::folder);
    const auto source = row != packages_.copies.end() ? row->source : std::nullopt;
    if (std::string why; !autana_.trust(folder, source, &why)) {
        say_unkept(why);
        return;
    }
    if (!packages_.confirm_refresh && project_) {
        prepare_package(folder);
    } else if (packages_.selected && *packages_.selected < packages_.copies.size()) {
        const auto& copy = packages_.copies[*packages_.selected];
        if (copy.superproject == folder) {
            refresh_package(copy);
        }
    }
}

bool
Window::offers_bundled() const {
    return reopen_ && project_ && autana_.chose_folder();
}

void
Window::use_bundled(bool drop_line) {
    if (!project_) {
        return;
    }
    std::optional<Options> again = std::exchange(waiting_, std::nullopt);
    if (!shown_ && !again && reopen_) {
        again = reopen_->options;
    }
    packages_.confirm.clear();
    packages_.failed.clear();
    refusal_ = {};
    if (std::string why; !autana_.choose({}, drop_line, &why)) {
        say_unkept(why);
    }
    if (again && !autana_.chose_folder()) {
        reopen_.reset();
        open(*again);
    }
}

packages::Known
Window::known_autanas() const {
    std::vector<project::Project> others;
    for (const RecentProject& recent : library_.projects) {
        std::string why;
        if (std::optional<project::Project> read = project::read_project(recent.file, &why)) {
            others.push_back(std::move(*read));
        }
    }
    return autana_.known(others);
}

void
Window::refresh_package(const packages::Copy& copy) {
    if (!copy.superproject.empty() && !autana_.trusted().contains(copy.superproject)) {
        packages_.confirm_refresh = true;
        packages_.confirm = copy.superproject;
        return;
    }
    move_package(copy.folder, [copy, trust = autana_.trusted()](const auto& scratch, const auto& stop, auto* said) {
        return packages::refresh(trust, copy, scratch, said, stop);
    });
}

void
Window::move_package(const std::filesystem::path& folder,
                     std::function<bool(const std::filesystem::path&, const std::stop_token&, std::string*)> work) {
    if (const Options* source = shown_ && shown_->source ? &*shown_->source : nullptr;
        source != nullptr && same_folder(tool_checkout(), folder)) {
        when_saved([this, folder, options = *source, work = std::move(work)] {
            reopen_ = Reopen{.options = options, .checkout = folder};
            close();
            move_package(folder, work);
        });
        return;
    }
    packages_.confirm.clear();
    packages_.failed.clear();
    log::info(std::format("refreshing {}", utf8(folder)));
    if (project_) {
        window::let_go(*project_, folder);
    }
    window::start_listing(
        packages_,
        [folder, work = std::move(work), trust = autana_.trusted(), known = known_autanas(),
         scratch = scratch_.path() / "packages", reader = packages_.reader](const std::stop_token& stop) {
            window::Listed got;
            got.folder = folder;
            got.moved = work(scratch, stop, &got.refreshed);
            got.copies = packages::list(trust, known, scratch, stop, reader);
            return got;
        },
        true);
}

void
Window::draw_console() {
    if (engine_out_) {
        engine_out_->poll();
    }
    window::pull(console_);
    if (!panels_.is_open(Panel::Console)) {
        return;
    }
    ImGui::SetNextWindowSize(CONSOLE_SIZE, ImGuiCond_FirstUseEver);
    if (panels_.begin(Panel::Console)) {
        window::draw_console(console_);
    }
    ImGui::End();
}

bool
Window::finish() {
    remember_window(0);
    // A Refresh, listing or pack build ends its program, and is waited for, before an update restarts Loupe.
    packages_.job.stop();
    packages_.adding.stop();
    packages_.fetched.stop();
    packages_.erasing.stop();
    open_job_.stop();
    source_job_.stop();
    reference_job_.stop();
    source_fetch_.stop();
    demos_.job.stop();
    close_project();
    store_.finish(); // an update restarts Loupe, which reads it
    std::string why;
    if (restart_ && updater_ && !updater_->restart(&why)) {
        log::error(why);
    }
    updater_.reset();
    return ok_;
}

void
Window::leave() {
    if (shown_ && shown_->link && shown_->link->status().running) {
        unfreeze_board(*shown_);
        shown_->link->stop();
        leaving_ = ImGui::GetTime();
        return;
    }
    close_project();
}

void
Window::list_boards() {
    if (attach_.refresh && !attach_.listing.valid()) {
        attach_.listing =
            std::async(std::launch::async, [log = scratch_.path() / "devices.log"] { return loupe::list_boards(log); });
        attach_.listing_since = std::chrono::steady_clock::now();
        attach_.refresh = false;
    }
    if (attach_.listing.valid() && attach_.listing.wait_for(std::chrono::seconds(0)) == std::future_status::ready) {
        attach_.list = attach_.listing.get();
        attach_.listed = true;
        listed_s_ = std::chrono::duration<double>(std::chrono::steady_clock::now() - attach_.listing_since).count();
        if (!copy_.config.empty() && !keep_boards(attach_.list, copy_.config / BOARDS_FILE)) {
            log::warn(std::format("cannot keep the boards in {}", utf8(copy_.config / BOARDS_FILE)));
        }
    }
}

void
Window::view_asked() {
    if (attach_.view) {
        const auto listed = std::ranges::find(attach_.list.boards, *attach_.view, &Board::id);
        std::optional<Board> held;
        if (listed != attach_.list.boards.end() && listed->holder == Holder::Person) {
            held = *listed;
        }
        attach_.packs_autana = copy_.id.autana_commit;
        attach_.reserving_since = std::chrono::steady_clock::now();
        log::info(std::format("readying {}: {}the packs of autana {}", *attach_.view,
                              held ? "its reservation (autana lock hand), then " : "", attach_.packs_autana));
        attach_.reserving = std::async(std::launch::async, ready_recording,
                                       ReadyJob{.board = *attach_.view,
                                                .lock_token = attach_.lock_token,
                                                .held = held,
                                                .commit = copy_.id.autana_commit,
                                                .shipped = firmware_dir(folders_),
                                                .log = scratch_.path() / "hand.log"});
        attach_.view.reset();
    }
    if (attach_.reserving.valid() && attach_.reserving.wait_for(std::chrono::seconds(0)) == std::future_status::ready) {
        const window::Reserved reserved = attach_.reserving.get();
        ready_s_ = std::chrono::duration<double>(std::chrono::steady_clock::now() - attach_.reserving_since).count();
        log::info(std::format("readied {} in {:.3f} s", reserved.board, *ready_s_));
        if (shown_ || source_ || empty_ || opening_ || (demos_.job.running() && !demos_.job.cancelled())) {
            // A scene or a source opened while the live view was readied, or on its way: it stays.
            return;
        }
        if (reserved.packs.empty()) {
            say_refusal({.why = std::format("{}: {}", reserved.board, reserved.why)});
            return;
        }
        (void)attach(reserved);
    }
}

void
Window::close() {
    remember_open();
    if (source_) {
        log::info(std::format("closed {}", utf8(source_->file.filename())));
        source_.reset();
        gpu_.set_title(TITLE);
    }
    if (empty_) {
        log::info(std::format("closed {}", utf8(empty_->options.scene.filename())));
        empty_.reset();
        gpu_.set_title(TITLE);
    }
    if (shown_) {
        if (shown_->editor) {
            window::finish_saves(*shown_->editor); // what closes it waited (when_saved()), but for a run that ends
        }
        reference_job_.stop();
        unfreeze_board(*shown_);
        // A save under way ends with the frames that came; one that saved none leaves no file.
        if (shown_->saver.state() != StreamSaver::State::Off) {
            shown_->saver.stop();
            if (shown_->saver.frames() > 0) {
                (void)remember(folders_, shown_->saver.file());
            }
        }
        ok_ &= shown_->frames->close();
        if (engine_out_) {
            engine_out_->poll(true);
            engine_out_.reset();
        }
        log::info(std::format("closed {}", shown_->frames->scene_id()));
        shown_.reset();
        panels_.set_open(Panel::Scene, false);
        // The scene's documents and its edits close with it; the changes to files stay.
        if (project_) {
            project_->work.edits.drop_scene();
            project_->work.docs.scene = {};
            project_->work.docs.probes.clear();
            project_->probes.read.reset();
            project_->probes.job.cancel();
            project_->work.docs.paths.clear();
            project_->work.docs.timelines.clear();
        }
        gpu_.set_title(TITLE);
    }
    // A name being edited, and why one was refused, were of what closed.
    outliner_.renaming.clear();
    outliner_.why.clear();
    outliner_.filter.Clear();
    outliner_.held.reset();
}

void
Window::close_project() {
    packages_.preparing.stop();
    packages_.renderer_folder.clear();
    packages_.reader.clear();
    packages_.confirm.clear();
    packages_.failed.clear();
    packages_.listed = false;
    packages_.selected.reset();
    close();
    stop_opening();
    reopen_.reset();
    reselect_ = {};
    time_panels_.close();
    outliner_ = {};
    autana_.close();
    demos_.opened.reset();
    if (project_) {
        log::info(std::format("closed the project {}", project_->work.docs.project.name));
        project_.reset();
        library_ = library(folders_);
    }
}

void
Window::use_project(project::Project opened) {
    close_project();
    log::info(std::format("opened the project {} ({})", opened.name,
                          opened.file.empty() ? "untitled, not kept" : utf8(opened.file)));
    if (!scripted_ && !opened.file.empty()) {
        (void)remember_project(folders_, opened.file);
    }
    autana_.open(opened);
    // A file opened alone has a project around its folder, which nobody asked to have files written in.
    const bool made = !opened.file.empty() && !project::within(folders_.config / project::UNTITLED_DIR, opened.file);
    // A scripted window's untitled project has no file.
    window::ProjectLeft left = opened.file.empty() ? window::ProjectLeft{} : window::project_left(store_, opened.file);
    window::open_view(project_.emplace(), std::move(opened), made);
    project_->left = std::move(left);
}

bool
Window::open_project(const std::filesystem::path& file) {
    std::string why;
    std::optional<project::Project> read = project::read_project(file, &why);
    if (!read) {
        say_refusal({.why = why});
        stop_opening(true);
        return false;
    }
    refusal_ = {};
    use_project(std::move(*read));
    return true;
}

void
Window::ask_demos() {
    if (demos_.opened && project_) {
        window::ask_folder(demos_, project::free_folder(project_->work.docs.project.file.parent_path()));
        return;
    }
    // The copy opened last, else the place a first one goes.
    for (const RecentProject& recent : library_.projects) {
        if (!project_ && project::read_demos(recent.file.parent_path())) {
            window::ask_folder(demos_, recent.file.parent_path());
            return;
        }
    }
    const std::filesystem::path folder = window::demos_folder();
    window::ask_folder(demos_, project::read_demos(folder) ? folder : project::free_folder(folder));
}

void
Window::open_demos(const std::filesystem::path& folder, bool from_dialog, std::optional<Options> scene) {
    // Its watch holds the folder, which a refresh swaps; a new copy leaves the open project be until it is made.
    if (project::read_demos(folder)) {
        close_project();
    }
    stop_opening(true);
    refusal_ = {};
    landed_.reset();
    demos_.scene = std::move(scene);
    std::error_code error;
    window::start_demos(demos_, std::filesystem::absolute(folder, error).lexically_normal(), from_dialog);
}

void
Window::take_demos() {
    const auto landed = demos_.take(static_cast<bool>(closing_));
    if (!landed) {
        return;
    }
    if (!landed->why.empty()) {
        if (demos_.from_dialog) {
            demos_.why = landed->why;
            log::error(landed->why);
        } else {
            say_refusal({.why = landed->why});
        }
        landed_ = false;
        return;
    }
    when_saved([this, result = *landed] { show_demos(result); });
}

void
Window::show_demos(const window::DemoProject::Landed& landed) {
    const std::optional<Options> scene = std::exchange(demos_.scene, std::nullopt);
    demos_.close = true;
    const bool project_open = open_project(landed.folder / project::PROJECT_FILE);
    landed_ = project_open;
    if (!project_open) {
        // A refresh that could not put the old copy back says where it is.
        if (!landed.opened.why.empty()) {
            say_refusal({.why = landed.opened.why});
        }
        return;
    }
    demos_.opened = landed.opened;
    log::info(std::format("the demo project's copy of autana {}: {}{}", landed.opened.commit,
                          project::DEMO_REFRESH_NAMES.at(static_cast<size_t>(landed.opened.refresh)),
                          landed.opened.why.empty() ? "" : " (" + landed.opened.why + ")"));
    // A recent file can belong to a demo retired by this refresh. Leave
    // the refreshed project open at its scene choices in that case.
    std::error_code error;
    if (scene
        && (landed.opened.refresh != project::DemoRefresh::Refreshed
            || std::filesystem::is_regular_file(scene->scene, error))) {
        open_scene(*scene);
    } else if (!scene) {
        open_last_scene({});
    }
}

void
Window::open_last_scene(Options options) {
    if (!project_ || project_->left.scene.empty()) {
        return;
    }
    options.scene = from_utf8(project_->left.scene);
    options.checkpoint_mb = checkpoint_mb_;
    std::error_code error;
    if (project::contains(project_->work.docs.project, options.scene)
        && std::filesystem::is_regular_file(options.scene, error)) {
        open_scene(options);
    }
}

void
Window::save_project_as(const std::filesystem::path& picked) {
    if (!project_) {
        return;
    }
    const std::filesystem::path file = picked.parent_path() / project::PROJECT_FILE;
    // The dialog asked about the name typed, not this one: another project's file is not replaced.
    std::error_code same_error;
    if (std::filesystem::exists(file)
        && !std::filesystem::equivalent(file, project_->work.docs.project.file, same_error)) {
        log::error(std::format("{} already holds a project; save it in another folder", utf8(file.parent_path())));
        return;
    }
    std::string why;
    if (!project::write_project(project_->work.docs.project, file, &why)) {
        log::error(why);
        return;
    }
    log::info(std::format("saved the project {} as {}", project_->work.docs.project.name, utf8(file)));
    const std::filesystem::path saved = std::filesystem::absolute(file).lexically_normal();
    project_->work.docs.project.file = saved;
    project_->work.docs.project.autana.clear();
    project_->work.docs.project.autana_address.reset();
    project_->imports.queue.take_new();
    if (!autana_.saved_as(saved, &why)) {
        say_unkept(why);
    }
    if (!scripted_) {
        (void)remember_project(folders_, saved);
    }
}

void
Window::open(const Options& asked) {
    landed_.reset();
    when_saved([this, asked] { open_file(asked); });
}

void
Window::open_file(const Options& asked) {
    // As the Project panel spells its files: one named as typed is known for the same.
    Options options = asked;
    options.scene = std::filesystem::absolute(asked.scene).lexically_normal();
    if (options.scene.filename() == project::PROJECT_FILE) {
        if (project::read_demos(options.scene.parent_path())) {
            open_demos(options.scene.parent_path(), false);
        } else {
            landed_ = open_project(options.scene);
            if (*landed_) {
                open_last_scene(options);
            }
        }
        return;
    }
    if (!project_ || !project::contains(project_->work.docs.project, options.scene)) {
        // A scene of a demo project opens in it, refreshed first, not alone.
        if (const std::filesystem::path demos = project::demos_around(options.scene); !demos.empty()) {
            open_demos(demos, false, options);
            return;
        }
        // A scripted window keeps its untitled project in memory: it writes nothing to the settings folder.
        use_project(project::untitled(scripted_ ? std::filesystem::path() : folders_.config, options.scene));
    }
    open_scene(options);
}

void
Window::say_refusal(Refusal refused) {
    refusal_ = std::move(refused);
    log::error(refusal_.why);
}

void
Window::refuse(const Options& options, const Refusal& refused) {
    // A refusal of the scene's own files names them already.
    say_refusal(refused.files ? refused
                              : Refusal{.why = failure_of(options.scene, refused.why), .file = options.scene});
    // Packages can move a checkout whose formats this Loupe does not read, then open the scene again.
    const std::filesystem::path& checkout = autana_.tools();
    reopen_.reset();
    if (!checkout.empty()) {
        reopen_ = Reopen{.options = options, .checkout = checkout};
    }
}

bool
Window::waiting_for_packages(const Options& options) {
    if (packages_.preparing.running()) {
        if (!shown_ && !source_) {
            reopen_ = Reopen{.options = options, .checkout = packages_.renderer_folder};
        }
        say_refusal({.why = BUILDING_RENDERER, .waits = true});
        return true;
    }
    // Git is moving a checkout: its tools wait, and Refresh opens the scene it closed when done.
    if (packages_.refreshing) {
        say_refusal({.why = std::format("Packages is refreshing: open {} once that is done", utf8(options.scene)),
                     .waits = true});
        return true;
    }
    return false;
}

void
Window::open_scene(const Options& options) {
    if (waiting_for_packages(options)) {
        landed_ = false;
        return;
    }
    const auto asked_at = std::chrono::steady_clock::now();
    const bool rebuilding = options.scene == open_scene_file();
    std::optional<Rebuilding> replacement;
    if (rebuilding && shown_ && shown_->editor && options.record.empty() && options.out_video.empty()) {
        replacement =
            Rebuilding{.left = left_of(*shown_), .time_ms = shown_->frames->time_ms(shown_->frames->index() - 1)};
        apply_open_flags(replacement->left, options.render, true);
        shown_->stale = true;
    } else {
        close();
    }
    time_panels_.leave(options.scene);
    if (reselect_.scene != options.scene) {
        reselect_ = {};
    }
    stop_opening();
    if (scratch_.path().empty()) {
        show_opened(options, nullptr, {.why = "Loupe has no temporary folder: " + short_reason(scratch_.error())},
                    asked_at);
        return;
    }
    if (utf8(options.scene.filename()).ends_with(RECORDING_SUFFIX)) {
        // Built with Loupe for its pin, so a replay waits for none.
        std::string why;
        std::unique_ptr<Frames> frames;
        if (const auto packs = firmware_packs(copy_.id.autana_commit, firmware_dir(folders_), &why)) {
            frames = open_recording(frame_options(options), *packs, utf8(options.scene.stem()), &why);
        }
        show_opened(options, std::move(frames), {.why = why}, asked_at);
        return;
    }
    if (project::kind_of(options.scene) == project::AssetKind::Source) {
        open_source(options, asked_at);
        return;
    }
    if (autana_.looking()) {
        refusal_ = {};
        waiting_ = options;
        landed_.reset();
        return;
    }
    if (const auto question = autana_.question()) {
        reopen_ = Reopen{.options = options, .checkout = question->folder};
        say_refusal({.why = window::question_text(*question), .waits = true});
        landed_ = false;
        return;
    }
    if (!autana_.unfit().empty()) {
        show_opened(options, nullptr, {.why = autana_.unfit() + "\n" + shown(autana_.tools())}, asked_at);
        return;
    }
    if (open_empty(options)) {
        return;
    }
    opening_ = Opening{
        .options = options, .asked_at = asked_at, .rebuilding = rebuilding, .replacement = std::move(replacement)};
    refusal_ = {};
    landed_.reset();
    if (!open_job_.running()) {
        start_open();
    }
}

void
Window::start_open() {
    if (!opening_ || project::kind_of(opening_->options.scene) == project::AssetKind::Source) {
        return;
    }
    const auto& scene = opening_->options.scene;
    // The ready-made packs are the bundled autana's work: a project on another checkout builds its own.
    const std::optional<ScenePack> sample =
        utf8(scene.filename()).ends_with(SCENE_SUFFIX) && packages::is_bundled(tool_checkout())
            ? sample_for(folders_, scene, copy_.id.autana_commit)
            : std::nullopt;
    if (project_) {
        window::give_way(*project_, scene);
    }
    // The checkouts are taken here, so the build reads nothing this thread sets.
    open_progress_.reset();
    open_job_.start([trust = autana_.trusted(), scene, checkout = tool_checkout(), sample,
                     options = frame_options(opening_->options), replacement = opening_->replacement,
                     &progress = open_progress_](const std::stop_token& stop) {
        Built built = build_and_read(trust, scene, checkout, sample, stop, progress);
        if (replacement) {
            prepare_rebuild(built, options, *replacement, stop);
        }
        return built;
    });
}

void
Window::take_open() {
    const bool cancelled = open_job_.cancelled();
    std::optional<Built> built = open_job_.take();
    if (!built) {
        return;
    }
    if (cancelled) {
        built.reset();
        start_open();
        return;
    }
    // None for a build stopped before it landed.
    std::optional<Opening> opening = std::exchange(opening_, std::nullopt);
    if (!opening) {
        return;
    }
    if (opening->replacement) {
        take_rebuild(*opening, std::move(*built));
        return;
    }
    Refusal refused = built->refused;
    if (built->pack) {
        packages_.failed.clear();
        packages_.reader = renderer_formats(built->pack->renderer);
        packages_.listed = false;
    } else if (!packages::is_bundled(tool_checkout())) {
        packages_.failed = tool_checkout();
        packages_.failure = refused.why;
        packages_.cancelled = false;
        autana_.look(); // gone, or no longer trusted, it is asked about
    }
    std::string& camera = opening->options.render.camera;
    if (opening->rebuilding && !camera.empty() && built->read.scene) {
        const auto* object = built->read.scene->find(camera);
        if (!object || std::ranges::find(object->components, "camera") == object->components.end()) {
            camera.clear();
        }
    }
    const bool textured = left_at(opening->options).textured;
    std::unique_ptr<Frames> frames =
        built->pack ? open_run(frame_options(opening->options), textured, *built->pack, &refused.why) : nullptr;
    show_opened(opening->options, std::move(frames), refused, opening->asked_at, std::move(built->read));
    if (shown_) {
        shown_->ready_made = built->ready_made;
        shown_->scene.shot.versions = std::move(built->versions);
    }
}

void
Window::take_rebuild(const Opening& opening, Built built) {
    if (!built.prepared || !built.read.scene) {
        landed_ = false;
        if (built.refused.why.empty()) {
            built.refused.why = built.read.why.empty() ? "could not read the rebuilt scene" : built.read.why;
        }
        refuse(opening.options, built.refused);
        return;
    }
    const bool scene_open = panels_.is_open(Panel::Scene);
    const bool playing = shown_ && shown_->timeline.playing;
    auto prepared = std::move(*built.prepared);
    prepared.left.object = selected_object();
    close();
    std::string why;
    if (!prepared.frames->adopt_on_window(&why)) {
        landed_ = false;
        refuse(opening.options, {.why = why});
        return;
    }
    prepared.frames->keep_checkpoints(opening.options.checkpoint_mb.value_or(DEFAULT_CHECKPOINT_MB) * MIB);
    auto frames = std::move(prepared.frames);
    show_opened(opening.options, std::move(frames), {}, opening.asked_at, std::move(built.read), std::move(prepared));
    if (shown_) {
        shown_->ready_made = built.ready_made;
        shown_->scene.shot.versions = std::move(built.versions);
        shown_->timeline.playing = playing;
        panels_.set_open(Panel::Scene, scene_open);
    }
}

void
Window::open_source(const Options& options, std::chrono::steady_clock::time_point asked_at) {
    if (!source::reads(options.scene)) {
        say_refusal({.why = failure_of(options.scene, BLEND_REFUSED), .file = options.scene});
        landed_ = false;
        return;
    }
    log::info(std::format("reading {}", utf8(options.scene.filename())));
    opening_ = Opening{.options = options, .asked_at = asked_at};
    landed_.reset();
    source_job_.start([file = options.scene, textures = source::view_settings(folders_.config, options.scene).textures,
                       unpack = !gpu_.device().block_textures](const std::stop_token& stop) {
        return window::read_source_picture(file, textures, unpack, stop);
    });
}

void
Window::take_source() {
    const bool cancelled = source_job_.cancelled();
    std::optional<window::SourceRead> read = source_job_.take();
    if (!read || cancelled) { // `opening_` may be another file's by now
        return;
    }
    const std::optional<Opening> opening = std::exchange(opening_, std::nullopt);
    if (!opening) {
        return;
    }
    const std::filesystem::path& file = opening->options.scene;
    std::string why;
    source_ =
        window::open_source_view(gpu_, file, source::view_settings(folders_.config, file), std::move(*read), &why);
    landed_ = source_.has_value();
    if (!source_) {
        say_refusal({.why = failure_of(file, why), .file = file});
        return;
    }
    refusal_ = {};
    reopen_.reset();
    const double seconds = std::chrono::duration<double>(std::chrono::steady_clock::now() - opening->asked_at).count();
    log::info(std::format("opened {} in {:.1f} s: {} objects, {} triangles, {} of {} images missing, {} MB on the GPU",
                          utf8(file.filename()), seconds, source_->mesh().objects.size(), source_->mesh().row_of.size(),
                          source_->mesh().images_missing, source_->mesh().images.size(),
                          source_->view->drawing().memory_bytes() / MIB));
    if (!scripted_) {
        (void)remember(folders_, file);
    }
    gpu_.set_title(std::format("{}: {}", TITLE, utf8(file.filename())));
}

void
Window::follow_source(const window::SourceAsk& ask) {
    if (!source_) {
        return;
    }
    if (ask.locate) {
        window::browse(gpu_.sdl_window(), window::Dialog::TextureFolder, source_->file.parent_path());
    }
    if (ask.up) {
        window::turn_source(*source_, *ask.up);
        keep_source_settings();
    }
}

void
Window::follow_compare(window::CompareAsk ask) {
    if (!shown_) {
        return;
    }
    switch (ask) {
        case window::CompareAsk::None: break;
        case window::CompareAsk::Sources: compare_with({}); break;
        case window::CompareAsk::Other: window::browse(gpu_.sdl_window(), window::Dialog::Reference); break;
        case window::CompareAsk::Stop:
            shown_->compare.reset();
            shown_->compare_why.clear();
            break;
        case window::CompareAsk::StopFetch: source_fetch_.cancel(edited_scene()); break;
    }
}

void
Window::compare_with(const std::filesystem::path& other) {
    if (!shown_ || !shown_->editor) {
        return;
    }
    shown_->compare_why.clear();
    reference_job_.start([ask = window::ReferenceAsk{.scene = edited_scene(),
                                                     .other = other,
                                                     .config = folders_.config,
                                                     .unpack = !gpu_.device().block_textures,
                                                     .demos = &demo_sources_}](const std::stop_token& stop) {
        return window::read_reference(ask, stop);
    });
}

void
Window::take_reference() {
    std::optional<window::ReferenceRead> read = reference_job_.take();
    if (!read || !shown_ || reference_job_.cancelled()) {
        return;
    }
    const auto images = read->picture ? std::span<const std::optional<source::Texels>>(read->picture->images)
                                      : std::span<const std::optional<source::Texels>>();
    const auto unread = std::ranges::count_if(images, [](const auto& image) { return !image; });
    const std::string lacks =
        unread > 0 ? std::format("; {} of its {} images did not read", unread, images.size()) : "";
    std::string why;
    std::optional<window::CompareView> view = window::open_compare(gpu_, std::move(*read), &why);
    if (!view) {
        log::error(std::format("no source beside the scene: {}", why));
        shown_->compare_why = std::move(why);
        return;
    }
    const std::string placed = view->alignment ? std::format("placed by {} shared names, size x{:.4g}",
                                                             view->alignment->matched, view->alignment->scale)
                                               : "placed as the scene places it";
    log::info(std::format("beside the scene: {}, {}{}", view->name, placed, lacks));
    shown_->compare = std::move(view);
}

void
Window::locate_textures(const std::filesystem::path& folder) {
    if (!source_) {
        return;
    }
    const std::filesystem::path file = source_->file;
    source_->settings.textures = folder;
    keep_source_settings();
    Options again;
    again.scene = file;
    again.checkpoint_mb = checkpoint_mb_;
    open(again);
}

void
Window::keep_source_settings() {
    std::string why;
    if (source_ && !scripted_ && !folders_.config.empty()
        && !source::keep_view_settings(folders_.config, source_->file, source_->settings, &why)) {
        log::error(why);
    }
}

void
Window::stop_opening(bool keep_rebuild) {
    if (opening_ && !(keep_rebuild && opening_->replacement)) {
        log::info(std::format("stopped opening {}", utf8(opening_->options.scene.filename())));
        open_job_.cancel();
        source_job_.cancel();
        opening_.reset();
        landed_ = false;
    }
    if (waiting_ && !(keep_rebuild && shown_ && shown_->stale)) {
        waiting_.reset();
        landed_ = false;
    }
    if (demos_.job.running() && !demos_.job.cancelled()) {
        demos_.job.cancel();
        landed_ = false;
    }
}

void
Window::show_opened(const Options& options, std::unique_ptr<Frames> frames, const Refusal& refused,
                    std::chrono::steady_clock::time_point asked_at, std::optional<editor::SceneRead> read,
                    std::optional<PreparedScene> prepared) {
    landed_ = frames != nullptr;
    window::SceneLeft left = prepared ? std::move(prepared->left) : left_at(options);
    reselect_ = {};
    if (frames == nullptr) {
        refuse(options, refused);
        return;
    }
    refusal_ = {};
    reopen_.reset();
    log::info(std::format("opened {} from {}", frames->scene_id(), utf8(options.scene.filename())));
    engine_out_.emplace(from_utf8((prepared ? prepared->out_bmp : frame_options(options).out_bmp) + ENGINE_OUT_SUFFIX),
                        ENGINE);

    if (!scripted_) {
        (void)remember(folders_, options.scene);
    }
    gpu_.set_title(std::format("{}: {}", TITLE, frames->scene_id()));
    const window::ViewFlight camera = prepared                 ? prepared->camera
                                      : frames->stream_state() ? window::ViewFlight{}
                                                               : look_back(*frames, left, &ok_);
    shown_.emplace(gpu_, std::move(frames), asked_at);
    shown_->camera = camera;
    time_panels_.open(options.scene, shown_->frames->stream_state().has_value());
    ++scene_opens_;
    shown_->source = options;
    shown_->source->render.camera = left.camera;
    shown_->scene.left = left.scene_tab;
    shown_->left = left;
    if (!read) {
        shown_->editor_why = RECORDING_NO_EDITOR;
    } else if (project_) {
        if (std::optional<window::Editor> made =
                window::open_editor(std::move(*read), project_->work, &shown_->editor_why)) {
            shown_->editor.emplace(std::move(*made));
            shown_->editor->marks = {.shown = left.marks, .origin = left.origin};
            if (project_->work.docs.scene.find(left.object) != nullptr) {
                shown_->editor->selected = left.object;
            }
        }
        source_fetch_.start(edited_scene());
    }
}

Options
Window::frame_options(const Options& options) const {
    Options run = options;
    run.out_bmp = utf8(scratch_.path() / FRAME_BMP);
    return run;
}

bool
Window::attach(const window::Reserved& reserved) {
    const std::string& board = reserved.board;
    close_project();
    std::string why = "no settings folder to keep the link's log in";
    std::unique_ptr<Frames> frames;
    std::unique_ptr<window::BoardLink> link;
    if (!folders_.config.empty() && !scratch_.path().empty()) {
        const std::filesystem::path log = folders_.config / LOGS_DIR / std::format("{}.log", board_file_stem(board));
        Options live;
        live.out_bmp = utf8(scratch_.path() / "frame.bmp");
        frames = open_recording(live, reserved.packs, board, &why);
        const auto on_board = [&reserved, &board](std::initializer_list<std::string> words) {
            std::vector<std::string> args = {"-b", board};
            args.insert(args.end(), words);
            if (!reserved.token.empty()) {
                args.insert(args.begin(), {"--lock-token", reserved.token});
            }
            return autana_command(args);
        };
        link = frames != nullptr ? window::BoardLink::start(on_board({"record"}), log, &why) : nullptr;
        if (link != nullptr) {
            // A record that ended early may leave the board recording.
            link->after_failure(on_board({"FRAMEREC", "STOP"}));
        }
    }
    if (link == nullptr) {
        say_refusal({.why = std::format("{}: {}", board, why)});
        return false;
    }
    refusal_ = {};
    gpu_.set_title(std::format("{}: {} (live)", TITLE, board));
    // A live view has no open_s: its waits are timed from autana record.
    shown_.emplace(gpu_, std::move(frames), std::chrono::steady_clock::now());
    panels_.set_open(Panel::Debugger, true);
    shown_->link = std::move(link);
    shown_->board = board;
    const auto listed = std::ranges::find(attach_.list.boards, board, &Board::id);
    shown_->wait.board = listed == attach_.list.boards.end() || listed->port.empty()
                             ? board
                             : std::format("{} ({})", board, listed->port);
    shown_->wait.packs_autana = copy_.id.autana_commit;
    shown_->editor_why = RECORDING_NO_EDITOR;
    // Play draws each frame as it arrives.
    shown_->timeline.playing = true;
    return true;
}

// Once the window is gone, waits for the small pictures' threads: none leaves its copy of the renderer behind.
struct SecondViewsEnd {
    SecondViewsEnd() = default;
    SecondViewsEnd(const SecondViewsEnd&) = delete;
    SecondViewsEnd& operator=(const SecondViewsEnd&) = delete;
    SecondViewsEnd(SecondViewsEnd&&) = delete;
    SecondViewsEnd& operator=(SecondViewsEnd&&) = delete;

    ~SecondViewsEnd() { SecondView::wait_for_ended(); }
};

} // namespace

bool
run_window(const Options& options) {
    std::string why;
    const log::StderrCapture captured;
    const SecondViewsEnd views_end;
    // A run of --ticks is a test's: it never shows on the desktop, and remembers nothing.
    const bool scripted = options.ticks.has_value();
    const std::filesystem::path config = scripted ? std::filesystem::path() : window::folders().config;
    window::Store store(config.empty() ? config : config / STATE_FILE);
    const std::unique_ptr<window::Gpu> gpu =
        window::Gpu::open(TITLE, &why, std::nullopt, scripted, store.read<window::WindowPlace>(WINDOW_PLACE));
    if (gpu == nullptr) {
        log::error(why);
        return false;
    }
    Window window(*gpu, store, options, scripted);
    std::optional<bool> opened = true;
    if (!options.scene.empty()) {
        window.open(options);
        opened = window.take_landed();
    }
    for (int tick = 0; (!options.ticks || tick < *options.ticks) && !window.quit();) {
        if (!gpu->begin_frame()) {
            window.ask_quit();
            continue;
        }
        window.tick();
        // The run's ticks are its scene's: none count while its pack builds.
        if (!opened) {
            opened = window.take_landed();
        }
        tick += opened ? 1 : 0;
    }
    return window.finish() && opened.value_or(false);
}

namespace {

// Gives `window` what `ask` puts in place of GitHub: a copy's update, a demo's source.
void
stand_in(Window& window, Script::Ask& ask) {
    if (ask.update_copy) {
        window.show_update(std::move(*ask.update_copy));
    }
    if (ask.demo_fetch) {
        window.fetch_demos(std::move(*ask.demo_fetch));
    }
}

} // namespace

bool
run_scripted(Script& script, const ScriptedRun& run) {
    std::string why;
    const log::StderrCapture captured;
    const SecondViewsEnd views_end;
    const std::unique_ptr<window::Gpu> gpu = window::Gpu::open(TITLE, &why, run.content_scale, true);
    if (gpu == nullptr) {
        log::error(why);
        return false;
    }
    window::Store store(run.state);
    Window window(*gpu, store, Options{}, true, run.config, run.lock_token);
    script.start();
    for (;;) {
        Script::Ask ask = script.before_tick();
        if (ask.done) {
            break;
        }
        Script::Outcome outcome;
        if (ask.open) {
            window.open(*ask.open);
        }
        stand_in(window, ask);
        if (ask.send) {
            outcome.sent = window.send_board(*ask.send);
        }
        if (!gpu->begin_frame()) {
            window.ask_quit();
            continue;
        }
        window.tick(ask.picture ? &outcome.picture : nullptr);
        outcome.opened = window.take_landed();
        outcome.observed = window.observe();
        script.after_tick(ask, std::move(outcome));
    }
    script.stop();
    return window.finish();
}

} // namespace loupe
