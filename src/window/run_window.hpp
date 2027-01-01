// The window: a scene's frame, a timeline and a debug-view picker, or the
// start panel while no scene is open.
#pragma once

#include <filesystem>
#include <optional>
#include <string>

#include "options.hpp"
#include "project/demo_source.hpp"
#include "update/update.hpp"
#include "window/gpu.hpp"
#include "window/observed.hpp"

namespace loupe {

// Runs the window on `options`' scene, or on the start panel without one,
// until it is closed or for --ticks ticks. False when no window opened, the
// given scene did not, or a step, seek or run failed.
bool run_window(const Options& options);

// What drives a scripted window (loupe-storyboard): it starts once the window
// and ImGui are up, says before each tick what that tick is for, gets the
// tick's outcome, and stops before the window goes down.
class Script {
  public:
    // What demos' sources are fetched through, and the seconds their bar says
    // it waited; the run's own when left out.
    struct DemoFetch {
        project::DemoSources::MakeFetch fetch;
        std::optional<double> waited_s;
    };

    // Before a tick: a scene to open first, a copy whose update About shows
    // (never checked or applied), how demos' sources are fetched, a line to
    // the live board's console, whether to read the tick's picture back, or
    // the end of the run.
    struct Ask {
        std::optional<Options> open;
        std::optional<update::Copy> update_copy;
        std::optional<DemoFetch> demo_fetch;
        std::optional<std::string> send;
        bool picture = false;
        bool done = false;
    };

    // The tick asked for: whether the last scene asked for opened, once that
    // is known (its pack built, or its build stopped); whether its line
    // reached the board, and the picture when one was asked for and read; and
    // what the tick left on screen.
    struct Outcome {
        std::optional<bool> opened;
        bool sent = false;
        std::optional<window::Picture> picture;
        Observed observed;
    };

    Script() = default;
    Script(const Script&) = delete;
    Script& operator=(const Script&) = delete;
    Script(Script&&) = delete;
    Script& operator=(Script&&) = delete;
    virtual ~Script() = default;
    virtual void start() = 0;
    virtual Ask before_tick() = 0;
    virtual void after_tick(const Ask& asked, Outcome outcome) = 0;
    virtual void stop() = 0;
};

// What a scripted window runs with: its panels' scale, the folder of its
// settings and recordings, the file it remembers in, as a person's window does
// (window/store.hpp), none when empty, and the hold View records inside.
struct ScriptedRun {
    float content_scale = 1.0F;
    std::filesystem::path config, state;
    std::string lock_token;
};

// Runs the window, hidden, as `script` asks until it is done, even after a
// close request. False when no window opened or a run failed.
bool run_scripted(Script& script, const ScriptedRun& run);

} // namespace loupe
