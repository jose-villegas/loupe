#include "window/run_window.hpp"

#include <filesystem>
#include <format>
#include <memory>
#include <optional>
#include <string>
#include <system_error>
#include <thread>
#include <utility>
#include <vector>

#include "engine/frames.hpp"
#include "imgui.h"
#include "imgui_internal.h"
// After imgui.h, whose types its header uses without including it.
#include "ImGuizmo.h"
#include "library.hpp"
#include "log/log.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "project/project.hpp"
#include "scratch.hpp"
#include "tools.hpp"
#include "update/update.hpp"
#include "version.hpp"
#include "window/asset_inspector.hpp"
#include "window/console.hpp"
#include "window/editor.hpp"
#include "window/files.hpp"
#include "window/frame_texture.hpp"
#include "window/gpu.hpp"
#include "window/icons.hpp"
#include "window/observer.hpp"
#include "window/panels.hpp"
#include "window/project_panel.hpp"

namespace loupe {

namespace {

constexpr const char TITLE[] = "loupe";
// The scratch frame autana's close writes (Window::scratch_), and the suffix
// of the engine's stdout beside it, which the log reads as ENGINE's lines.
constexpr const char FRAME_BMP[] = "frame.bmp";
constexpr const char ENGINE_OUT_SUFFIX[] = ".console";
constexpr const char ENGINE[] = "autana";
// Where the Inspector reads imports, under the scratch folder: import_edit.py's log and JSON.
constexpr const char IMPORT_READS[] = "imports";
// Where an unscripted window keeps its log, in the settings folder.
constexpr const char LOG_FILE[] = "loupe.log";
// The Console's size when it first opens over the start panel, undocked.
constexpr ImVec2 CONSOLE_SIZE(720, 280);
// Each side panel's share of the window: outliner, inspector, frame debugger;
// the Project panel's of the outliner's column, under it.
constexpr float OUTLINER_SHARE = 0.22F;
constexpr float PROJECT_SHARE = 0.5F;
constexpr float INSPECTOR_SHARE = 0.26F;
constexpr float DEBUGGER_SHARE = 0.16F;
// The Console's share of the viewport's height, when it opens under it.
constexpr float CONSOLE_SHARE = 0.35F;

// `options`' run on `scene`, open on the first frame a seek reaches so every
// control works from the start; null, with `why` set, when it cannot be shown.
std::unique_ptr<Frames>
open_run(const Options& options, const std::filesystem::path& scene, std::string* why) {
    Options run = options;
    run.scene = scene;
    std::unique_ptr<Frames> frames = open_whole_path(run, why);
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
        ok &= frames->step(frames->dt_ms());
    }
    if (!ok) {
        *why = "the scene's first frames failed";
        return nullptr;
    }
    return frames;
}

// The open scene's run and what the window keeps for it.
struct Shown {
    std::unique_ptr<Frames> frames;
    window::FrameTexture texture;
    window::Timeline timeline;
    window::Observer observer;
    std::vector<DebugView> views;
    // The editor over the scene file; none for a pack, or where the pack tool misses a program, `editor_why` saying why.
    std::optional<window::Editor> editor;
    std::string editor_why;

    Shown(window::Gpu& gpu, std::unique_ptr<Frames> opened)
        : frames(std::move(opened)), texture(gpu, frames->frame()),
          views(frames->has_views() ? debug_views() : std::vector<DebugView>{}) {}
};

// What the panels asked of the shown frame this tick: another view, or the
// observer turned on, off or moved.
struct Asked {
    std::optional<int> view;
    bool observe = false;
};

// Applies one of what the panels asked for this tick, a picked view first, then
// the observer, which pauses the timeline while on; true when the frame on screen
// changed. A failure clears `ok`, and a failed step stops play.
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
        *ok &= frames.observe(observer.on ? std::optional(observer.fly.pose) : std::nullopt);
        return true;
    }
    if (timeline.seek_to) {
        *ok &= frames.seek(*timeline.seek_to);
        timeline.seek_to.reset();
        return true;
    }
    if (!timeline.playing) {
        return false;
    }
    if (frames.index() >= frames.count()) {
        timeline.playing = false; // the run's last frame
        return false;
    }
    if (!frames.step(frames.dt_ms())) {
        *ok = false;
        timeline.playing = false;
    }
    return true;
}

// Docks the panels into `dock`, `size` large: the outliner left with the
// Project panel under it, the inspector right, the frame debugger below, the
// viewport in the middle, whose node it gives back.
ImGuiID
lay_out(ImGuiID dock, ImVec2 size) {
    ImGui::DockBuilderRemoveNode(dock);
    ImGui::DockBuilderAddNode(dock, ImGuiDockNodeFlags_DockSpace);
    ImGui::DockBuilderSetNodeSize(dock, size);
    ImGuiID middle = dock;
    ImGuiID left = ImGui::DockBuilderSplitNode(middle, ImGuiDir_Left, OUTLINER_SHARE, nullptr, &middle);
    const ImGuiID files = ImGui::DockBuilderSplitNode(left, ImGuiDir_Down, PROJECT_SHARE, nullptr, &left);
    const ImGuiID right = ImGui::DockBuilderSplitNode(middle, ImGuiDir_Right, INSPECTOR_SHARE, nullptr, &middle);
    const ImGuiID below = ImGui::DockBuilderSplitNode(middle, ImGuiDir_Down, DEBUGGER_SHARE, nullptr, &middle);
    ImGui::DockBuilderDockWindow(window::title::OUTLINER.data(), left);
    ImGui::DockBuilderDockWindow(window::title::PROJECT.data(), files);
    ImGui::DockBuilderDockWindow(window::title::INSPECTOR.data(), right);
    ImGui::DockBuilderDockWindow(window::title::DEBUGGER.data(), below);
    ImGui::DockBuilderDockWindow(window::title::VIEWPORT.data(), middle);
    ImGui::DockBuilderFinish(dock);
    return middle;
}

// Docks the Console below the viewport in `viewport_node`, CONSOLE_SHARE of
// it; nothing when that node is gone or split, the panels rearranged since,
// and the Console floats.
void
place_console(ImGuiID viewport_node) {
    const ImGuiDockNode* node = ImGui::DockBuilderGetNode(viewport_node);
    if (node == nullptr || !node->IsLeafNode()) {
        return;
    }

    ImGuiID viewport = viewport_node;
    const ImGuiID console = ImGui::DockBuilderSplitNode(viewport, ImGuiDir_Down, CONSOLE_SHARE, nullptr, &viewport);
    ImGui::DockBuilderDockWindow(window::title::CONSOLE.data(), console);
    ImGui::DockBuilderFinish(viewport_node);
}

// The frame debugger: Scenes, the view picker, the observer and the timeline.
// True when Scenes was pressed; a picked view goes into `asked`.
bool
draw_debugger(Shown& shown, Asked& asked) {
    const bool back = ImGui::Button("Scenes");
    ImGui::SameLine();
    int view = shown.frames->view();
    if (!shown.views.empty() && window::draw_view_picker(shown.views, &view)) {
        asked.view = view;
    }
    ImGui::SameLine();
    window::draw_observer_toggle(*shown.frames, shown.observer);
    ImGui::BeginDisabled(shown.observer.on);
    window::draw_timeline(*shown.frames, shown.timeline);
    ImGui::EndDisabled();
    return back;
}

// The viewport: the handle picker, the frame, and over it the observer's
// steering or the editor's handles. True when the observer moved.
bool
draw_viewport(Shown& shown) {
    const bool editing = shown.editor && !shown.observer.on;
    if (editing) {
        window::draw_handle_bar(*shown.editor);
        ImGui::SameLine();
        (void)window::draw_free_view_toggle(*shown.editor, *shown.frames);
        window::draw_path_scrub(*shown.editor, *shown.frames, &shown.timeline.seek_to);
    }
    const window::FrameRect rect = window::draw_frame(shown.texture);
    const float dt = ImGui::GetIO().DeltaTime;
    const bool moved = shown.observer.on && window::drive_observer(shown.observer, dt);
    if (editing) {
        (void)window::drive_free_view(*shown.editor, dt);
        window::draw_handles(*shown.editor, *shown.frames, rect);
    }
    return moved;
}

// The open scene's tick after its panels: what they and the Edit menu asked of
// it, the observer's and the editor's moves applied, and the frame uploaded
// when it changed.
void
apply_shown(Shown& shown, Asked asked, bool moved, bool was_on, const window::EditMenu& menu, bool* ok) {
    asked.observe = moved || shown.observer.on != was_on;
    // Uploaded after the frame is drawn, for the observer's input over it; still this tick's picture.
    bool changed = apply(*shown.frames, shown.timeline, shown.observer, asked, ok);
    if (shown.editor) {
        // WASD flies the observer or the free view; W, E and R pick the handle otherwise.
        window::EditAsk ask = window::edit_keys(*shown.editor, !shown.observer.on && !shown.editor->path.free.on);
        ask.undo |= menu.undo;
        ask.redo |= menu.redo;
        ask.save |= menu.save;
        window::apply(*shown.editor, ask);
        if (!shown.observer.on) {
            const int64_t drawn = shown.frames->drawn();
            *ok &= window::sync(*shown.editor, [&shown](const std::string& object, const transformf_t& local) {
                return shown.frames->place(object, local);
            });
            *ok &= window::sync_paths(
                *shown.editor,
                [&shown](const std::string& camera, Frames::PoseAt pose) {
                    return shown.frames->fly(camera, std::move(pose));
                },
                [&shown](const std::string& camera) { return shown.frames->land(camera); });
            changed |= shown.frames->drawn() != drawn;
        }
    }
    if (changed) {
        shown.texture.upload(shown.frames->frame());
    }
}

// The Project panel over `view`: an asset picked takes the selection from
// `editor`'s object; the asset a double-click asked to open, if any.
std::optional<std::filesystem::path>
draw_project_panel(window::ProjectView& view, window::Editor* editor) {
    window::ProjectAsk ask;
    if (ImGui::Begin(window::title::PROJECT.data())) {
        ask = window::draw_project(view);
        if (ask.selected && editor != nullptr) {
            editor->selected.clear();
        }
    }
    ImGui::End();
    return ask.open;
}

// The one Inspector, its mode the selection's: the asset selected in `view`
// (its import read into `folder`), or `editor`'s object. The scene a Used by
// link asked to open, if any.
std::optional<std::filesystem::path>
draw_inspector_panel(window::ProjectView& view, window::Editor* editor, const std::filesystem::path& folder) {
    std::optional<std::filesystem::path> open;
    if (ImGui::Begin(window::title::INSPECTOR.data())) {
        if (!view.selected.empty()) {
            open = window::draw_asset_inspector(view, folder);
        } else if (editor != nullptr) {
            window::draw_inspector(*editor);
        }
    }
    ImGui::End();
    return open;
}

// The window's state between ticks: the open project and its scene, or the start panel's.
class Window {
  public:
    // A `scripted` window (--ticks, a recipe) neither updates nor remembers what it opened.
    Window(window::Gpu& gpu, const Options& options, bool scripted);
    // Opens `options`' file: a loupe.project.toml as the project, or a scene in
    // place of the open one, in the open project when it lies under its roots
    // and in an untitled project around its folder otherwise. False, said on the
    // start panel or in the viewport, when it did not open.
    bool open(const Options& options);
    // One tick's panels, then the file they asked for; with `picture`, also
    // what the tick drew, which stays empty when it could not be read back.
    void tick(std::optional<window::Picture>* picture = nullptr);
    // Closes the open project; false when a run failed along the way.
    bool finish();

    // Whether Restart to update was pressed: the window closes now, and
    // finish() puts the staged build in and starts it.
    bool
    quit() const {
        return restart_;
    }

    // About shows `copy`'s update, as a scripted window's story: read from
    // its folder, never checked or applied.
    void show_update(update::Copy copy);

  private:
    // The project's docked panels and its scene's tick; true when Scenes was pressed.
    bool draw_docked(const window::EditMenu& menu);
    // The Outliner, the Project panel and the Inspector, one selection across
    // them; `object_before` is the object selected before this tick's panels.
    void draw_selection_panels(const std::string& object_before);
    // What the menus, the start panel, the panels and the dialogs asked, after the tick.
    void follow(const window::FileMenu& file, const window::Start& start);
    // Opens the project `file`; false, said on the start panel, when it does not read.
    bool open_project(const std::filesystem::path& file);
    // Makes `opened` the open one, its roots scanned and watched, and its checkout the tools'.
    void use_project(project::Project opened);
    // Opens `options`' scene in the open project, in place of the open scene.
    bool open_scene(const Options& options);
    // Writes the open project where Save Project As... picked, as loupe.project.toml.
    void save_project_as(const std::filesystem::path& picked);
    // Closes the open scene, if any.
    void close();
    // Closes the open project and its scene, back to the start panel.
    void close_project();
    // The Console, when open: under the viewport when it opens over a project, over the start panel otherwise.
    void draw_console();
    // What About asked of the update this tick: another channel followed
    // (`follow_changed`); Check now; Restart to update, done by finish().
    void act_on_update(update::Updater& updater, bool follow_changed);

    window::Gpu& gpu_;
    // A window run's stand-in for -o: autana's close writes the last frame, to
    // stdout without -o, and with it the engine's stdout beside the image
    // (out.bmp.console). Both go here: the image unwanted, until autana can
    // close a run without writing one, the engine's stdout read into the log.
    Scratch scratch_;
    std::optional<size_t> checkpoint_mb_;
    Folders folders_;
    update::Copy copy_;
    // Only a window someone uses updates and remembers what it opened.
    bool scripted_ = false;
    window::About about_;
    std::optional<update::Updater> updater_;
    bool restart_ = false;
    Library library_;
    std::string refusal_;
    std::optional<window::ProjectView> project_;
    std::optional<Shown> shown_;
    // The asset the Project panel asked to open, opened after the tick.
    std::optional<std::filesystem::path> open_asset_;
    // The viewport's dock node, which the Console splits when it opens; none before lay_out().
    ImGuiID viewport_node_ = 0;
    bool console_placed_ = false;
    // The open scene's engine output, read into the log each tick.
    std::optional<log::Tail> engine_out_;
    window::Console console_;
    bool ok_ = true;
};

Window::Window(window::Gpu& gpu, const Options& options, bool scripted)
    : gpu_(gpu), checkpoint_mb_(options.checkpoint_mb), folders_(window::folders()),
      copy_{.id = build_id(folders_.exe_dir), .exe = exe_path(), .config = folders_.config}, scripted_(scripted),
      library_(library(folders_)) {
    if (!scripted_ && !copy_.config.empty() && !log::sink().open_file(copy_.config / LOG_FILE)) {
        log::warn(std::format("cannot write the log in {}", utf8(copy_.config / LOG_FILE)));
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
Window::act_on_update(update::Updater& updater, bool follow_changed) {
    if (follow_changed && !updater.set_follow(about_.follow)) {
        log::error(std::format("cannot save the update setting in {}", utf8(copy_.config)));
    }
    if (about_.check_now) {
        updater.check();
    }
    restart_ |= about_.restart;
}

void
Window::tick(std::optional<window::Picture>* picture) {
    const ImGuiViewport* viewport = ImGui::GetMainViewport();
    ImGui::SetNextWindowPos(viewport->WorkPos);
    ImGui::SetNextWindowSize(viewport->WorkSize);
    ImGui::Begin(TITLE, nullptr,
                 ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoMove | ImGuiWindowFlags_MenuBar
                     | ImGuiWindowFlags_NoDocking | ImGuiWindowFlags_NoBringToFrontOnFocus);
    ImGuizmo::BeginFrame();
    window::EditMenu menu;
    if (shown_ && shown_->editor) {
        const window::Editor& editor = *shown_->editor;
        menu = {.shown = true,
                .can_undo = editor.edits.can_undo(),
                .can_redo = editor.edits.can_redo(),
                .can_save = !window::dragging(editor)};
    }
    if (updater_) {
        about_.status = updater_->status();
        about_.follow = updater_->follow();
    }
    window::FileMenu file{.project = project_.has_value()};
    const bool follow_changed = window::draw_menu(about_, file, menu, &console_.open);
    // A story's About is only shown (show_update()).
    if (updater_ && !scripted_) {
        act_on_update(*updater_, follow_changed);
    }
    window::Start start;
    bool back = false;
    if (project_) {
        (void)window::refresh(*project_);
        back = draw_docked(menu);
    } else {
        window::draw_start(library_, refusal_, start);
    }
    ImGui::End();
    draw_console();
    if (picture != nullptr) {
        std::string why;
        *picture = gpu_.end_frame_read_back(&why);
        if (!*picture) {
            log::error(std::format("cannot read the window back: {}", why));
        }
    } else {
        gpu_.end_frame();
    }
    if (back) {
        close_project();
    }
    follow(file, start);
}

void
Window::follow(const window::FileMenu& file, const window::Start& start) {
    if (file.close_project) {
        close_project();
    }
    if (start.browse || file.open) {
        window::browse(gpu_.sdl_window(), window::Dialog::Scene);
    }
    if (start.browse_project || file.open_project) {
        window::browse(gpu_.sdl_window(), window::Dialog::Project);
    }
    if (file.save_project_as && project_) {
        window::browse(gpu_.sdl_window(), window::Dialog::SaveProject,
                       project_->project.roots.front() / project::PROJECT_FILE);
    }
    // A file picked on the start panel, the Project panel or a dialog opens with the provider's defaults.
    std::optional<std::filesystem::path> picked =
        start.picked ? start.picked : std::exchange(open_asset_, std::nullopt);
    if (const std::optional<window::Browsed> browsed = window::browsed()) {
        if (browsed->dialog == window::Dialog::SaveProject) {
            save_project_as(browsed->file);
        } else {
            picked = browsed->file;
        }
    }
    if (picked) {
        Options options;
        options.scene = *picked;
        options.checkpoint_mb = checkpoint_mb_;
        (void)open(options);
    }
}

bool
Window::draw_docked(const window::EditMenu& menu) {
    const ImGuiID dock = ImGui::GetID("panels");
    if (viewport_node_ == 0) {
        viewport_node_ = lay_out(dock, ImGui::GetContentRegionAvail());
    }
    ImGui::DockSpace(dock);
    Asked asked;
    const bool was_on = shown_ && shown_->observer.on;
    // Taken before the viewport, whose click may pick an object.
    const std::string object_before = shown_ && shown_->editor ? shown_->editor->selected : "";
    bool back = false;
    if (ImGui::Begin(window::title::DEBUGGER.data())) {
        back = shown_ ? draw_debugger(*shown_, asked) : ImGui::Button("Scenes");
    }
    ImGui::End();
    bool moved = false;
    if (ImGui::Begin(window::title::VIEWPORT.data())) {
        if (shown_) {
            moved = draw_viewport(*shown_);
        } else {
            window::hint(refusal_.empty() ? "Double-click a scene or a pack in the Project panel" : refusal_.c_str());
        }
    }
    ImGui::End();
    draw_selection_panels(object_before);
    if (shown_) {
        apply_shown(*shown_, asked, moved, was_on, menu, &ok_);
    }
    return back;
}

void
Window::draw_selection_panels(const std::string& object_before) {
    window::Editor* editor = shown_ && shown_->editor ? &*shown_->editor : nullptr;
    if (ImGui::Begin(window::title::OUTLINER.data())) {
        if (editor != nullptr) {
            window::draw_outliner(*editor);
        } else if (shown_) {
            ImGui::TextWrapped("%s", shown_->editor_why.c_str());
        }
    }
    ImGui::End();
    window::ProjectView& view = *project_; // NOLINT(bugprone-unchecked-optional-access): drawn with a project only
    open_asset_ = draw_project_panel(view, editor);
    // One selection: an object picked this tick, in the Outliner or the viewport, takes it from the asset,
    // and Escape clears an asset's as it clears an object's.
    if ((editor != nullptr && !editor->selected.empty() && editor->selected != object_before)
        || (!ImGui::GetIO().WantTextInput && ImGui::IsKeyPressed(ImGuiKey_Escape))) {
        view.selected.clear();
    }
    if (std::optional<std::filesystem::path> scene =
            draw_inspector_panel(view, editor, scratch_.path() / IMPORT_READS)) {
        open_asset_ = std::move(scene);
    }
}

void
Window::draw_console() {
    if (engine_out_) {
        engine_out_->poll();
    }
    window::pull(console_);
    if (!console_.open) {
        console_placed_ = false;
        return;
    }
    // Each time it opens over a project, the Console docks under the viewport; moved after, it stays.
    if (project_ && viewport_node_ != 0 && !console_placed_) {
        place_console(viewport_node_);
        console_placed_ = true;
    }

    ImGui::SetNextWindowSize(CONSOLE_SIZE, ImGuiCond_FirstUseEver);
    if (ImGui::Begin(window::title::CONSOLE.data(), &console_.open)) {
        window::draw_console(console_);
    }
    ImGui::End();
}

bool
Window::finish() {
    close_project();
    std::string why;
    if (restart_ && updater_ && !updater_->restart(&why)) {
        log::error(why);
    }
    updater_.reset();
    return ok_;
}

void
Window::close() {
    if (shown_) {
        ok_ &= shown_->frames->close();
        if (engine_out_) {
            engine_out_->poll(true);
            engine_out_.reset();
        }
        log::info(std::format("closed {}", shown_->frames->scene_id()));
        shown_.reset();
        gpu_.set_title(TITLE);
    }
}

void
Window::close_project() {
    close();
    if (project_) {
        log::info(std::format("closed the project {}", project_->project.name));
        project_.reset();
        set_tool_checkout({});
        viewport_node_ = 0;
        console_placed_ = false;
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
    set_tool_checkout(project::checkout(opened));
    window::open_view(project_.emplace(), std::move(opened));
}

bool
Window::open_project(const std::filesystem::path& file) {
    std::string why;
    std::optional<project::Project> read = project::read_project(file, &why);
    if (!read) {
        refusal_ = why;
        log::error(refusal_);
        return false;
    }
    refusal_.clear();
    use_project(std::move(*read));
    return true;
}

void
Window::save_project_as(const std::filesystem::path& picked) {
    if (!project_) {
        return;
    }
    const std::filesystem::path file = picked.parent_path() / project::PROJECT_FILE;
    // The dialog asked about the name typed, not this one: another project's file is not replaced.
    std::error_code same_error;
    if (std::filesystem::exists(file) && !std::filesystem::equivalent(file, project_->project.file, same_error)) {
        log::error(std::format("{} already holds a project; save it in another folder", utf8(file.parent_path())));
        return;
    }
    std::string why;
    if (!project::write_project(project_->project, file, &why)) {
        log::error(why);
        return;
    }
    log::info(std::format("saved the project {} as {}", project_->project.name, utf8(file)));
    project_->project.file = std::filesystem::absolute(file).lexically_normal();
    if (!scripted_) {
        (void)remember_project(folders_, project_->project.file);
    }
}

bool
Window::open(const Options& options) {
    if (options.scene.filename() == project::PROJECT_FILE) {
        return open_project(options.scene);
    }
    if (!project_ || !project::contains(project_->project, options.scene)) {
        // A scripted window keeps its untitled project in memory: it writes nothing to the settings folder.
        use_project(project::untitled(scripted_ ? std::filesystem::path() : folders_.config, options.scene));
    }
    return open_scene(options);
}

bool
Window::open_scene(const Options& options) {
    close();
    Options run = options;
    run.out_bmp = utf8(scratch_.path() / FRAME_BMP);
    std::string why = "cannot make a scratch folder for its frames";
    std::unique_ptr<Frames> frames = scratch_.path().empty() ? nullptr : open_run(run, options.scene, &why);
    // A scene file whose pack tool misses a program: the sample of its name, when this copy holds one.
    if (const std::filesystem::path sample = sample_for(folders_, options.scene);
        frames == nullptr && !sample.empty() && !missing_tools(options.scene, false).empty()) {
        log::warn(std::format("{}\nopened the sample {} instead", why, utf8(sample)));
        frames = open_run(run, sample, &why);
    }
    if (frames == nullptr) {
        refusal_ = std::format("{}: {}", utf8(options.scene), why);
        log::error(refusal_);
        return false;
    }
    refusal_.clear();
    log::info(std::format("opened {} from {}", frames->scene_id(), utf8(options.scene.filename())));
    engine_out_.emplace(from_utf8(run.out_bmp + ENGINE_OUT_SUFFIX), ENGINE);

    if (!scripted_) {
        (void)remember(folders_, options.scene);
    }
    gpu_.set_title(std::format("{}: {}", TITLE, frames->scene_id()));
    shown_.emplace(gpu_, std::move(frames));
    shown_->editor = window::open_editor(options.scene, &shown_->editor_why);
    return true;
}

} // namespace

bool
run_window(const Options& options) {
    std::string why;
    const log::StderrCapture captured;
    const std::unique_ptr<window::Gpu> gpu = window::Gpu::open(TITLE, &why);
    if (gpu == nullptr) {
        log::error(why);
        return false;
    }
    Window window(*gpu, options, options.ticks.has_value());
    const bool opened = options.scene.empty() || window.open(options);
    for (int tick = 0; (!options.ticks || tick < *options.ticks) && !window.quit() && gpu->begin_frame(); tick++) {
        window.tick();
    }
    return window.finish() && opened;
}

bool
run_scripted(float content_scale, Script& script) {
    std::string why;
    const log::StderrCapture captured;
    const std::unique_ptr<window::Gpu> gpu = window::Gpu::open(TITLE, &why, content_scale);
    if (gpu == nullptr) {
        log::error(why);
        return false;
    }

    Window window(*gpu, Options{}, true);
    script.start();
    for (;;) {
        Script::Ask ask = script.before_tick();
        if (ask.done) {
            break;
        }
        Script::Outcome outcome;
        if (ask.open) {
            outcome.opened = window.open(*ask.open);
        }
        if (ask.update_copy) {
            window.show_update(std::move(*ask.update_copy));
        }
        if (!gpu->begin_frame()) {
            break;
        }
        window.tick(ask.picture ? &outcome.picture : nullptr);
        script.after_tick(ask, std::move(outcome));
    }
    script.stop();
    return window.finish();
}

} // namespace loupe
