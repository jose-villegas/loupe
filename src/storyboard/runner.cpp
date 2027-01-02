// ImVec2's arithmetic, for the crop.
#define IMGUI_DEFINE_MATH_OPERATORS
#include "storyboard/runner.hpp"

#include <SDL3/SDL_clipboard.h>
#include <SDL3/SDL_error.h>
#include <SDL3/SDL_events.h>
#include <SDL3/SDL_iostream.h>
#include <SDL3/SDL_surface.h>

#include <algorithm>
#include <array>
#include <cctype>
#include <cfloat>
#include <chrono>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <format>
#include <future>
#include <memory>
#include <regex>
#include <string_view>
#include <system_error>
#include <utility>
#include <variant>

#include "board/boards.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "imgui_te_context.h"
#include "imgui_te_coroutine.h"
#include "imgui_te_engine.h"
#include "paths.hpp"
#include "process.hpp"
#include "project/import_read.hpp"
#include "storyboard/check.hpp"
#include "storyboard/scroll_walk.hpp"
#include "ui/theme.hpp"
#include "update/update.hpp"
#include "version.hpp"
#include "window/files.hpp"

namespace loupe::storyboard {

namespace {

constexpr const char OPEN[] = "loupe.open";
constexpr const char SCREENSHOT[] = "loupe.screenshot";
constexpr const char WAIT[] = "loupe.wait";
constexpr const char AUTANA[] = "loupe.autana";
// How long loupe.autana tries again for its `until` when the step gives no timeout_s.
constexpr int AUTANA_UNTIL_S = 60;
// How long loupe.autana waits between tries.
constexpr auto AUTANA_AGAIN = std::chrono::seconds(1);
// Ticks from a step's end to a whole tick drawn after it (Runner::settle()):
// the rest of the tick it resumed in, then the next.
constexpr int OBSERVE_LAG_TICKS = 2;
constexpr const char CLIPBOARD[] = "loupe.clipboard";
// About on the copy whose settings folder it names, as a main build would show it.
constexpr const char UPDATE_COPY[] = "loupe.update_copy";
constexpr const char DEMO_SOURCES[] = "loupe.demo_sources";
constexpr const char SEND[] = "loupe.send";
constexpr const char PICK[] = "loupe.pick";
constexpr const char KEEP[] = "loupe.keep";
constexpr const char HOLD[] = "loupe.hold";
constexpr const char DRAG[] = "loupe.drag";
// That copy's build: the same in every picture, whatever this build is.
const BuildId STORY_BUILD = {.version = "0.1.0",
                             .commit = "1a2b3c4d5",
                             .autana_commit = "262e7d0ab",
                             .built_for = Channel::Main,
                             .installed = false};
// Where a picture is taken with the mouse: off the window, so no item shows hovered.
constexpr ImVec2 OFF_WINDOW(-FLT_MAX, -FLT_MAX);

// The member `name` of a step's map value, as a string; empty when absent.
std::string
member(const nlohmann::json& value, const char* name) {
    return value.is_object() && value.contains(name) && value[name].is_string() ? value[name].get<std::string>() : "";
}

// `value` as a whole number from `least`; none for anything else.
std::optional<int>
count(const nlohmann::json& value, int least) {
    long long parsed = 0;
    if (!value.is_string() || !parse_count(value.get<std::string>(), least, INT32_MAX, &parsed)) {
        return std::nullopt;
    }
    return static_cast<int>(parsed);
}

bool
same_letters(std::string_view a, std::string_view b) {
    return std::ranges::equal(a, b, [](char x, char y) {
        return std::tolower(static_cast<unsigned char>(x)) == std::tolower(static_cast<unsigned char>(y));
    });
}

// A chord such as "ctrl+z", "Escape" or "ctrl+shift+z", in ImGui's key names
// and any case; none for a word that names no key or modifier.
std::optional<ImGuiKeyChord>
chord(const std::string& text) {
    ImGuiKeyChord mods = 0;
    std::string_view rest = text;
    for (size_t plus = rest.find('+'); plus != std::string_view::npos && plus + 1 < rest.size();
         plus = rest.find('+')) {
        const std::string_view mod = rest.substr(0, plus);
        if (same_letters(mod, "ctrl")) {
            mods |= ImGuiMod_Ctrl;
        } else if (same_letters(mod, "shift")) {
            mods |= ImGuiMod_Shift;
        } else if (same_letters(mod, "alt")) {
            mods |= ImGuiMod_Alt;
        } else if (same_letters(mod, "super")) {
            mods |= ImGuiMod_Super;
        } else {
            return std::nullopt;
        }
        rest = rest.substr(plus + 1);
    }
    for (int key = ImGuiKey_NamedKey_BEGIN; key < ImGuiKey_NamedKey_END; key++) {
        if (same_letters(ImGui::GetKeyName(static_cast<ImGuiKey>(key)), rest)) {
            return mods | key;
        }
    }
    return std::nullopt;
}

// The command line's words in a loupe.open: a string split at white space, or a list.
std::vector<std::string>
open_words(const nlohmann::json& value) {
    if (value.is_string()) {
        return words(value.get<std::string>());
    }
    std::vector<std::string> out;
    if (value.is_array()) {
        for (const nlohmann::json& word : value) {
            out.push_back(word.is_string() ? word.get<std::string>() : word.dump());
        }
    }
    return out;
}

// The part of `picture` the ImGui window `crop` covered on the last frame,
// both corners clamped to the picture, or the whole picture when `crop` is
// empty; none, with `why` set, when no window has that name.
std::optional<ImRect>
picture_rect(const window::Picture& picture, const std::string& crop, std::string* why) {
    const ImVec2 size(static_cast<float>(picture.width), static_cast<float>(picture.height));
    if (crop.empty()) {
        return ImRect(ImVec2(0, 0), size);
    }
    const ImGuiWindow* panel = ImGui::FindWindowByName(crop.c_str());
    if (panel == nullptr) {
        *why = std::format("no panel {}", crop);
        return std::nullopt;
    }
    const ImVec2 scale = ImGui::GetIO().DisplayFramebufferScale;
    const auto clamp = [&size](ImVec2 at) {
        return ImVec2(std::clamp(std::floor(at.x), 0.0F, size.x), std::clamp(std::floor(at.y), 0.0F, size.y));
    };
    return ImRect(clamp(panel->Pos * scale), clamp((panel->Pos + panel->Size) * scale));
}

} // namespace

namespace {

// How much of a panel's height one step of scroll_to_item() moves it: rows at
// a page's foot stay in sight at its head, so none is passed over.
constexpr float PAGE_SCROLLED = 0.75F;

// A step that is input alone, needing nothing of the window between ticks.
struct InputStep {
    std::string_view key;
    bool (*run)(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why);
};

// The nearest panel `ref` is inside that can scroll down; null for none.
const ImGuiWindow*
scrolling_panel(ImGuiTestContext* ctx, const std::string& ref) {
    for (size_t end = ref.rfind('/'); end != std::string::npos && end > 2; end = ref.rfind('/', end - 1)) {
        const ImGuiWindow* panel = ctx->GetWindowByRef(ref.substr(0, end).c_str());
        if (panel != nullptr && panel->ScrollMax.y > 0.0F) {
            return panel;
        }
    }
    return nullptr;
}

// Scrolls `ref`'s panel down from its top, a few rows short of a page at a
// time, until the item is drawn, as a person scrolls to a row a long list
// draws only when in sight; leaves it as it was when the item is already drawn
// or is in no panel that scrolls.
void
scroll_to_item(ImGuiTestContext* ctx, const std::string& ref) {
    if (ctx->ItemExists(ref.c_str())) {
        return;
    }
    const ImGuiWindow* panel = scrolling_panel(ctx, ref);
    if (panel == nullptr) {
        return;
    }
    ctx->ScrollToTop(panel->ID);

    struct Steps {
        ImGuiTestContext* ctx;
        const std::string& ref;
        ImGuiID id;

        bool
        found() const {
            return ctx->IsError() || ctx->ItemExists(ref.c_str());
        }

        void
        scroll_to(float target) const {
            ctx->ScrollToY(id, target);
        }
    } steps{.ctx = ctx, .ref = ref, .id = panel->ID};

    walk_down(steps, Reach{.foot = panel->ScrollMax.y, .page = panel->InnerRect.GetHeight() * PAGE_SCROLLED});
}

// The item a click, check or uncheck names; empty, with `why` set, for none
// or a disabled one: a person's click there does nothing either.
std::string
item_ref(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    if (!value.is_string() || value.get<std::string>().empty()) {
        *why = "the step needs an item, such as //Outliner/tour";
        return "";
    }
    std::string ref = value.get<std::string>();
    scroll_to_item(ctx, ref);
    if ((ctx->ItemInfo(ref.c_str()).ItemFlags & ImGuiItemFlags_Disabled) != 0) {
        *why = std::format("{} is disabled", ref);
        return "";
    }
    return ref;
}

// Does `act` to the item `value` names; false, with `why` set, for none or a disabled one.
template <typename Act>
bool
on_item(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why, Act act) {
    const std::string ref = item_ref(ctx, value, why);
    if (!ref.empty()) {
        act(ref.c_str());
    }
    return !ref.empty();
}

bool
click(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    return on_item(ctx, value, why, [ctx](const char* ref) {
        // A docked panel itself, //Curves: its tab, which brings it in front of those it shares the dock with.
        const ImGuiWindow* panel = ctx->GetWindowByRef(ref);
        if (panel != nullptr && panel->DockIsActive) {
            ctx->ItemClick(panel->TabId);
        } else {
            ctx->ItemClick(ref);
        }
    });
}

// A step that does `Act` alone to its item.
template <auto Act>
bool
item_step(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    return on_item(ctx, value, why, [ctx](const char* ref) { Act(ctx, ref); });
}

bool
absent(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string ref = value.is_string() ? value.get<std::string>() : "";
    if (!ref.empty() && !ctx->ItemExists(ref.c_str())) {
        return true;
    }
    *why = ref.empty() ? "loupe.absent needs an item" : ref + " is present";
    return false;
}

bool
visible(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string ref = value.is_string() ? value.get<std::string>() : "";
    if (!ref.empty() && ctx->ItemExists(ref.c_str())) {
        const auto item = ctx->ItemInfo(ref.c_str());
        if (item.RectClipped.Contains(item.RectFull)) {
            return true;
        }
    }
    *why = ref + " is missing or clipped before scrolling";
    return false;
}

bool
drag_item(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string from = member(value, "from");
    const std::string to = member(value, "to");
    if (from.empty() || to.empty()) {
        *why = "loupe.drag_item needs {from: ITEM, to: ITEM}";
        return false;
    }
    ctx->ItemDragAndDrop(from.c_str(), to.c_str());
    return true;
}

// Drops files on the middle of an item, in the events SDL gives a drop from the system's file manager.
bool
drop_files(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string to = member(value, "to");
    std::vector<std::string> files;
    for (const nlohmann::json& file : value.value("files", nlohmann::json::array())) {
        files.push_back(file.is_string() ? file.get<std::string>() : "");
    }
    if (to.empty() || files.empty() || std::ranges::find(files, "") != files.end()) {
        *why = "loupe.drop_files needs {files: [FILE, ...], to: ITEM}";
        return false;
    }
    const ImGuiTestItemInfo item = ctx->ItemInfo(to.c_str());
    if (item.ID == 0) {
        return false; // the engine said there is no such item
    }
    const ImVec2 at = item.RectClipped.GetCenter();
    const auto send = [&at](SDL_EventType type, const char* file) {
        SDL_Event event = {};
        event.drop.type = type;
        event.drop.x = at.x;
        event.drop.y = at.y;
        event.drop.data = file;
        SDL_PushEvent(&event);
    };
    send(SDL_EVENT_DROP_BEGIN, nullptr);
    send(SDL_EVENT_DROP_POSITION, nullptr);
    ctx->Yield(2); // held over it, as a person holds them
    for (const std::string& file : files) {
        send(SDL_EVENT_DROP_FILE, file.c_str());
    }
    send(SDL_EVENT_DROP_COMPLETE, nullptr);
    ctx->Yield(2); // the window has read the names, which end with this step
    return true;
}

// Copies a file as another program would, over one that is there.
bool
copy_file(ImGuiTestContext* /*ctx*/, const nlohmann::json& value, std::string* why) {
    const std::string from = member(value, "from");
    const std::string to = member(value, "to");
    if (from.empty() || to.empty()) {
        *why = "loupe.copy_file needs {from: FILE, to: FILE}";
        return false;
    }
    std::error_code error;
    std::filesystem::copy_file(from_utf8(from), from_utf8(to), std::filesystem::copy_options::overwrite_existing,
                               error);
    if (error) {
        *why = std::format("cannot copy {} to {}: {}", from, to, error.message());
    }
    return !error;
}

bool
input(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string ref = member(value, "ref");
    const std::string typed = member(value, "value");
    if (ref.empty() || typed.empty()) {
        *why = "loupe.input needs {ref: ITEM, value: TEXT}";
        return false;
    }
    ctx->ItemInputValue(ref.c_str(), typed.c_str());
    return true;
}

// `name` as a chord; none, with `why` set, for a name that is none.
std::optional<ImGuiKeyChord>
named_chord(const std::string& name, std::string* why) {
    const std::optional<ImGuiKeyChord> keys = chord(name);
    if (!keys) {
        *why = std::format("no key \"{}\": a chord of ImGui's key names, such as ctrl+z or Escape", name);
    }
    return keys;
}

bool
key(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::optional<ImGuiKeyChord> keys = named_chord(value.is_string() ? value.get<std::string>() : "", why);
    if (keys) {
        ctx->KeyPress(*keys);
    }
    return keys.has_value();
}

bool
save_clipboard(const std::filesystem::path& out, const char* mime, std::string* why) {
    size_t size = 0;
    const std::unique_ptr<void, decltype(&SDL_free)> bytes(SDL_GetClipboardData(mime, &size), SDL_free);
    if (!bytes) {
        *why = std::format("no {} on the clipboard", mime);
        return false;
    }
    std::error_code error;
    std::filesystem::create_directories(out.parent_path(), error);
    if (error || !SDL_SaveFile(utf8(out).c_str(), bytes.get(), size)) {
        *why = error ? error.message() : SDL_GetError();
        return false;
    }
    return true;
}

// Whether the clipboard holds `wanted`, `exact`ly or anywhere in it; false,
// with `why` set, when it does not.
bool
clipboard_holds(const std::string& wanted, bool exact, std::string* why) {
    const char* held = ImGui::GetClipboardText();
    const std::string_view text = held == nullptr ? "" : held;
    if (exact ? text != wanted : text.find(wanted) == std::string_view::npos) {
        *why = std::format("the clipboard holds {}\"{}\": \"{}\"", exact ? "other than " : "no ", wanted, text);
        return false;
    }
    return true;
}

bool
close_window(ImGuiTestContext* ctx, const nlohmann::json&, std::string*) {
    SDL_Event event = {};
    event.type = SDL_EVENT_WINDOW_CLOSE_REQUESTED;
    SDL_PushEvent(&event);
    ctx->Yield(2);
    return true;
}

constexpr std::array INPUT_STEPS = {
    InputStep{.key = "loupe.close_window", .run = close_window},
    InputStep{.key = "loupe.click", .run = click},
    InputStep{.key = "loupe.check",
              .run = item_step<[](ImGuiTestContext* ctx, const char* ref) { ctx->ItemCheck(ref); }>},
    InputStep{.key = "loupe.uncheck",
              .run = item_step<[](ImGuiTestContext* ctx, const char* ref) { ctx->ItemUncheck(ref); }>},
    InputStep{.key = "loupe.input", .run = input},
    InputStep{.key = "loupe.key", .run = key},
    InputStep{.key = "loupe.double_click",
              .run = item_step<[](ImGuiTestContext* ctx, const char* ref) { ctx->ItemDoubleClick(ref); }>},
    InputStep{
        .key = "loupe.right_click",
        .run = item_step<[](ImGuiTestContext* ctx, const char* ref) { ctx->ItemClick(ref, ImGuiMouseButton_Right); }>},
    InputStep{.key = "loupe.drag_item", .run = drag_item},
    InputStep{.key = "loupe.drop_files", .run = drop_files},
    InputStep{.key = "loupe.copy_file", .run = copy_file},
    InputStep{.key = "loupe.visible", .run = visible},
    InputStep{.key = "loupe.absent", .run = absent},
};

// Ticks for `span` by the wall clock.
void
ticking_for(ImGuiTestContext* ctx, std::chrono::steady_clock::duration span) {
    const auto end = std::chrono::steady_clock::now() + span;
    while (std::chrono::steady_clock::now() < end) {
        ctx->Yield();
    }
}

// Runs `command` with its output in `log` while the window ticks on; whether
// it exited 0.
bool
ticking_through(ImGuiTestContext* ctx, const std::vector<std::string>& command, const std::filesystem::path& log) {
    std::future<bool> run = std::async(std::launch::async, [&command, &log] { return run_logged(command, log); });
    while (run.wait_for(std::chrono::seconds(0)) != std::future_status::ready) {
        ctx->Yield();
    }
    return run.get();
}

} // namespace

Runner::Runner(Recipe recipe, std::filesystem::path out_dir, std::map<std::string, std::string> names,
               std::string lock_token)
    : recipe_(std::move(recipe)), out_dir_(std::move(out_dir)), names_(std::move(names)),
      lock_token_(std::move(lock_token)) {}

// After ImGui's own context is gone (run_scripted's window), as the engine asks.
Runner::~Runner() {
    if (engine_ != nullptr) {
        ImGuiTestEngine_DestroyContext(engine_);
    }
}

bool
Runner::ok() const {
    return ok_;
}

// The engine in fast mode at a fixed TICK_S, quiet but for its warnings, and
// never cutting a step short: a scene's pack can take minutes to build, and
// lavapipe draws slowly.
void
Runner::start() {
    engine_ = ImGuiTestEngine_CreateContext();
    ImGuiTestEngineIO& io = ImGuiTestEngine_GetIO(engine_);
    io.CoroutineFuncs = Coroutine_ImplStdThread_GetInterface();
    io.ConfigRunSpeed = ImGuiTestRunSpeed_Fast;
    io.ConfigFixedDeltaTime = TICK_S;
    io.ConfigSavedSettings = false;
    io.ConfigMouseDrawCursor = false;
    io.ConfigCaptureEnabled = false;
    io.ConfigLogToTTY = true;
    io.ConfigWatchdogWarning = FLT_MAX;
    io.ConfigWatchdogKillTest = FLT_MAX;
    ImGuiTestEngine_Start(engine_, ImGui::GetCurrentContext());
    ImGuiTest* test = ImGuiTestEngine_RegisterTest(engine_, "storyboard", "recipe");
    test->TestFunc = &Runner::run_steps;
    test->GuiFunc = &Runner::draw_dialog_preview;
    test->UserData = this;
    ImGuiTestEngine_QueueTest(engine_, test);
}

void
Runner::draw_dialog_preview(ImGuiTestContext* ctx) {
    auto& runner = *static_cast<Runner*>(ctx->Test->UserData);
    constexpr const char TITLE[] = "Dialog preview";
    if (std::exchange(runner.preview_asked_, false)) {
        ImGui::OpenPopup(TITLE);
    }
    if (ui::begin_modal(TITLE, runner.preview_type_) == ui::Modal::Open) {
        constexpr float WRAP = 22.0F;
        ui::modal_message(runner.preview_text_.c_str(), ImGui::GetFontSize() * WRAP);
        ui::modal_actions({"OK"});
        if (ui::accent_button("OK")) {
            ImGui::CloseCurrentPopup();
        }
        ImGui::EndPopup();
    }
}

Script::Ask
Runner::before_tick() {
    Ask ask;
    ask.done = !ok_ || (ImGuiTestEngine_IsTestQueueEmpty(engine_) && !ImGuiTestEngine_GetIO(engine_).IsRunningTests);
    if (pending_) {
        if (const Options* open = std::get_if<Options>(&*pending_)) {
            if (!opening_) {
                ask.open = *open;
            }
        } else if (const update::Copy* copy = std::get_if<update::Copy>(&*pending_)) {
            ask.update_copy = *copy;
        } else if (const auto* fetch = std::get_if<Script::DemoFetch>(&*pending_)) {
            ask.demo_fetch = *fetch;
        } else if (const Line* line = std::get_if<Line>(&*pending_)) {
            ask.send = line->text;
        } else {
            ask.picture = true;
        }
    }
    return ask;
}

void
Runner::follow_open(const Outcome& outcome) {
    opening_ = !outcome.opened;
    if (outcome.opened) {
        pending_why_ = *outcome.opened ? "" : "the scene did not open, as said above";
        pending_.reset();
    }
}

// A step's request is done by the tick after the one it was made in, which
// `asked` carries: a step runs inside a tick, after that tick's ask was taken.
void
Runner::after_tick(const Ask& asked, Outcome outcome) {
    ImGuiTestEngine_PostSwap(engine_);
    observed_ = std::move(outcome.observed);
    if (asked.open || opening_) {
        follow_open(outcome);
        return;
    }
    if (asked.update_copy || asked.demo_fetch) {
        pending_why_.clear();
        pending_.reset();
        return;
    }
    if (asked.send) {
        pending_why_ = outcome.sent ? "" : "no live board took the line";
        pending_.reset();
        return;
    }
    const Shot* shot = pending_ ? std::get_if<Shot>(&*pending_) : nullptr;
    if (!asked.picture || shot == nullptr) {
        return;
    }
    pending_why_ = "the window could not be read back";
    if (outcome.picture && write_picture(*outcome.picture, shot->crop, shot->out, &pending_why_)) {
        pending_why_.clear();
        std::puts(utf8(shot->out).c_str());
    }
    pending_.reset();
}

// The test aborted first, so a step waiting on the window, which will not
// tick again, gives up instead of holding the engine's stop.
void
Runner::stop() {
    ImGuiTestEngine_AbortCurrentTest(engine_);
    ImGuiTestEngine_Stop(engine_);
    ImGuiTestEngineResultSummary summary;
    ImGuiTestEngine_GetResultSummary(engine_, &summary);
    ok_ &= summary.CountTested > 0 && summary.CountSuccess == summary.CountTested;
}

void
Runner::run_steps(ImGuiTestContext* ctx) {
    Runner& self = *static_cast<Runner*>(ctx->Test->UserData);
    for (const Item& item : self.recipe_.steps) {
        const std::string recipe = utf8(item.file);
        std::string why;
        const auto began = std::chrono::steady_clock::now();
        if (!self.step(ctx, item, &why) || ctx->IsError()) {
            std::fprintf(stderr, "loupe-storyboard: %s:%d: %s: %s\n", recipe.c_str(), item.line, item.label().c_str(),
                         why.empty() ? "failed, as the test engine says above" : why.c_str());
            self.ok_ = false;
            return;
        }
        const std::chrono::duration<double> took = std::chrono::steady_clock::now() - began;
        std::printf("loupe-storyboard: %s:%d: %s: %.3f s\n", recipe.c_str(), item.line, item.label().c_str(),
                    took.count());
    }
}

bool
Runner::run_step(ImGuiTestContext* ctx, const std::string& key, const nlohmann::json& value, std::string* why) {
    struct Step {
        std::string_view key;
        Handler Runner::* run;
    };

    static constexpr std::array STEPS = {
        Step{.key = OPEN, .run = &Runner::open},
        Step{.key = SCREENSHOT, .run = &Runner::screenshot},
        Step{.key = "loupe.layout", .run = &Runner::layout},
        Step{.key = "loupe.dialog_preview", .run = &Runner::dialog_preview},
        Step{.key = UPDATE_COPY, .run = &Runner::update_copy},
        Step{.key = WAIT, .run = &Runner::wait},
        Step{.key = AUTANA, .run = &Runner::autana},
        Step{.key = DEMO_SOURCES, .run = &Runner::demo_sources},
        Step{.key = SEND, .run = &Runner::send},
        Step{.key = PICK, .run = &Runner::pick},
        Step{.key = CLIPBOARD, .run = &Runner::clipboard},
        Step{.key = HOLD, .run = &Runner::hold},
        Step{.key = DRAG, .run = &Runner::drag},
    };
    if (key == KEEP) {
        return keep(value, why);
    }
    if (const auto found = std::ranges::find(STEPS, key, &Step::key); found != STEPS.end()) {
        return (this->*found->run)(ctx, value, why);
    }
    if (const auto found = std::ranges::find(INPUT_STEPS, key, &InputStep::key); found != INPUT_STEPS.end()) {
        return found->run(ctx, value, why);
    }
    *why = std::format("no step {}", key);
    return false;
}

bool
Runner::step(ImGuiTestContext* ctx, const Item& item, std::string* why) {
    const std::optional<nlohmann::json> raw = substituted(item.raw, names_, why);
    if (!raw) {
        return false;
    }
    bool ran = run_step(ctx, item.key, (*raw)[item.key], why);
    if (ran && raw->contains(CHECK_KEY)) {
        settle(ctx);
        ran = checks_hold(observed_, (*raw)[CHECK_KEY], why, motion_);
        if (!ran) {
            *why += "; seen " + observed_fields(observed_, motion_).dump();
        }
    }
    return ran;
}

// N ticks; {until: CHECKS, timeout_s: S}, the checks holding within S s; or
// {while: CHECKS, for_s: S}, the checks holding on every tick for S s.
bool
Runner::wait(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    if (!value.is_object()) {
        const std::optional<int> ticks = count(value, 1);
        if (!ticks) {
            *why = "loupe.wait needs a number of ticks, {until: CHECKS, timeout_s: S} or {while: CHECKS, for_s: S}";
            return false;
        }
        ctx->Yield(*ticks);
        return true;
    }
    const bool until = value.contains("until");
    const char* checks_key = until ? "until" : "while";
    const char* seconds_key = until ? "timeout_s" : "for_s";
    const std::optional<int> seconds = count(value.value(seconds_key, nlohmann::json()), 1);
    if (!value.contains(checks_key) || !seconds) {
        *why = std::format("loupe.wait {{{}: CHECKS}} needs {}: S, whole seconds", checks_key, seconds_key);
        return false;
    }
    return watch(ctx, value[checks_key], until, *seconds, why);
}

void
Runner::settle(ImGuiTestContext* ctx) {
    ctx->Yield(OBSERVE_LAG_TICKS);
}

bool
Runner::watch(ImGuiTestContext* ctx, const nlohmann::json& checks, bool until, int seconds, std::string* why) {
    const auto end = std::chrono::steady_clock::now() + std::chrono::seconds(seconds);
    // A tick that runs past `end`, such as one opening a scene, is judged once
    // more, settled, on what it ended with, before the wait ends.
    bool past_end = false;
    for (;;) {
        past_end ? settle(ctx) : ctx->Yield();
        std::string failed;
        const bool hold = checks_hold(observed_, checks, &failed, motion_);
        if (hold == until) {
            if (!until) {
                *why = std::format("stopped holding within {} s: {}; seen {}", seconds, failed,
                                   observed_fields(observed_, motion_).dump());
            }
            return until;
        }
        if (past_end) {
            if (until) {
                *why = std::format("not within {} s: {}; seen {}", seconds, failed,
                                   observed_fields(observed_, motion_).dump());
            }
            return !until;
        }
        past_end = std::chrono::steady_clock::now() >= end;
        if (ctx->IsError()) {
            *why = "the run stopped first";
            return false;
        }
    }
}

// ARGS, split at white space, or a list of words; or {args: ARGS, until:
// REGEX, timeout_s: S}, run again each AUTANA_AGAIN until what it printed
// matches. Each run's output goes to autana-N.log under -o; a run that does
// not exit 0 fails the step.
bool
Runner::autana(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const nlohmann::json args = value.is_object() ? value.value("args", nlohmann::json()) : value;
    std::vector<std::string> words = open_words(args);
    if (words.empty()) {
        *why = "loupe.autana needs autana's arguments, or {args: ARGS, until: REGEX, timeout_s: S}";
        return false;
    }
    if (!lock_token_.empty()) {
        words.insert(words.begin(), {"--lock-token", lock_token_});
    }
    const std::vector<std::string> command = autana_command(words);
    const std::string until = member(value, "until");
    const std::optional<int> timeout =
        value.is_object() && value.contains("timeout_s") ? count(value["timeout_s"], 1) : AUTANA_UNTIL_S;
    if (!timeout) {
        *why = "loupe.autana's timeout_s is whole seconds";
        return false;
    }
    const auto end = std::chrono::steady_clock::now() + std::chrono::seconds(*timeout);
    std::error_code error;
    std::filesystem::create_directories(out_dir_, error);
    for (;;) {
        const std::filesystem::path log = out_dir_ / std::format("autana-{:02}.log", ++autana_runs_);
        if (!ticking_through(ctx, command, log)) {
            *why = std::format("autana {} did not exit 0; its output is in {}", args.dump(), utf8(log));
            return false;
        }
        if (until.empty() || std::regex_search(read_text(log), std::regex(until))) {
            return true;
        }
        if (std::chrono::steady_clock::now() >= end) {
            *why = std::format("autana {} never printed {}; its last output is in {}", args.dump(), until, utf8(log));
            return false;
        }
        ticking_for(ctx, AUTANA_AGAIN);
    }
}

// The text itself, anywhere in what the clipboard holds, or {toml: FILE, key: KEY}:
// exactly the value at KEY of the TOML file FILE, relative to the recipe, as a
// click on its row copies it.
bool
Runner::clipboard(ImGuiTestContext* /*ctx*/, const nlohmann::json& value, std::string* why) {
    if (value.is_object() && (value.contains("png") || value.contains("text_out"))) {
        const bool png = value.contains("png");
        const auto out = out_dir_ / from_utf8(member(value, png ? "png" : "text_out"));
        return save_clipboard(out, png ? "image/png" : "text/plain;charset=utf-8", why);
    }
    if (value.is_object()) {
        const std::string file = member(value, "toml");
        const std::string key = member(value, "key");
        if (file.empty() || key.empty()) {
            *why = "loupe.clipboard needs {toml: FILE, key: KEY}";
            return false;
        }
        const std::optional<std::string> wanted =
            project::toml_value_text(recipe_.path.parent_path() / from_utf8(file), key, why);
        return wanted && clipboard_holds(*wanted, true, why);
    }
    const std::string wanted = value.is_string() ? value.get<std::string>() : "";
    if (wanted.empty()) {
        *why = "loupe.clipboard needs the text the clipboard should hold, or {toml: FILE, key: KEY}";
        return false;
    }
    return clipboard_holds(wanted, false, why);
}

bool
Runner::open(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    Options options;
    if (!parse_args(open_words(value), &options, why) || options.scene.empty()) {
        *why = std::format("loupe.open takes a scene and the window's flags, as loupe does: {}",
                           why->empty() ? "no scene" : *why);
        return false;
    }
    if (options.scene.is_relative()) {
        options.scene = recipe_.path.parent_path() / options.scene;
    }
    *why = request(ctx, std::move(options));
    if (!why->empty()) {
        return false;
    }
    ctx->Yield(SETTLE_TICKS);
    return true;
}

bool
Runner::dialog_preview(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string type = member(value, "type");
    const std::string text = member(value, "text");
    if ((type != "success" && type != "information") || text.empty()) {
        *why = "loupe.dialog_preview needs {type: success or information, text: TEXT}";
        return false;
    }
    preview_type_ = type == "success" ? ui::DialogType::Success : ui::DialogType::Information;
    preview_text_ = text;
    preview_asked_ = true;
    settle(ctx);
    return true;
}

bool
Runner::layout(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    if (!value.is_array() || value.empty()) {
        *why = "loupe.layout needs a list of items";
        return false;
    }
    for (const auto& entry : value) {
        const std::string ref = entry.is_string() ? entry.get<std::string>() : "";
        if (ref.empty() || !ctx->ItemExists(ref.c_str())) {
            *why = "loupe.layout cannot find item " + ref;
            return false;
        }
        const ImRect rect = ctx->ItemInfo(ref.c_str()).RectFull;
        const std::array position{rect.Min.x, rect.Min.y, rect.Max.x, rect.Max.y};
        const auto [saved, first] = item_rects_.try_emplace(ref, position);
        if (!first && saved->second != position) {
            *why = "loupe.layout moved or resized " + ref;
            return false;
        }
    }
    return true;
}

bool
Runner::screenshot(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    Shot shot{.out = from_utf8(value.is_string() ? value.get<std::string>() : member(value, "out")),
              .crop = member(value, "crop")};
    if (shot.out.extension() != ".png") {
        *why = "loupe.screenshot needs OUT.png, or {out: OUT.png, crop: PANEL}";
        return false;
    }
    shot.out = out_dir_ / shot.out;
    std::error_code error;
    std::filesystem::create_directories(shot.out.parent_path(), error);
    ctx->MouseTeleportToPos(OFF_WINDOW);
    ctx->Yield(SETTLE_TICKS);
    *why = request(ctx, std::move(shot));
    return why->empty();
}

bool
Runner::update_copy(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    if (!value.is_string()) {
        *why = "loupe.update_copy takes the copy's settings folder";
        return false;
    }
    std::filesystem::path config = from_utf8(value.get<std::string>());
    if (config.is_relative()) {
        config = recipe_.path.parent_path() / config;
    }
    *why = request(ctx, update::Copy{.id = STORY_BUILD, .exe = {}, .config = config});
    return why->empty();
}

bool
Runner::demo_sources(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::string from = member(value, "from");
    const std::optional<double> share = value.contains("share") ? number_of(value["share"]) : 1.0;
    const std::optional<double> waited_s = value.contains("waited_s") ? number_of(value["waited_s"]) : std::nullopt;
    if (from.empty() || !share || (value.contains("waited_s") && !waited_s)) {
        *why = "loupe.demo_sources needs {from: DIR}, and may have share: S and waited_s: T";
        return false;
    }
    served_.serve(recipe_.path.parent_path() / from_utf8(from), static_cast<float>(*share));
    *why = request(ctx, DemoFetch{.fetch = served_.fetch(), .waited_s = waited_s});
    return why->empty();
}

bool
Runner::pick(ImGuiTestContext* /*ctx*/, const nlohmann::json& value, std::string* why) {
    if (!value.is_string() || value.get<std::string>().empty()) {
        *why = "loupe.pick takes the file or folder the next dialog is answered with";
        return false;
    }
    window::answer_next((recipe_.path.parent_path() / from_utf8(value.get<std::string>())).lexically_normal());
    return true;
}

bool
Runner::send(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    if (!value.is_string() || value.get<std::string>().empty()) {
        *why = "loupe.send takes the console line to send";
        return false;
    }
    *why = request(ctx, Line{.text = value.get<std::string>()});
    return why->empty();
}

bool
Runner::keep(const nlohmann::json& value, std::string* why) {
    if (!value.is_object() || value.empty()) {
        *why = "loupe.keep takes {NAME: FIELD, ...}";
        return false;
    }
    const nlohmann::json fields = observed_fields(observed_, motion_);
    for (const auto& [name, field] : value.items()) {
        const std::string wanted = field.is_string() ? field.get<std::string>() : "";
        if (!fields.contains(wanted)) {
            *why = std::format("nothing observed is called loupe.{}", wanted);
            return false;
        }
        const nlohmann::json& seen = fields[wanted];
        names_[name] = text_of(seen);
        // stderr: stdout goes to the engine's file while a scene is open, and its end can be lost there.
        std::fprintf(stderr, "loupe-storyboard: %s = %s (loupe.%s)\n", name.c_str(), names_[name].c_str(),
                     wanted.c_str());
    }
    return true;
}

namespace {

bool
aim(ImGuiTestContext* ctx, const ImGuiWindow& panel, const nlohmann::json& value, std::string* why) {
    ImVec2 from = panel.InnerRect.GetCenter();
    const std::string side = member(value, "side");
    if (side == "left" || side == "right") {
        from.x += panel.InnerRect.GetWidth() * (side == "left" ? -0.25F : 0.25F);
    } else if (side == "right-edge") {
        from.x = panel.Pos.x + panel.Size.x + ImGui::GetStyle().DockingSeparatorSize / 2;
    } else if (side == "top-edge") {
        from.y = panel.Pos.y - ImGui::GetStyle().DockingSeparatorSize / 2;
    } else if (!side.empty()) {
        *why = "side must be left, right, right-edge or top-edge";
        return false;
    }
    ctx->MouseMoveToPos(from);
    return true;
}

} // namespace

bool
Runner::hold(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    const std::optional<ImGuiKeyChord> keys = named_chord(member(value, "key"), why);
    const std::optional<int> ticks = count(value.is_object() ? value.value("ticks", nlohmann::json()) : value, 1);
    if (!keys || !ticks) {
        *why = "loupe.hold needs {key: KEY, ticks: N}: " + *why;
        return false;
    }
    const std::string fly = member(value, "fly");
    if (!fly.empty()) {
        const ImGuiWindow* panel = ImGui::FindWindowByName(fly.c_str());
        if (panel == nullptr || !panel->WasActive || panel->Hidden) {
            *why = "loupe.hold needs a visible fly panel: " + fly;
            return false;
        }
        if (!aim(ctx, *panel, value, why)) {
            return false;
        }
        ctx->MouseDown(ImGuiMouseButton_Right);
    }
    // Measured while the key is down, from SETTLE_TICKS in, so the ticks a
    // key takes to reach the frame and to leave it are not counted.
    ctx->KeyDown(*keys);
    const int settle = std::min(SETTLE_TICKS, *ticks - 1);
    ctx->Yield(settle);
    motion_ = {
        .eye = observed_.eye, .forward = observed_.forward, .held_s = (*ticks - settle) * static_cast<double>(TICK_S)};
    ctx->Yield(*ticks - settle);
    const bool captured = capture_held(ctx, value, fly, why);
    motion_.end_eye = observed_.eye;
    motion_.end_forward = observed_.forward;
    // KeyUp can advance several frames of a fast GPU's accumulation.
    motion_.held_samples = fly == "Scene" ? observed_.scene_samples : observed_.compare_samples;
    ctx->KeyUp(*keys);
    if (!fly.empty()) {
        ctx->MouseUp(ImGuiMouseButton_Right);
    }
    return captured;
}

bool
Runner::drag(ImGuiTestContext* ctx, const nlohmann::json& value, std::string* why) {
    constexpr std::array<std::pair<std::string_view, ImGuiMouseButton>, 3> BUTTONS = {
        {{"left", ImGuiMouseButton_Left}, {"right", ImGuiMouseButton_Right}, {"middle", ImGuiMouseButton_Middle}}};
    const std::string panel_name = member(value, "panel");
    const std::string button_name = member(value, "button");
    const auto button = std::ranges::find(BUTTONS, button_name, &std::pair<std::string_view, ImGuiMouseButton>::first);
    const nlohmann::json by = value.is_object() ? value.value("by", nlohmann::json()) : nlohmann::json();
    const auto pixels = [&by](size_t at) {
        return by.is_array() && by.size() == 2 ? number_of(by[at]) : std::optional<double>();
    };
    const std::optional<double> dx = pixels(0), dy = pixels(1);
    const ImGuiWindow* panel = panel_name.empty() ? nullptr : ImGui::FindWindowByName(panel_name.c_str());
    if (panel == nullptr || button == BUTTONS.end() || !dx || !dy) {
        *why =
            std::format("loupe.drag needs {{panel: PANEL, button: left|right|middle, by: [DX, DY]}}, a panel shown: {}",
                        value.dump());
        return false;
    }
    motion_ = {.eye = observed_.eye, .forward = observed_.forward, .dragged_px = std::hypot(*dx, *dy)};
    if (!aim(ctx, *panel, value, why)) {
        return false;
    }
    const ImVec2 from = ImGui::GetMousePos();
    ctx->MouseDown(button->second);
    if (value.contains("wheel")) {
        const auto wheel = number_of(value.at("wheel"));
        if (!wheel) {
            *why = "loupe.drag wheel must be a number";
            return false;
        }
        ctx->MouseWheelY(static_cast<float>(*wheel));
    }
    const ImVec2 delta(static_cast<float>(*dx), static_cast<float>(*dy));
    if (value.contains("capture")) {
        ctx->MouseMoveToPos(from + delta * 0.75F);
        ctx->MouseTeleportToPos(from + delta, ImGuiTestOpFlags_NoYield);
        ctx->Yield(); // the drag stages the move before the captured picture draws it
    } else {
        ctx->MouseMoveToPos(from + delta);
    }
    const bool captured = capture_held(ctx, value, panel_name, why);
    ctx->MouseUp(button->second);
    // The turn reaches the shown frame.
    ctx->Yield(SETTLE_TICKS);
    motion_.end_eye = observed_.eye;
    motion_.end_forward = observed_.forward;
    return captured;
}

bool
Runner::capture_held(ImGuiTestContext* ctx, const nlohmann::json& value, const std::string& panel, std::string* why) {
    if (!value.contains("capture")) {
        return true;
    }
    const auto out = from_utf8(member(value, "capture"));
    if (out.extension() != ".png") {
        *why = "capture needs a PNG filename";
        return false;
    }
    *why = request(ctx, Shot{.out = out_dir_ / out, .crop = panel});
    return why->empty();
}

std::string
Runner::request(ImGuiTestContext* ctx, Request request) {
    pending_ = std::move(request);
    pending_why_.clear();
    while (pending_ && !ctx->IsError()) {
        ctx->Yield();
    }
    return pending_ ? "the run stopped first" : pending_why_;
}

bool
write_picture(const window::Picture& picture, const std::string& crop, const std::filesystem::path& out,
              std::string* why) {
    const std::optional<ImRect> rect = picture_rect(picture, crop, why);
    if (!rect) {
        return false;
    }
    const auto x = static_cast<int>(rect->Min.x), y = static_cast<int>(rect->Min.y);
    const auto width = static_cast<int>(rect->GetWidth()), height = static_cast<int>(rect->GetHeight());
    if (width <= 0 || height <= 0) {
        *why = std::format("panel {} is not on the picture", crop);
        return false;
    }
    const int pitch = picture.width * window::Picture::CHANNELS;
    // The surface only points into the picture: a const view SDL does not write through.
    auto* first = const_cast<uint8_t*>(picture.rgba.data()) + (static_cast<ptrdiff_t>(y) * pitch)
                  + (static_cast<ptrdiff_t>(x) * window::Picture::CHANNELS);
    const std::unique_ptr<SDL_Surface, void (*)(SDL_Surface*)> surface(
        SDL_CreateSurfaceFrom(width, height, SDL_PIXELFORMAT_RGBA32, first, pitch), &SDL_DestroySurface);
    if (surface == nullptr || !SDL_SavePNG(surface.get(), utf8(out).c_str())) {
        *why = std::format("cannot write {}: {}", utf8(out), SDL_GetError());
        return false;
    }
    return true;
}

} // namespace loupe::storyboard
