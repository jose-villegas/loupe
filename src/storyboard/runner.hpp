// Runs a recipe's loupe.* steps on the real window: Dear ImGui's test engine
// gives each step's clicks, keys and typing to ImGui as a person's input, and
// Loupe's own panels act on them. A step that opens a scene or reads a picture
// asks the window between ticks (run_scripted).
#pragma once

#include <array>
#include <filesystem>
#include <map>
#include <optional>
#include <string>
#include <variant>

#include "options.hpp"
#include "storyboard/check.hpp"
#include "storyboard/recipe.hpp"
#include "storyboard/served_sources.hpp"
#include "ui/flow.hpp"
#include "window/run_window.hpp"

struct ImGuiTestEngine;
struct ImGuiTestContext;

namespace loupe::storyboard {

// The time one tick stands for, whatever the machine: a held key moves the
// same distance anywhere, and a recording's frames come at its rate.
constexpr float TICK_S = 1.0F / 30.0F;
// Ticks a step waits before its picture is read, and after its scene opens:
// the panels dock on the first, and a seek, a fly or an upload lands on the next.
constexpr int SETTLE_TICKS = 4;

class Runner final : public Script {
  public:
    // `recipe`'s steps, each ${NAME} in them one of `names`, its pictures and
    // autana's output written under `out_dir`; loupe.autana runs inside the
    // lock `lock_token` names when it is not empty.
    Runner(Recipe recipe, std::filesystem::path out_dir, std::map<std::string, std::string> names = {},
           std::string lock_token = "");
    Runner(const Runner&) = delete;
    Runner& operator=(const Runner&) = delete;
    Runner(Runner&&) = delete;
    Runner& operator=(Runner&&) = delete;
    ~Runner() override;

    void start() override;
    Ask before_tick() override;
    void after_tick(const Ask& asked, Outcome outcome) override;
    void stop() override;

    // Whether every step ran.
    bool ok() const;

  private:
    // A picture a step asks the window for.
    struct Shot {
        std::filesystem::path out;
        std::string crop;
    };

    // A line a step sends to the live board's console.
    struct Line {
        std::string text;
    };

    using Request = std::variant<Options, Shot, update::Copy, Line, DemoFetch>;

    // What a step's handler takes: the step's value; false, with `why` set, when it failed.
    using Handler = bool(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why);

    static void run_steps(ImGuiTestContext* ctx);
    static void draw_dialog_preview(ImGuiTestContext* ctx);
    // Runs `item`, then its checks; false, with `why` set, when it failed.
    bool step(ImGuiTestContext* ctx, const Item& item, std::string* why);
    // The step `key` on its `value`; false, with `why` set, when it failed or there is none.
    bool run_step(ImGuiTestContext* ctx, const std::string& key, const nlohmann::json& value, std::string* why);
    Handler open;
    Handler screenshot;
    // Each named item's rectangle must match the first time this step named it.
    Handler layout;
    Handler dialog_preview;
    // N ticks; or, by the wall clock, until checks hold or as long as they do.
    Handler wait;
    // Ticks on until what the window shows is a whole tick drawn after this
    // call. A step resumes inside a tick, after the window drew it and before
    // it is observed, so what a step queued shows in the tick after.
    void settle(ImGuiTestContext* ctx);
    // Ticks until `checks` hold (`until`) or as long as they do, for `seconds`.
    bool watch(ImGuiTestContext* ctx, const nlohmann::json& checks, bool until, int seconds, std::string* why);
    // Runs Loupe's autana, again until its output matches when asked to.
    Handler autana;
    Handler update_copy;
    // {from: DIR, share: S}: demos' sources come from DIR, not GitHub, up to a share of each.
    Handler demo_sources;
    // The file the next dialog is answered with.
    Handler pick;
    // A line to the live board's console, as its controls send theirs.
    Handler send;
    // Each {NAME: FIELD} given: ${NAME} in later steps is FIELD's value as observed now, and is printed.
    bool keep(const nlohmann::json& value, std::string* why);
    // The text anywhere in what the clipboard holds, or {toml: FILE, key: KEY}'s value exactly.
    Handler clipboard;
    // {key: KEY, ticks: N}: holds the key N ticks, the camera's move from here on read as its.
    Handler hold;
    // {panel: PANEL, button: left|right|middle, by: [DX, DY]}: drags from
    // PANEL's middle by DX, DY pixels, the camera's turn from here on read as its.
    Handler drag;
    // An open holds its step until its scene's pack has built, and it opened or was refused.
    void follow_open(const Outcome& outcome);
    // Asks the window for `request` and yields ticks until it is done; why it
    // failed, or empty when it was done.
    std::string request(ImGuiTestContext* ctx, Request request);
    // Take a picture without moving the mouse, while an input is still held.
    bool capture_held(ImGuiTestContext* ctx, const nlohmann::json& value, const std::string& panel, std::string* why);

    Recipe recipe_;
    std::filesystem::path out_dir_;
    ImGuiTestEngine* engine_ = nullptr;
    // Asked by a step, done by the window between ticks, and why it failed.
    std::optional<Request> pending_;
    std::string pending_why_;
    bool opening_ = false; // the window took pending_'s open, and its scene's pack is building
    std::map<std::string, std::string> names_;
    std::map<std::string, std::array<float, 4>> item_rects_;
    std::string lock_token_;
    // What the last tick left on screen.
    Observed observed_;
    // The last hold's or drag's: the camera as it began, and how long or far.
    StepMotion motion_;
    int autana_runs_ = 0;
    ServedSources served_;
    ui::DialogType preview_type_ = ui::DialogType::None;
    std::string preview_text_;
    bool preview_asked_ = false;
    bool ok_ = true;
};

// `picture` as a PNG at `out`, cropped to the ImGui window `crop` names where
// the last frame laid it out, or whole when `crop` is empty; false with `why`
// set when that window is not on the picture or the file cannot be written.
bool write_picture(const window::Picture& picture, const std::string& crop, const std::filesystem::path& out,
                   std::string* why);

} // namespace loupe::storyboard
