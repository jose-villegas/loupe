// gfx's frame from a provider, drawn by autana's host frame loop; step and
// exact seek. One Frames is open at a time: the loop is autana's one run.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <map>
#include <memory>
#include <optional>
#include <span>
#include <stop_token>
#include <string>
#include <thread>
#include <vector>

#include "engine/picture_depth.hpp"
#include "engine/pose.hpp"
#include "engine/renderer.hpp"
#include "options.hpp"
#include "pack.hpp"
#include "packages/render_build.hpp"

namespace loupe {

// The last drawn frame, as the BMP body autana writes: bottom-up BGR rows, `stride` bytes apart.
struct Frame {
    std::span<const uint8_t> bgr;
    int width = 0, height = 0;
    size_t stride = 0;
};

// One row of autana's debug-view table; id 0 is the shaded picture.
struct DebugView {
    int id = 0;
    std::string name;
};

// Every view a render context can draw, shaded first, in autana's table order.
std::vector<DebugView> debug_views();

// The parts of an object's local transform that a director's tracks write.
struct Driven {
    bool position = false, rotation = false, scale = false;
};

class Frames {
  public:
    // With checkpoints kept, the state before frames FIRST_SEEKABLE, FIRST_SEEKABLE + this... is saved,
    // until thinning doubles the interval.
    static constexpr int CHECKPOINT_EVERY = 30;
    // The first frame a seek reaches: the first checkpoint is saved before it, and
    // autana restores no state from before frame 1.
    static constexpr int FIRST_SEEKABLE = 1;
    // How many of the latest engine frames draw_ms() averages.
    static constexpr size_t DRAW_SPAN = 30;

    // A scene's pack as resolve_scene() gave it, and the seconds that took: its build, for a .scene.toml.
    struct BuiltPack {
        ScenePack pack;
        double seconds = 0.0;
        RendererPtr renderer = {};
    };

    // `scene`'s pack through resolve_scene on `checkout`, and the seconds
    // that took; a request on `stop` ends the build. It prepares the module
    // without changing dispatch, so it may run off the thread that
    // opens it. `files_refused` is build_pack()'s (tools.hpp).
    static std::optional<BuiltPack> build(const packages::RendererTrust& trust, const std::filesystem::path& scene,
                                          const std::filesystem::path& checkout, std::string* why,
                                          const std::stop_token& stop = {}, bool* files_refused = nullptr,
                                          packages::BuildProgress* progress = nullptr);
    // The scene provider on `options`' scene, built by build().
    static std::unique_ptr<Frames> open(const Options& options, std::string* why);
    // The same on `built`, a pack already built for `options`' scene.
    static std::unique_ptr<Frames> open(const Options& options, const BuiltPack& built, std::string* why);
    // The pack open() ran on; an empty one for a stream.
    const BuiltPack& built() const;
    // autana's stream provider on a frame record stream: `options.scene`'s
    // .framerec, or with no scene a live stream fed through feed(). Its packs
    // load by name from `packs`, and one whose crc differs refuses the stream.
    // `id` is what scene_id() says. Seeks need no checkpoints: the provider
    // decodes any frame from the keyframe before it.
    static std::unique_ptr<Frames> open_stream(const Options& options, const std::filesystem::path& packs,
                                               std::string id, std::string* why);
    ~Frames();
    Frames(const Frames&) = delete;
    Frames& operator=(const Frames&) = delete;
    Frames(Frames&&) = delete;
    Frames& operator=(Frames&&) = delete;

    // The scene's id: its pack's file name without .apak.
    const std::string& scene_id() const;
    // The run's frame count and dt as it opened: the options', else the provider's defaults.
    // A stream's count is its whole frames so far, and its dt the next frame's.
    int count() const;
    // Lengthens a scene's run, when it is shorter, to reach `t_ms`.
    void cover(uint32_t t_ms);
    uint32_t dt_ms() const;
    // Saves checkpoints from here on, so seek() can go back; a command-line run never does.
    // Past `budget_bytes` of them, every other one is dropped and the interval doubles.
    void keep_checkpoints(size_t budget_bytes);
    // The interval between kept checkpoints: CHECKPOINT_EVERY, doubled per thinning.
    int checkpoint_every() const;
    // The memory the kept checkpoints hold.
    size_t checkpoint_bytes() const;
    // True when the provider draws through a render context, so set_view() can switch views.
    bool has_views() const;
    // The view frames draw under now: a DebugView id.
    int view() const;
    // Draws under `view` from here on, and draws the shown frame again under it when a
    // checkpoint before it allows. Kept across seeks: a checkpoint holds the view it was
    // saved with, so every restore sets it again. Observing, the redraw stops it. False
    // without a render context.
    bool set_view(int view);
    // Set first at FIRST_SEEKABLE: frame zero moves mesh colours, and checkpoints keep the tints made from them.
    // Empty for scenes without textures and for streams.
    std::optional<bool> textures() const;
    bool set_textures(bool on, std::string* why);
    // Whether the view draws a second view (render_debug_view_t.second_view), which observe() moves.
    bool can_observe() const;
    // Draws the shown frame again with the view's second view seen from `pose`,
    // or from the view's own spectator with none, which also stops observing.
    // The first call holds a checkpoint just before the shown frame, so each call
    // after it restores that and steps one frame. False when the view cannot
    // observe or the redraw failed.
    bool observe(std::optional<transformf_t> pose);
    // Where the shown frame's second view was seen from, or the camera's pose
    // when the view drew none: where an observer starts. None without a view
    // that can observe, or before a frame is drawn.
    std::optional<transformf_t> observer_pose() const;
    // The world box around what the shown frame's scene draws (scene_bounds);
    // empty with no camera drawing. An observer's start speed is read from it.
    box3f_t scene_box() const;
    // Places the scene object named `object` at `local` (relative to its
    // parent, in autana's frame: editor/placement.hpp) from here on: kept across
    // steps and seeks, as every frame is drawn with it, and the shown frame is
    // drawn again with it now. What `driven` names stays as its director has it.
    // False when the scene holds no such object or the redraw failed.
    bool place(const std::string& object, const transformf_t& local, const Driven& driven = {});
    // Places the object for world queries and the next draw, without drawing a frame.
    bool stage_place(const std::string& object, const transformf_t& local, const Driven& driven);
    bool draw_placements();
    uint64_t placements() const;
    // Where a flown camera stands at a clip time.
    using PoseAt = std::function<transformf_t(uint32_t t_ms)>;
    // Draws every frame, sought or stepped, with `camera`'s clip paused and the camera at pose(time_ms()).
    // Played from the start, the frames are those of the same path in the scene; a jump is a camera cut.
    bool fly(const std::string& camera, PoseAt pose);
    // See the scene from a world pose, or return to its camera with none. A jump discards the previous view's history.
    bool view_from(std::optional<transformf_t> pose, bool jump = false);
    bool following() const;
    // Hands a flown `camera` back to its clip, so every frame is the clip's
    // again; a camera not flying is left as it is. False when the redraw failed.
    bool land(const std::string& camera);

    // A director's clock: where its timeline stands, its length, and whether it plays.
    struct DirectorClock {
        uint32_t t_ms = 0, duration_ms = 0;
        bool playing = false;
    };

    // The clock of the director on scene object `director`; none without one.
    std::optional<DirectorClock> director_clock(const std::string& director) const;
    // Holds `director` paused at `t_ms` from here on, kept across steps and
    // seeks as place() is, and draws the shown frame again with it there.
    // False when the scene holds no such director or the redraw failed.
    bool seek_director(const std::string& director, uint32_t t_ms);
    // Lets a held director play on from where it stands; false without one.
    bool play_director(const std::string& director);
    // Plays `trck`, a TRCK entry of the director's own tracks (autana's
    // scene_edit.py trck), on `director` from here on: kept across steps and
    // seeks, set again after every checkpoint restore, and the shown frame
    // drawn again with it. False, with `why` set and the director as it was,
    // when the director refuses it (director_set_tracks).
    bool set_tracks(const std::string& director, std::vector<uint8_t> trck, std::string* why);

    // What place() was told.
    struct Placed {
        transformf_t local{};
        Driven driven;
    };

    // Everything set on a scene that its frames are drawn with, by object name. Frames keeps no such setting
    // elsewhere, and show() names each field, so one added here cannot be left out of a second view.
    struct Edits {
        std::map<std::string, Placed> placed; // place()
        std::map<std::string, PoseAt> flown;  // fly()
        std::map<std::string, uint32_t> held; // seek_director(), the time each stands at
        std::map<std::string, std::shared_ptr<const std::vector<uint8_t>>> tracks; // set_tracks()
        bool textures = false;                                                     // set_textures()
    };

    // What the shown frame shows, whichever camera it is seen through: for a Frames on another thread.
    struct Moment {
        uint32_t t_ms = 0;
        uint64_t edited = 0; // counts the changes to `edits`
        Edits edits;
        std::map<std::string, uint32_t> directors; // the time each held or playing director stands at
        std::map<std::string, uint32_t> stopped;   // and each other one, whose objects stay where they are placed
    };

    // None for a stream, or before a frame is drawn.
    std::optional<Moment> moment() const;
    // For a Frames opened only to show() moments: draws its first frame and keeps the state after it.
    bool prepare_to_show(std::string* why);
    // Draws `moment` through `camera`. One frame when it follows the last one shown; else a few from the kept
    // state, however far it lies. False when the scene has no such camera or a draw failed.
    bool show(const Moment& moment, const std::string& camera);

    // The clip time frame `index` is drawn at: the dts up to it, the run's dt past those drawn.
    uint32_t time_ms(int index) const;
    // Whether `object` is the camera the frames are drawn through.
    bool is_active(const std::string& object) const;
    std::string active_camera() const;
    std::vector<std::string> cameras() const;
    // Draw the same frame through another camera. Keep the choice across seeks.
    bool choose_camera(const std::string& name);
    // Where the scene object `object` stands now, relative to its parent; none without such an object.
    std::optional<transformf_t> local_pose(const std::string& object) const;
    // The world matrix of `object`'s parent (the scene root for a top-level
    // object); none when the scene holds no such object.
    std::optional<mat4f_t> parent_world(const std::string& object) const;
    // The world matrix of `object` itself; none when the scene holds no such object.
    std::optional<mat4f_t> world(const std::string& object) const;
    // The active camera as the shown frame drew it, its axes the frame's own on
    // a turned panel too; none without a camera.
    std::optional<ViewCamera> view_camera() const;
    // The scene object `object`'s own camera where it stands now, with the shown
    // frame's size; none when it is no camera.
    std::optional<ViewCamera> camera(const std::string& object) const;

    struct Raster {
        int quarter, width, height;
    };

    // Panel rotation and upright render size before the host upscales it.
    Raster raster() const;
    // Engine frames drawn since open, replays included: what seeks and observes cost.
    int64_t drawn() const;
    // The wall ms autana took to draw each of the latest DRAW_SPAN engine
    // frames, averaged; 0 before one. Unlike fps, the present's pace does not cap it.
    double draw_ms() const;
    // Draws frame index(), `dt_ms` after the one before it; false when a checkpoint
    // could not be saved. Stops observing first: the next frame does not depend on it.
    bool step(uint32_t dt_ms);
    // Leaves frame() at frame `index`, exactly as stepping straight there drew it.
    // False back to a frame before the first checkpoint, or to frame 0, which autana
    // cannot restore. A seek re-draws frames, so do not mix it with -o or --video.
    // Observing, the shown frame is first drawn again without the observer.
    bool seek(int index);
    // One replay frame toward `index`. Done when index() == index + 1.
    bool seek_tick(int index);
    // The first frame seek() reaches: FIRST_SEEKABLE for a scene, 0 for a stream.
    int first_seekable() const;
    // How many frames are drawn; frame() is frame index() - 1.
    int index() const;
    Frame frame() const;
    // The drawn raster's depth and its camera, until the next draw, restore or close.
    // Empty when a generated frame has no raster.
    PictureDepth depth() const;
    // Whether the shown frame is a stream's generated one: warped from the last drawn frame, no meshes of its own.
    bool generated() const;
    // The camera path's length; none without a path.
    std::optional<uint32_t> path_ms() const;
    // The most frames of this run's size one --video holds.
    int64_t video_frames_fit() const;
    // Writes what -o and --video ask for; false when the run failed.
    bool close();
    // Hand a run in its own renderer copy from its opening worker to the window.
    // The receiving thread adopts it after closing its old run.
    void release_to_window();
    bool adopt_on_window(std::string* why);

    // A stream's state: whole frames, frames after a drop on the board, and
    // why the stream was refused when it was.
    struct StreamState {
        int frames = 0, dropped = 0;
        bool refused = false;
        std::string why;
    };
    // How a drawn frame compares with the CHECK the stream holds for it.
    enum class Check : uint8_t { None, Same, Differs, OtherSize };

    // True for a stream fed live: its count grows as bytes arrive.
    bool live() const;
    // A live stream's bytes as they arrive, in any pieces; false once it is refused.
    bool feed(std::span<const uint8_t> bytes);
    // A live stream's play for one tick: the next frame stepped, or the newest
    // sought once a backlog waits; false as step() and seek() are.
    bool play_live_tick();
    // The stream's state; none for a scene.
    std::optional<StreamState> stream_state() const;
    // Frame `index`'s CHECK verdict, as of its last draw; None for a scene.
    Check check(int index) const;

  private:
    struct State;
    // Restores the last checkpoint at or before frame `index`, keeping the picked view.
    bool restore_before(int index);
    // Steps until frame `index` is shown, each frame at the dt it drew with before.
    void step_to(int index);
    // Draws the shown frame again from the checkpoint before it, when there is one.
    bool redraw_shown();
    // step() without leaving the observer: draws frame index().
    bool advance(uint32_t dt_ms);
    // advance() for a stream: the provider draws the frame stream_next()
    // names, at its recorded dt.
    bool advance_stream();
    // Puts each flown camera at its pose for the frame about to be drawn, `dt_ms` after the last.
    void fly_cameras(uint32_t dt_ms);
    // Draws the shown frame again in one step from a checkpoint held just
    // before it; the first call takes the hold, replaying from the kept
    // checkpoint before. What observe() and place() redraw with, so a drag
    // costs a frame per move. True when nothing is drawn yet.
    bool redraw_held();
    // Frees the held checkpoint and clears any observer; nothing is drawn.
    void release_hold();
    // Draws the shown frame again from the held checkpoint without any observer,
    // one step, then frees the hold; true when nothing is held.
    bool redraw_unheld();
    // Brings the state kept by prepare_to_show() to `moment`, a few small steps short of its time.
    bool jump_near(const Moment& moment);
    explicit Frames(std::unique_ptr<State> state);

    // The state, for the thread that opened it: any other throws rather than draw into another run.
    class Own {
      public:
        explicit Own(std::unique_ptr<State> state);
        ~Own();
        Own(const Own&) = delete;
        Own& operator=(const Own&) = delete;
        Own(Own&&) = delete;
        Own& operator=(Own&&) = delete;
        State* operator->() const;

        void
        bind_here() {
            thread_ = std::this_thread::get_id();
        }

        State&
        operator*() const {
            return *operator->();
        }

      private:
        std::unique_ptr<State> state_;
        std::thread::id thread_;
    };

    Own state_;
    RendererPtr in_transit_;
};

// The frames from a camera path's start to its end, `dt_ms` (> 0) apart.
int frames_on_path(uint32_t path_ms, uint32_t dt_ms);

// `options`' run over the longest director or camera path when --frames is not given and the
// path outlasts the provider's own short run; `options` as given otherwise,
// and for a still run (--dt 0), which has no path to cover.
// Null, with `why` set, when it cannot open.
std::unique_ptr<Frames> open_whole_path(const Options& options, std::string* why);
// The same on `built`, the pack Frames::build() built for `options`' scene.
std::unique_ptr<Frames> open_whole_path(const Options& options, const Frames::BuiltPack& built, std::string* why);

// One run as -o and --video ask: opened, stepped through every frame, closed;
// false with `why` set when it failed.
bool render(const Options& options, std::string* why);

} // namespace loupe
