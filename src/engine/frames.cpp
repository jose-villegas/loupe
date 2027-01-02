#include "engine/frames.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <climits>
#include <cstddef>
#include <cstdlib>
#include <exception>
#include <filesystem>
#include <format>
#include <iterator>
#include <map>
#include <optional>
#include <stdexcept>
#include <string>
#include <utility>
#include <vector>

#include "engine/autana.hpp"
#include "engine/latest_mean.hpp"
#include "log/log.hpp"
#include "pack.hpp"
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "tools.hpp"

namespace loupe {

struct Frames::State {
    std::string id; // the scene's
    BuiltPack built;
    std::vector<std::string> args;
    std::vector<char*> argv;
    bool open = false;
    bool keep = false;
    size_t budget = 0; // the checkpoints' memory, at most
    int every = CHECKPOINT_EVERY;
    size_t kept_bytes = 0;
    bool said_over = false;
    int index = 0;
    int added = 0;               // frames cover() put after the run's own
    uint32_t dt_ms = 0;          // the run's, as it opened
    std::vector<uint32_t> times; // each drawn frame's time of play: the dts through it, so replays take each dt again
    std::map<int, render_host_checkpoint_t*> checkpoints; // the state before drawing frame key
    // While observing or placing: the state before drawing the shown frame,
    // apart from the kept checkpoints, which thinning may drop.
    render_host_checkpoint_t* held = nullptr;
    int64_t drawn = 0;                      // engine frames, replays included
    LatestMean draws_ms{Frames::DRAW_SPAN}; // the latest engine frames' draw times

    // Draws one engine frame `step_ms` on, counted and timed.
    void
    step_engine(uint32_t step_ms) {
        const input_t input = {};
        const auto began = std::chrono::steady_clock::now();
        engine().render_host_step(step_ms, &input);
        draws_ms.add(std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - began).count());
        drawn++;
    }

    // The state after the first frame, which show() starts from; what it last showed, and through which camera.
    render_host_checkpoint_t* start = nullptr;
    std::optional<uint64_t> showed;
    std::string showed_through;

    // What the editor set, counted at each change.
    const Edits&
    edits() const {
        return edits_;
    }

    Edits&
    edit() {
        edited++;
        return edits_;
    }

    uint64_t edited = 0;
    uint64_t placements = 0;
    bool placements_pending = false;
    // A stream (open_stream): every frame is drawn from its keyframe, so held
    // and the checkpoints stay empty, and an observer is redrawn as a seek.
    bool stream = false, live = false, observing = false;
    std::optional<transformf_t> view_pose;
    // A stream's last drawn frame's view: where an observer starts on a generated one.
    std::optional<transformf_t> drawn_pose;

    // Tracks an editor set on a director (set_tracks): the entry and the
    // storage the director points into, which director_set_tracks wants
    // aligned for anim_tracks_t (max_align_t is).
    struct Retrack {
        std::shared_ptr<const std::vector<uint8_t>> trck;
        std::vector<std::max_align_t> storage;
    };

    // The tracks each director plays, by name; and the sets each checkpoint
    // holds its directors pointing into, kept while it lives (save, free).
    std::map<std::string, std::shared_ptr<Retrack>> retracked;
    std::map<render_host_checkpoint_t*, std::vector<std::shared_ptr<Retrack>>> pinned;
    // A checkpoint of the state now, pinning the sets it points into; none when autana could not save one.
    render_host_checkpoint_t* save();
    // Frees `checkpoint` and lets go of the sets it pinned.
    void free(render_host_checkpoint_t* checkpoint);
    // Every director's set tracks on it again: a restore brings back the tracks the checkpoint was saved under.
    bool retrack() const;
    // Sets `trck` on `director`; the entry is not in edits() yet.
    bool put_tracks(const std::string& director, std::shared_ptr<const std::vector<uint8_t>> trck, std::string* why);
    std::vector<entity_t> textured;
    std::string texture_refusal;
    bool open_textures(bool on, std::string* why);
    bool apply_textures(bool on, std::string* why) const;
    // A restore with the picked view kept and every director's set tracks on it again.
    bool restore(render_host_checkpoint_t* checkpoint) const;
    // Before a frame: every placed object where it was placed, every held director paused where it was held.
    void hold() const;
    // The moment's stopped directors (show()): held too, but before the placed objects, which a stopped one leaves alone.
    std::map<std::string, uint32_t> stopped;
    // The first frame drawn with a camera flown.
    int flown_from = INT_MAX;
    // The frame being drawn is the held one shown again: the next is drawn from the state before it, not from this one.
    bool showing = false;

    // Checkpoints sit before frames FIRST_SEEKABLE, FIRST_SEEKABLE + every...
    bool
    on_grid(int frame) const {
        return (frame - Frames::FIRST_SEEKABLE) % every == 0;
    }

    std::map<int, render_host_checkpoint_t*>::iterator
    drop(std::map<int, render_host_checkpoint_t*>::iterator it) {
        kept_bytes -= engine().render_host_checkpoint_bytes(it->second);
        free(it->second);
        return checkpoints.erase(it);
    }

    // Whether frame `frame` was drawn, so its dt is known.
    bool
    drawn_at(int frame) const {
        return frame >= 0 && frame < std::ssize(times);
    }

    // The dt frame `frame`, drawn, took.
    uint32_t
    dt_at(int frame) const {
        const auto at = static_cast<size_t>(frame);
        return times[at] - (at == 0 ? 0 : times[at - 1]);
    }

    // Frees the checkpoints after frame `frame` and forgets the times from it on.
    void
    forget_after(int frame) {
        for (auto it = checkpoints.upper_bound(frame); it != checkpoints.end();) {
            it = drop(it);
        }
        times.resize(static_cast<size_t>(std::max(frame, 0)));
    }

    // Past the budget, keeps every other checkpoint, so the interval doubles and coverage stays even.
    void
    thin() {
        while (kept_bytes > budget && checkpoints.size() > 1) {
            every *= 2;
            for (auto it = checkpoints.begin(); it != checkpoints.end();) {
                it = on_grid(it->first) ? std::next(it) : drop(it);
            }
        }
        if (kept_bytes > budget && !said_over) {
            said_over = true;
            log::warn(std::format("one checkpoint holds {} bytes, over the {}-byte budget", kept_bytes, budget));
        }
    }

  private:
    Edits edits_;
};

Frames::Own::Own(std::unique_ptr<State> state) : state_(std::move(state)), thread_(std::this_thread::get_id()) {}

Frames::Own::~Own() = default;

Frames::State*
Frames::Own::operator->() const {
    if (std::this_thread::get_id() != thread_) {
        throw std::logic_error("a scene is used on a thread that did not open it");
    }
    return state_.get();
}

namespace {

bool
begin_scene(const RendererPtr& renderer, const std::filesystem::path& folder, std::string* why) {
    if (!begin_run(renderer, why)) {
        return false;
    }
    if (!engine().asset_store_set_folder(utf8(folder).c_str())) {
        *why = "cannot set the pack folder to " + utf8(folder);
        end_run();
        return false;
    }
    return true;
}

// The scene provider's command line for scene `id` and `options`: only the
// flags given, as scene_viewer.sh passes them.
std::vector<std::string>
provider_args(const std::string& id, const Options& options) {
    std::vector<std::string> args = {"loupe", "--scene", id};
    const std::vector<std::string> render = options.render.args();
    args.insert(args.end(), render.begin(), render.end());
    const auto add = [&args](const char* flag, const std::string& value) {
        if (!value.empty()) {
            args.insert(args.end(), {flag, value});
        }
    };
    add("--frames", options.frames ? std::to_string(*options.frames) : "");
    add("--dt", options.dt_ms ? std::to_string(*options.dt_ms) : "");
    add("-o", options.out_bmp);
    add("--video", options.out_video);
    add("--record", options.record);
    return args;
}

// The provider of this thread's run: a thread opens one Frames at a time.
thread_local const frame_provider_t* provider = nullptr;

// The render context the provider draws through; null for one that draws without.
render_context_t*
context() {
    return provider->render_context != nullptr ? provider->render_context() : nullptr;
}

// A checkpoint stores its camera and debug view. Keep the ones the user picked since.
bool
restore_keeping_view(render_host_checkpoint_t* checkpoint) {
    render_context_t* drawing = context();
    const int picked = engine().render_context_info(drawing).debug_view;
    const entity_t camera = engine().camera_active();
    if (!engine().render_host_restore(checkpoint)) {
        return false;
    }
    if (!handle_equal(camera, engine().camera_active()) && !engine().camera_activate(camera)) {
        return false;
    }
    if (drawing != nullptr) {
        engine().render_context_set_debug_view(drawing, picked);
    }
    return true;
}

bool
same_pose(const transformf_t& a, const transformf_t& b) {
    const auto parts = [](const transformf_t& t) {
        return std::array{t.position.x, t.position.y, t.position.z, t.rotation.x, t.rotation.y,
                          t.rotation.z, t.rotation.w, t.scale.x,    t.scale.y,    t.scale.z};
    };
    return parts(a) == parts(b);
}

entity_t
scene_root() {
    entity_t root = engine().camera_active();
    if (handle_is_none(root)) {
        return entity_t{}; // ENTITY_NONE, the zero handle, without its C compound literal
    }
    for (entity_t up = engine().entity_parent(root); !handle_is_none(up); up = engine().entity_parent(up)) {
        root = up;
    }
    return root;
}

entity_t
entity_named(const std::string& name) {
    const entity_t root = scene_root();
    return handle_is_none(root) ? entity_t{} : engine().entity_find(root, engine().name_hash(name.c_str()));
}

asset_view_t
view_of(const std::vector<uint8_t>& bytes) {
    return asset_view_t{bytes.data(), static_cast<uint32_t>(bytes.size())};
}

} // namespace

render_host_checkpoint_t*
Frames::State::save() {
    // NOLINTNEXTLINE(misc-const-correctness): handed back to be restored and freed
    render_host_checkpoint_t* checkpoint = engine().render_host_save();
    if (checkpoint != nullptr && !retracked.empty()) {
        std::vector<std::shared_ptr<Retrack>>& sets = pinned[checkpoint];
        for (const auto& [name, set] : retracked) {
            sets.push_back(set);
        }
    }
    return checkpoint;
}

void
Frames::State::free(render_host_checkpoint_t* checkpoint) {
    pinned.erase(checkpoint);
    engine().render_host_checkpoint_free(checkpoint);
}

bool
Frames::State::retrack() const {
    bool all = true;
    for (const auto& [name, set] : retracked) {
        scene_failure_t why;
        const auto bytes = set->storage.size() * sizeof(std::max_align_t);
        if (!engine().director_set_tracks(entity_named(name), view_of(*set->trck), set->storage.data(), bytes, &why)) {
            log::error(std::format("{}'s tracks no longer apply after a restore: {}", name, why.what));
            all = false;
        }
    }
    return all;
}

// Sets `entity` where it was placed, but for what its director writes.
static void
put_placed(entity_t entity, const Frames::Placed& placed) {
    const transformf_t now = engine().transform_local(entity);
    transformf_t local = placed.local;
    if (placed.driven.position) {
        local.position = now.position;
    }
    if (placed.driven.rotation) {
        local.rotation = now.rotation;
    }
    if (placed.driven.scale) {
        local.scale = now.scale;
    }
    engine().transform_set_local(entity, local);
}

void
Frames::State::hold() const {
    const auto stand = [](const std::map<std::string, uint32_t>& directors) {
        for (const auto& [name, t_ms] : directors) {
            const entity_t director = entity_named(name);
            if (!handle_is_none(director)) {
                engine().director_pause(director);
                engine().director_seek(director, t_ms);
            }
        }
    };
    stand(stopped);
    for (const auto& [name, placed] : edits().placed) {
        const entity_t entity = entity_named(name);
        if (!handle_is_none(entity) && !edits().flown.contains(name)) { // a flight says where its camera is
            put_placed(entity, placed);
        }
    }
    stand(edits().held);
}

bool
Frames::State::restore(render_host_checkpoint_t* checkpoint) const {
    if (!restore_keeping_view(checkpoint) || !retrack()) {
        return false;
    }
    std::string why;
    if (!apply_textures(edits().textures, &why)) {
        log::error(why);
        return false;
    }
    return true;
}

bool
Frames::State::apply_textures(bool on, std::string* why) const {
    for (const entity_t entity : textured) {
        scene_failure_t error;
        if (!engine().renderer_set_textured(entity, on, &error)) {
            *why = std::format("cannot turn textures {} for {}: {} (status {}, asset {})", on ? "on" : "off",
                               engine().entity_name(entity), error.what, static_cast<int>(error.status),
                               engine().asset_status_text(error.asset));
            return false;
        }
    }
    return true;
}

std::optional<bool>
Frames::textures() const {
    return state_->textured.empty() ? std::nullopt : std::optional(state_->edits().textures);
}

bool
Frames::State::open_textures(bool on, std::string* why) {
    const entity_t root = scene_root();
    for (entity_t e = engine().entity_next(root, {}); !handle_is_none(e); e = engine().entity_next(root, e)) {
        if (engine().renderer_has_textures(e)) {
            textured.push_back(e);
        }
    }
    // Checkpoints copy allocation pointers. Open even hidden textures now; retry a refusal only on reload.
    if (!apply_textures(true, &texture_refusal) || !on) {
        // The engine keeps changes to renderers before the one it refused.
        return apply_textures(false, why);
    }
    return true;
}

bool
Frames::set_textures(bool on, std::string* why) {
    State& s = *state_;
    if (s.stream) {
        return true;
    }
    if (s.textured.empty()) {
        if (!s.open_textures(on, why)) {
            return false;
        }
    } else if (s.texture_refusal.empty() && !s.apply_textures(on, why)) {
        std::string ignored;
        (void)s.apply_textures(s.edits().textures, &ignored);
        return false;
    }
    if (on && !s.texture_refusal.empty()) {
        *why = s.texture_refusal;
        return false;
    }
    s.edit().textures = on;
    if (!(s.held != nullptr ? redraw_held() : redraw_shown())) {
        *why = "cannot redraw the frame with the chosen textures";
        return false;
    }
    return true;
}

Frames::Frames(std::unique_ptr<State> state) : state_(std::move(state)) {}

std::optional<Frames::BuiltPack>
Frames::build(const packages::RendererTrust& trust, const std::filesystem::path& scene,
              const std::filesystem::path& checkout, std::string* why, const std::stop_token& stop, bool* files_refused,
              packages::BuildProgress* progress) {
    const auto began = std::chrono::steady_clock::now();
    const auto renderer = packages::prepare_renderer(trust, checkout, packages::cache_root(), why, stop, progress);
    if (!renderer) {
        return std::nullopt;
    }
    const auto formats = renderer_formats(renderer);
    std::optional<ScenePack> pack = resolve_scene(scene, checkout, why, stop, files_refused, &formats);
    if (!pack) {
        return std::nullopt;
    }
    return BuiltPack{.pack = std::move(*pack),
                     .seconds = std::chrono::duration<double>(std::chrono::steady_clock::now() - began).count(),
                     .renderer = renderer};
}

std::unique_ptr<Frames>
Frames::open(const Options& options, std::string* why) {
    const std::optional<BuiltPack> built = build({}, options.scene, tool_checkout(), why);
    return built ? open(options, *built, why) : nullptr;
}

std::unique_ptr<Frames>
Frames::open(const Options& options, const BuiltPack& built, std::string* why) {
    const ScenePack* pack = &built.pack;
    auto state = std::make_unique<State>();
    state->id = pack->id;
    state->built = built;
    state->args = provider_args(pack->id, options);
    state->argv = argv_of(state->args);
    int exit_code = 0;
    if (!begin_scene(built.renderer, pack->folder, why)) {
        return nullptr;
    }
    provider = engine().render_scene_provider();
    if (!engine().render_host_open(provider, static_cast<int>(state->args.size()), state->argv.data(), &exit_code)) {
        const auto renderer = built.renderer ? built.renderer : bundled_renderer(why);
        *why = std::format("autana {} refused the scene. The pack may require another autana version; "
                           "choose it in Packages. See the Console for the renderer's reason.",
                           renderer_version(renderer));
        provider = nullptr;
        end_run();
        return nullptr;
    }
    state->open = true;
    state->dt_ms = engine().render_host_frame()->dt_ms;
    return std::unique_ptr<Frames>(new Frames(std::move(state)));
}

std::unique_ptr<Frames>
Frames::open_stream(const Options& options, const std::filesystem::path& packs, std::string id, std::string* why) {
    auto state = std::make_unique<State>();
    state->id = std::move(id);
    state->stream = true;
    state->live = options.scene.empty();
    state->args = {"loupe"};
    if (!begin_scene({}, packs, why)) {
        return nullptr;
    }
    if (state->live) {
        // No frame yet: the host refuses a run of none, and the stream's own count is read live.
        engine().stream_forget();
        state->args.insert(state->args.end(), {"--frames", "1"});
    } else {
        state->args.insert(state->args.end(), {"--stream", utf8(options.scene)});
    }
    if (!options.out_bmp.empty()) {
        state->args.insert(state->args.end(), {"-o", options.out_bmp});
    }
    state->argv = argv_of(state->args);
    int exit_code = 0;
    provider = engine().render_stream_provider();
    if (!engine().render_host_open(provider, static_cast<int>(state->args.size()), state->argv.data(), &exit_code)) {
        const stream_status_t status = engine().stream_status();
        *why = status.refused ? status.why : "the stream did not open; autana said why above";
        provider = nullptr;
        end_run();
        return nullptr;
    }
    state->open = true;
    return std::unique_ptr<Frames>(new Frames(std::move(state)));
}

Frames::~Frames() {
    try {
        if (in_transit_) {
            // A cancelled or superseded candidate may be dropped with the old run still bound here.
            const auto* previous_provider = std::exchange(provider, nullptr);
            RendererPtr previous = exchange_run(std::move(in_transit_));
            state_.bind_here();
            (void)close();
            (void)exchange_run(std::move(previous));
            provider = previous_provider;
            return;
        }
        (void)close();
    } catch (const std::exception& error) { // closed on a thread other than its own
        log::error(std::format("cannot close {}: {}", state_->id, error.what()));
        std::terminate();
    }
}

void
Frames::release_to_window() {
    if (!state_->open || state_->stream) {
        throw std::logic_error("only an open scene can be handed to the window");
    }
    provider = nullptr;
    in_transit_ = exchange_run();
}

bool
Frames::adopt_on_window(std::string* why) {
    if (!in_transit_ || !begin_run(in_transit_, why)) {
        return false;
    }
    in_transit_.reset();
    state_.bind_here();
    provider = engine().render_scene_provider();
    return true;
}

const std::string&
Frames::scene_id() const {
    return state_->id;
}

const Frames::BuiltPack&
Frames::built() const {
    return state_->built;
}

int
Frames::count() const {
    return state_->stream ? engine().stream_status().frames : engine().render_host_frame()->count + state_->added;
}

void
Frames::cover(uint32_t t_ms) {
    const uint32_t end_ms = state_->stream ? t_ms : time_ms(count() - 1);
    if (t_ms > end_ms && state_->dt_ms > 0) {
        state_->added += static_cast<int>((t_ms - end_ms + state_->dt_ms - 1) / state_->dt_ms);
    }
}

uint32_t
Frames::dt_ms() const {
    return state_->stream ? engine().stream_frame_info(state_->index).dt_ms : state_->dt_ms;
}

void
Frames::keep_checkpoints(size_t budget_bytes) {
    state_->keep = true;
    state_->budget = budget_bytes;
    state_->thin();
}

int
Frames::checkpoint_every() const {
    return state_->every;
}

size_t
Frames::checkpoint_bytes() const {
    return state_->kept_bytes;
}

bool
Frames::has_views() const {
    return context() != nullptr;
}

int
Frames::view() const {
    return engine().render_context_info(context()).debug_view;
}

bool
Frames::set_view(int view) {
    if (!has_views()) {
        return false;
    }
    engine().render_context_set_debug_view(context(), view);
    if (this->view() != view) {
        return false;
    }
    // Held (observing or placing), the checkpoint redraws the shown frame in one step; restoring keeps the view set here.
    return state_->held != nullptr || state_->observing ? redraw_unheld() : redraw_shown();
}

bool
Frames::step(uint32_t dt_ms) {
    const State& s = *state_;
    // Flown while paused at the first seekable frame, it was shown without its path's history: play needs that.
    if (s.held != nullptr && s.index - 1 == FIRST_SEEKABLE && !s.edits().flown.empty() && !redraw_unheld()) {
        return false;
    }
    release_hold();
    return advance(dt_ms);
}

bool
Frames::advance_stream() {
    State& s = *state_;
    if (s.index >= count()) {
        return false;
    }
    const auto draw = [&s] {
        const stream_frame_info_t info = engine().stream_frame_info(engine().stream_next());
        s.step_engine(info.dt_ms);
        const auto* kept = engine().render_context_info(context()).kept;
        if ((info.flags & FRAME_RECORD_GENERATED) == 0 && kept != nullptr) {
            s.drawn_pose = engine().render_view_pose(kept);
        }
    };
    // A generated frame has no meshes and leaves no drawn view. So a jump onto one draws the frame before it first,
    // and an observer stops there: it cannot follow a warp.
    const bool generated = (engine().stream_frame_info(s.index).flags & FRAME_RECORD_GENERATED) != 0;
    const bool observed = generated && s.observing;
    if (engine().stream_next() != s.index || observed) {
        const int from = generated && s.index > 0 ? s.index - 1 : s.index;
        if (!engine().stream_seek(from)) {
            return false;
        }
        if (from != s.index) {
            draw();
        }
    }
    if (!observed) {
        draw();
    }
    s.index++;
    return true;
}

bool
Frames::advance(uint32_t dt_ms) {
    State& s = *state_;
    if (s.stream) {
        return advance_stream();
    }
    if (s.drawn_at(s.index) && s.dt_at(s.index) != dt_ms) {
        s.forget_after(s.index);
    }
    bool saved = true;
    // From frame 1: autana restores only state whose allocations the first frame made.
    if (s.keep && s.on_grid(s.index) && !s.checkpoints.contains(s.index)) {
        render_host_checkpoint_t* checkpoint = s.save();
        saved = checkpoint != nullptr;
        if (saved) {
            s.checkpoints[s.index] = checkpoint;
            s.kept_bytes += engine().render_host_checkpoint_bytes(checkpoint);
            s.thin();
        } else {
            log::warn(std::format("no checkpoint before frame {}; seeks back past it will fail", s.index));
        }
    }
    s.hold();
    fly_cameras(dt_ms);
    s.step_engine(dt_ms);
    s.placements_pending = false;
    if (s.index == std::ssize(s.times)) {
        s.times.push_back((s.times.empty() ? 0 : s.times.back()) + dt_ms);
    }
    s.index++;
    return saved;
}

void
Frames::fly_cameras(uint32_t dt_ms) {
    State& s = *state_;
    const uint32_t before_ms = time_ms(s.index - 1);
    const auto put = [&s](uint32_t t_ms) {
        for (const auto& [name, pose] : s.edits().flown) {
            const entity_t entity = entity_named(name);
            if (!handle_is_none(entity)) {
                engine().transform_set_local(entity, pose(t_ms));
            }
        }
    };
    bool jumped = false;
    for (const auto& [name, pose] : s.edits().flown) {
        const entity_t entity = entity_named(name);
        if (handle_is_none(entity)) {
            continue;
        }
        s.flown_from = std::min(s.flown_from, s.index);
        // The camera's clip stops where flying took over, on its own animator or the director that writes it.
        engine().animator_set_paused(entity, ANIMATOR_CURRENT, true);
        const entity_t director = engine().camera_director(entity);
        if (!handle_is_none(director)) {
            engine().director_pause(director);
        }
        // Moving on from where this path had it a frame ago, the camera keeps the frame history, as on its clip.
        // From anywhere else (flown while paused, a state from before the flight) it jumped: cut.
        if (is_active(name) && !same_pose(engine().transform_local(entity), pose(before_ms))) {
            engine().camera_cut(entity);
            jumped = true;
        }
    }
    if (jumped && s.index == FIRST_SEEKABLE && !s.showing) {
        // The state after frame 0, which no seek draws again: drawn here on this path, the history starts as the
        // path's own does. A frame only shown leaves no history, so a camera moved while paused is drawn once.
        put(before_ms);
        s.step_engine(0);
    }
    put(before_ms + dt_ms);
}

// How many of a live stream's frames may wait before a tick seeks to the
// newest rather than stepping. A step draws one frame on from the last; a
// seek decodes from the keyframe before it, about six steps' time, so it
// pays only past a backlog that stepping, one a tick, is slow to drain. A
// board's frames arrive in chunks of up to 8, which stepping keeps up with.
constexpr int LIVE_SEEK_BEHIND = 16;

bool
Frames::play_live_tick() {
    return count() - index() > LIVE_SEEK_BEHIND ? seek(count() - 1) : step(dt_ms());
}

bool
Frames::seek(int index) {
    do {
        if (!seek_tick(index)) {
            return false;
        }
    } while (state_->index - 1 != index);
    return true;
}

bool
Frames::seek_tick(int index) {
    if (index < 0) {
        return false;
    }
    if (state_->stream) {
        if (index >= count()) {
            return false;
        }
        release_hold();
        state_->index = index;
        return advance(0);
    }
    // Releasing a placement or observer already costs one redraw.
    if (state_->held != nullptr) {
        return redraw_unheld();
    }
    if (index < state_->index - 1 && !restore_before(index)) {
        return false;
    }
    step_to(std::min(index, state_->index));
    return true;
}

bool
Frames::restore_before(int index) {
    State& s = *state_;
    auto from = s.checkpoints.upper_bound(index);
    if (from == s.checkpoints.begin()) {
        return false;
    }
    --from;
    if (!s.restore(from->second)) {
        return false;
    }
    s.index = from->first;
    return true;
}

void
Frames::step_to(int index) {
    const State& s = *state_;
    while (s.index <= index) {
        advance(s.drawn_at(s.index) ? s.dt_at(s.index) : dt_ms());
    }
}

bool
Frames::redraw_shown() {
    const int shown = state_->index - 1;
    if (state_->stream) {
        state_->index = std::max(shown, 0);
        return shown < 0 || advance(0);
    }
    // Nothing drawn yet, or no checkpoint before the shown frame: the next step draws under the view.
    if (shown < 0 || state_->checkpoints.upper_bound(shown) == state_->checkpoints.begin()) {
        return true;
    }
    if (!restore_before(shown)) {
        return false;
    }
    step_to(shown);
    return true;
}

bool
Frames::can_observe() const {
    const render_debug_view_t* row = engine().render_context_debug_view(view());
    return row != nullptr && row->second_view != nullptr;
}

bool
Frames::observe(std::optional<transformf_t> pose) {
    const int shown = state_->index - 1;
    if (!can_observe() || shown < 0) {
        return false;
    }
    if (!pose) {
        return redraw_unheld();
    }
    engine().render_context_set_observer(context(), &*pose);
    return redraw_held();
}

bool
Frames::redraw_held() {
    State& s = *state_;
    const int shown = s.index - 1;
    if (shown < 0) {
        return true;
    }
    if (s.stream) {
        s.observing = true;
        s.index = shown;
        return advance(0);
    }
    if (s.held == nullptr) {
        // Once: back to just before the shown frame, and hold that state.
        if (!restore_before(shown)) {
            return false;
        }
        step_to(shown - 1);
        s.held = s.save();
        if (s.held == nullptr) {
            log::error(std::format("no checkpoint before frame {} to redraw it from", shown));
            step_to(shown);
            return false;
        }
    } else if (s.restore(s.held)) {
        s.index = shown;
    } else {
        return false;
    }
    s.showing = true;
    const bool drew = advance(s.dt_at(shown));
    s.showing = false;
    return drew;
}

bool
Frames::redraw_unheld() {
    State& s = *state_;
    if (s.stream) {
        if (!s.observing) {
            return true;
        }
        release_hold();
        s.index--;
        return advance(0);
    }
    if (s.held == nullptr) {
        return true;
    }
    const int shown = s.index - 1;
    const bool restored = s.restore(s.held);
    engine().render_context_set_observer(context(), nullptr);
    if (restored) {
        s.index = shown;
    }
    const bool drew = restored && advance(s.dt_at(shown));
    release_hold();
    return drew;
}

std::optional<transformf_t>
Frames::observer_pose() const {
    if (!can_observe()) {
        return std::nullopt;
    }
    const render_context_t* drew = context();
    transformf_t pose;
    if (engine().render_context_observer_pose(drew, &pose)) {
        return pose;
    }
    const auto* kept = engine().render_context_info(drew).kept;
    if (!kept) {
        return state_->drawn_pose;
    }
    return engine().render_view_pose(kept);
}

box3f_t
Frames::scene_box() const {
    const entity_t camera = engine().camera_active();
    return handle_is_none(camera) ? box3f_empty() : engine().scene_bounds(camera);
}

bool
Frames::place(const std::string& object, const transformf_t& local, const Driven& driven) {
    return stage_place(object, local, driven) && draw_placements();
}

bool
Frames::stage_place(const std::string& object, const transformf_t& local, const Driven& driven) {
    const entity_t entity = entity_named(object);
    if (handle_is_none(entity)) {
        return false;
    }
    const Placed placed{.local = local, .driven = driven};
    state_->edit().placed[object] = placed;
    put_placed(entity, placed);
    ++state_->placements;
    state_->placements_pending = true;
    return true;
}

bool
Frames::draw_placements() {
    return !state_->placements_pending || redraw_held();
}

uint64_t
Frames::placements() const {
    return state_->placements;
}

bool
Frames::fly(const std::string& camera, PoseAt pose) {
    if (handle_is_none(entity_named(camera))) {
        return false;
    }
    state_->edit().flown[camera] = std::move(pose);
    return redraw_held();
}

bool
Frames::view_from(std::optional<transformf_t> pose, bool jump) {
    if (state_->stream) {
        return false;
    }
    const entity_t camera = engine().camera_active();
    if (handle_is_none(camera)) {
        return false;
    }
    if (jump && pose && state_->view_pose) {
        engine().camera_cut(camera);
    }
    state_->view_pose = pose;
    engine().scene_set_view_pose(pose ? &*pose : nullptr);
    // Redraw at the current time. No scene object moved or needs replaying.
    state_->step_engine(0);
    return true;
}

bool
Frames::following() const {
    return !state_->view_pose;
}

bool
Frames::land(const std::string& camera) {
    State& s = *state_;
    if (!s.edits().flown.contains(camera)) {
        return true;
    }
    s.edit().flown.erase(camera);
    // Checkpoints from the frames flown hold the clip paused where flying left it: replay from one before them.
    for (auto it = s.checkpoints.upper_bound(s.flown_from); it != s.checkpoints.end();) {
        it = s.drop(it);
    }
    if (s.edits().flown.empty()) {
        s.flown_from = INT_MAX;
    }
    release_hold();
    const int shown = s.index - 1;
    if (shown < 0) {
        return true;
    }
    if (!restore_before(shown)) {
        return false;
    }
    step_to(shown);
    return true;
}

namespace {

// The scene's director named `name` with a timeline to play; none without one.
std::optional<entity_t>
director_named(const std::string& name) {
    const entity_t entity = entity_named(name);
    if (handle_is_none(entity) || engine().director_duration_ms(entity) == 0) {
        return std::nullopt;
    }
    return entity;
}

} // namespace

std::optional<Frames::DirectorClock>
Frames::director_clock(const std::string& director) const {
    const std::optional<entity_t> entity = director_named(director);
    if (!entity) {
        return std::nullopt;
    }
    return DirectorClock{.t_ms = engine().director_time_ms(*entity),
                         .duration_ms = engine().director_duration_ms(*entity),
                         .playing = engine().director_playing(*entity)};
}

bool
Frames::seek_director(const std::string& director, uint32_t t_ms) {
    const std::optional<entity_t> entity = director_named(director);
    if (!entity) {
        return false;
    }
    state_->edit().held[director] = t_ms;
    engine().director_pause(*entity);
    engine().director_seek(*entity, t_ms);
    // The redraw seeks every held director again before its frame.
    return redraw_held();
}

bool
Frames::play_director(const std::string& director) {
    const std::optional<entity_t> entity = director_named(director);
    if (!entity) {
        return false;
    }
    state_->edit().held.erase(director);
    engine().director_play(*entity);
    return true;
}

bool
Frames::set_tracks(const std::string& director, std::vector<uint8_t> trck, std::string* why) {
    auto shared = std::make_shared<const std::vector<uint8_t>>(std::move(trck));
    if (!state_->put_tracks(director, shared, why)) {
        return false;
    }
    state_->edit().tracks[director] = std::move(shared);
    return redraw_held();
}

bool
Frames::State::put_tracks(const std::string& director, std::shared_ptr<const std::vector<uint8_t>> trck,
                          std::string* why) {
    const std::optional<entity_t> entity = director_named(director);
    if (!entity) {
        *why = std::format("the scene has no director {} with a timeline", director);
        return false;
    }
    auto set = std::make_shared<Retrack>();
    set->trck = std::move(trck);
    scene_failure_t failure;
    const size_t bytes = engine().director_tracks_bytes(*entity, view_of(*set->trck), &failure);
    if (bytes == 0) {
        *why = std::format("{} refuses the tracks: {}", director, failure.what);
        return false;
    }
    set->storage.resize((bytes + sizeof(std::max_align_t) - 1) / sizeof(std::max_align_t));
    if (!engine().director_set_tracks(*entity, view_of(*set->trck), set->storage.data(), bytes, &failure)) {
        *why = std::format("{} refuses the tracks: {}", director, failure.what);
        return false;
    }
    retracked[director] = std::move(set);
    return true;
}

std::optional<Frames::Moment>
Frames::moment() const {
    const State& s = *state_;
    if (s.stream || s.index <= 0) {
        return std::nullopt;
    }
    Moment now{.t_ms = time_ms(s.index - 1), .edited = s.edited, .edits = s.edits(), .directors = {}, .stopped = {}};
    const entity_t root = scene_root();
    for (entity_t e = engine().entity_next(root, {}); !handle_is_none(e); e = engine().entity_next(root, e)) {
        if (engine().director_duration_ms(e) > 0 && engine().entity_name(e) != nullptr) {
            const std::string name = engine().entity_name(e);
            const bool writes = engine().director_playing(e) || s.edits().held.contains(name);
            (writes ? now.directors : now.stopped)[name] = engine().director_time_ms(e);
        }
    }
    return now;
}

bool
Frames::prepare_to_show(std::string* why) {
    State& s = *state_;
    // The first frame takes no time, so every later moment is reached by stepping forward from it.
    if (s.stream || s.index != 0 || !advance(0)) {
        *why = "the scene's first frame failed";
        return false;
    }
    std::string refusal;
    if (!s.open_textures(false, &refusal)) {
        log::warn(refusal);
    }
    s.start = s.save();
    if (s.start == nullptr) {
        *why = "no checkpoint after the scene's first frame";
    }
    return s.start != nullptr;
}

// The engine poses a skinned object every few frames, so a jump ends in this many ordinary steps.
constexpr int SETTLE_STEPS = 2;
constexpr uint32_t SETTLE_MS = 16;
// The longest step still taken as play going on; a longer one is a jump.
constexpr uint32_t PLAY_ON_MS = 250;

bool
Frames::jump_near(const Moment& moment) {
    State& s = *state_;
    // By name, so that a field added to Edits does not compile until it is shown here.
    const auto& [placed, flown, held, tracks, textures] = moment.edits;
    for (const auto& [director, trck] : tracks) {
        const auto had = s.edits().tracks.find(director);
        std::string why;
        if ((had == s.edits().tracks.end() || had->second != trck) && !s.put_tracks(director, trck, &why)) {
            log::error(why);
            return false;
        }
    }
    s.edit() = {.placed = placed, .flown = flown, .held = held, .tracks = tracks, .textures = textures};
    if (!s.restore(s.start)) {
        return false;
    }
    s.index = FIRST_SEEKABLE;
    s.times.resize(FIRST_SEEKABLE);
    s.edit().held = moment.directors;
    s.stopped = moment.stopped;
    return moment.t_ms <= SETTLE_STEPS * SETTLE_MS || advance(moment.t_ms - (SETTLE_STEPS * SETTLE_MS));
}

bool
Frames::show(const Moment& moment, const std::string& camera) {
    State& s = *state_;
    const entity_t through = entity_named(camera);
    if (s.start == nullptr || handle_is_none(through) || engine().camera_lens(through) == nullptr) {
        return false;
    }
    const uint32_t now_ms = time_ms(s.index - 1);
    const bool plays_on = s.showed == moment.edited && s.showed_through == camera && moment.t_ms > now_ms
                          && moment.t_ms - now_ms <= PLAY_ON_MS;
    s.showed.reset();
    if (!plays_on && ((!is_active(camera) && !engine().camera_activate(through)) || !jump_near(moment))) {
        return false;
    }
    s.edit().held = moment.directors;
    s.stopped = moment.stopped;
    const int steps = plays_on ? 1 : SETTLE_STEPS;
    for (int left = steps; left > 0; left--) {
        const uint32_t to_go = moment.t_ms - time_ms(s.index - 1);
        if (!advance(to_go / static_cast<uint32_t>(left))) {
            return false;
        }
    }
    s.showed = moment.edited;
    s.showed_through = camera;
    return true;
}

uint32_t
Frames::time_ms(int index) const {
    const State& s = *state_;
    if (index < std::ssize(s.times)) {
        return index < 0 ? 0 : s.times[static_cast<size_t>(index)];
    }
    const auto past = static_cast<uint32_t>(index + 1 - std::ssize(s.times));
    return (s.times.empty() ? 0 : s.times.back()) + (past * s.dt_ms);
}

bool
Frames::is_active(const std::string& object) const {
    const entity_t entity = entity_named(object);
    return !handle_is_none(entity) && handle_equal(entity, engine().camera_active());
}

std::string
Frames::active_camera() const {
    const entity_t camera = engine().camera_active();
    const char* name = handle_is_none(camera) ? nullptr : engine().entity_name(camera);
    return name != nullptr ? name : "";
}

std::vector<std::string>
Frames::cameras() const {
    std::vector<std::string> names;
    const entity_t root = scene_root();
    for (entity_t e = engine().entity_next(root, {}); !handle_is_none(e); e = engine().entity_next(root, e)) {
        if (engine().camera_lens(e)) {
            if (const char* name = engine().entity_name(e)) {
                names.emplace_back(name);
            }
        }
    }
    return names;
}

bool
Frames::choose_camera(const std::string& name) {
    const entity_t camera = entity_named(name);
    return !handle_is_none(camera) && engine().camera_activate(camera) && view_from(std::nullopt);
}

std::optional<transformf_t>
Frames::local_pose(const std::string& object) const {
    const entity_t entity = entity_named(object);
    if (handle_is_none(entity)) {
        return std::nullopt;
    }
    return engine().transform_local(entity);
}

std::optional<mat4f_t>
Frames::parent_world(const std::string& object) const {
    const entity_t entity = entity_named(object);
    if (handle_is_none(entity)) {
        return std::nullopt;
    }
    return engine().transform_world_matrix(engine().entity_parent(entity));
}

std::optional<mat4f_t>
Frames::world(const std::string& object) const {
    const entity_t entity = entity_named(object);
    if (handle_is_none(entity)) {
        return std::nullopt;
    }
    return engine().transform_world_matrix(entity);
}

static ViewCamera
picture_camera(const render_view_t& view, int width, int height) {
    // The raster can scale each axis independently from the displayed picture.
    const float scale_x = static_cast<float>(width) / static_cast<float>(view.viewport.width);
    const float scale_y = static_cast<float>(height) / static_cast<float>(view.viewport.height);
    return {.eye = view.position,
            .right = vec3f_normalize(view.screen_x),
            .up = vec3f_scale(vec3f_normalize(view.screen_y), -1.0F),
            .forward = vec3f_normalize(view.forward),
            .fx = view.lens.fx * scale_x,
            .fy = view.lens.fy * scale_y,
            .cx = view.lens.cx * scale_x,
            .cy = view.lens.cy * scale_y,
            .near_z = view.lens.near_z,
            .width = width,
            .height = height};
}

// `camera`'s lens over a `shown`-sized picture, seen from `pose`.
static std::optional<ViewCamera>
camera_from(entity_t camera, const transformf_t& pose, const Frame& shown) {
    const lens_t* lens = engine().camera_lens(camera);
    if (lens == nullptr || shown.width <= 0) {
        return std::nullopt;
    }
    // The shown frame is the picture turned back upright from the panel, so its axes are the camera's own: quarter 0.
    render_view_t view =
        engine().render_view_make(&pose, lens->half_fov_short_tan, lens->near_z,
                                  viewport_t{.width = shown.width, .height = shown.height, .quarter = 0});
    engine().render_view_set_shift(&view, lens->shift);
    return picture_camera(view, shown.width, shown.height);
}

std::optional<ViewCamera>
Frames::view_camera() const {
    const entity_t camera = engine().camera_active();
    if (handle_is_none(camera)) {
        return std::nullopt;
    }
    return camera_from(camera, state_->view_pose.value_or(engine().transform_world(camera)), frame());
}

std::optional<ViewCamera>
Frames::camera(const std::string& object) const {
    const entity_t entity = entity_named(object);
    if (handle_is_none(entity)) {
        return std::nullopt;
    }
    return camera_from(entity, engine().transform_world(entity), frame());
}

Frames::Raster
Frames::raster() const {
    const int quarter = engine().render_host_frame()->quarter;
    const auto drawing = engine().render_context_info(context());
    const int width = drawing.width;
    const int height = drawing.height;
    return {.quarter = quarter, .width = quarter % 2 ? height : width, .height = quarter % 2 ? width : height};
}

int64_t
Frames::drawn() const {
    return state_->drawn;
}

double
Frames::draw_ms() const {
    return state_->draws_ms.mean();
}

void
Frames::release_hold() {
    State& s = *state_;
    if (s.held == nullptr && !s.observing) {
        return;
    }
    engine().render_context_set_observer(context(), nullptr);
    if (s.held != nullptr) {
        s.free(s.held);
    }
    // A stream's kept picture is the observer's: the next draw replays, so no warp carries it on.
    if (s.observing) {
        (void)engine().stream_seek(0);
    }
    s.held = nullptr;
    s.observing = false;
}

int
Frames::first_seekable() const {
    return state_->stream ? 0 : FIRST_SEEKABLE;
}

int
Frames::index() const {
    return state_->index;
}

bool
Frames::generated() const {
    return state_->stream && state_->index > 0
           && (engine().stream_frame_info(state_->index - 1).flags & FRAME_RECORD_GENERATED) != 0;
}

Frame
Frames::frame() const {
    (void)*state_; // on its own thread
    const render_host_image_t image = engine().render_host_image();
    return {.bgr = std::span(image.bgr, image.stride * static_cast<size_t>(image.height)),
            .width = image.width,
            .height = image.height,
            .stride = image.stride};
}

PictureDepth
Frames::depth() const {
    const auto* drawing = context();
    const auto* kept = engine().render_context_info(drawing).kept;
    transformf_t observer;
    // The cull observer can draw from a different camera than the editor uses.
    if (kept == nullptr || engine().render_context_observer_pose(drawing, &observer)) {
        return {};
    }
    const auto depth = engine().render_context_depth(drawing);
    const image_t& image = depth.image;
    if (image.pixels == nullptr || image.width == 0 || image.height == 0) {
        return {};
    }
    // The kept camera is already turned into the raster's axes.
    return {.camera = picture_camera(*kept, image.width, image.height),
            .values =
                std::span(static_cast<const uint16_t*>(image.pixels), image_span_bytes(&image) / sizeof(uint16_t)),
            .stride = image.pitch / sizeof(uint16_t),
            .near_value = depth.depth_near * R3D_DEPTH_NEAREST};
}

std::vector<DebugView>
debug_views() {
    std::vector<DebugView> views;
    // The renderer loaded says how many there are: it may be another autana than the one built against.
    for (int id = RENDER_DEBUG_VIEW_SHADED; const char* name = any_engine().render_context_debug_view_name(id); id++) {
        views.push_back({.id = id, .name = name});
    }
    return views;
}

std::optional<uint32_t>
Frames::path_ms() const {
    if (provider->path_ms == nullptr) {
        return std::nullopt;
    }
    return provider->path_ms();
}

bool
Frames::live() const {
    return state_->live;
}

bool
Frames::feed(std::span<const uint8_t> bytes) {
    return state_->live && engine().stream_feed(bytes.data(), bytes.size());
}

std::optional<Frames::StreamState>
Frames::stream_state() const {
    if (!state_->stream) {
        return std::nullopt;
    }
    const stream_status_t status = engine().stream_status();
    return StreamState{
        .frames = status.frames, .dropped = status.dropped, .refused = status.refused, .why = status.why};
}

Frames::Check
Frames::check(int index) const {
    if (!state_->stream) {
        return Check::None;
    }
    switch (engine().stream_frame_info(index).check) {
        case STREAM_CHECK_SAME: return Check::Same;
        case STREAM_CHECK_DIFFERS: return Check::Differs;
        case STREAM_CHECK_OTHER_SIZE: return Check::OtherSize;
        case STREAM_CHECK_NONE: break;
    }
    return Check::None;
}

int
frames_on_path(uint32_t path_ms, uint32_t dt_ms) {
    return static_cast<int>(std::min<int64_t>(int64_t{path_ms / dt_ms} + 1, INT_MAX));
}

std::unique_ptr<Frames>
open_whole_path(const Options& options, std::string* why) {
    const std::optional<Frames::BuiltPack> built = Frames::build({}, options.scene, tool_checkout(), why);
    return built ? open_whole_path(options, *built, why) : nullptr;
}

std::unique_ptr<Frames>
open_whole_path(const Options& options, const Frames::BuiltPack& built, std::string* why) {
    std::unique_ptr<Frames> frames = Frames::open(options, built, why);
    if (frames == nullptr || options.frames || frames->dt_ms() == 0) {
        return frames;
    }
    uint32_t path_ms = frames->path_ms().value_or(0);
    const entity_t root = scene_root();
    for (entity_t e = engine().entity_next(root, {}); !handle_is_none(e); e = engine().entity_next(root, e)) {
        path_ms = std::max(path_ms, engine().director_duration_ms(e));
    }
    // The run's length is fixed at open, and the path's is known only once open.
    const int whole = frames_on_path(path_ms, frames->dt_ms());
    if (whole <= frames->count()) {
        return frames;
    }
    // The same pack, built once.
    frames.reset();
    Options run = options;
    run.frames = whole;
    return Frames::open(run, built, why);
}

int64_t
Frames::video_frames_fit() const {
    return engine().render_host_video_frames_fit();
}

bool
Frames::close() {
    if (!state_->open) {
        return true;
    }
    // The image close writes is the last drawn: the straight run's, not the observer's.
    const bool redrawn = redraw_unheld();
    state_->forget_after(-1);
    if (state_->start != nullptr) {
        state_->free(std::exchange(state_->start, nullptr));
    }
    state_->open = false;
    const bool closed = engine().render_host_close();
    provider = nullptr;
    end_run();
    return closed && redrawn;
}

bool
render(const Options& options, std::string* why) {
    const std::unique_ptr<Frames> frames = Frames::open(options, why);
    if (frames == nullptr) {
        return false;
    }
    const int count = frames->count();
    for (int i = 0; i < count; i++) {
        frames->step(frames->dt_ms());
    }
    if (!frames->close()) {
        *why = "the run failed; autana said why above";
        return false;
    }
    return true;
}

} // namespace loupe
