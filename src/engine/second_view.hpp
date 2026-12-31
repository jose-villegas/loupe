// What another camera sees of the open scene, drawn beside the main view: a
// second copy of its renderer on a thread of its own, told each moment the main
// view shows. The main view never waits for it, so its picture may come late.
#pragma once

#include <chrono>
#include <condition_variable>
#include <cstddef>
#include <cstdint>
#include <memory>
#include <mutex>
#include <optional>
#include <stop_token>
#include <string>
#include <thread>
#include <vector>

#include "engine/frames.hpp"
#include "options.hpp"

namespace loupe {

class SecondView {
  public:
    // One drawn picture, in Frame's rows, and what it was asked as.
    struct Picture {
        std::vector<uint8_t> bgr;
        int width = 0, height = 0;
        size_t stride = 0;
        std::string camera;
        uint32_t t_ms = 0;
        uint64_t edited = 0;
        int shrink = 1;
        double draw_ms = 0; // from the ask taken to the picture drawn

        Frame
        frame() const {
            return {.bgr = bgr, .width = width, .height = height, .stride = stride};
        }
    };

    // Of the scene opened from `built` with `options`; the copy is made and opened on the thread, at the first ask.
    SecondView(Options options, Frames::BuiltPack built);
    // Waits for the frame being drawn, if one is, and no longer.
    ~SecondView();
    SecondView(const SecondView&) = delete;
    SecondView& operator=(const SecondView&) = delete;
    SecondView(SecondView&&) = delete;
    SecondView& operator=(SecondView&&) = delete;

    // Asks for `moment` through `camera`, in place of an ask not taken yet; each
    // pixel of the picture is the mean of a square `shrink` pixels wide.
    void ask(Frames::Moment moment, std::string camera, int shrink = 1);
    // The newest picture, once.
    std::optional<Picture> take();
    // The copy did not open, or a draw failed: there will be no more pictures. Said once in the log.
    bool failed() const;

  private:
    struct Ask {
        Frames::Moment moment;
        std::string camera;
        int shrink = 1;
    };

    void run(const std::stop_token& stop);
    // The newest ask, once `rest` has passed; none when stopped.
    std::optional<Ask> next(const std::stop_token& stop, std::chrono::steady_clock::duration rest);
    void fail(const std::string& why);

    Options options_;
    Frames::BuiltPack built_;
    mutable std::mutex lock_;
    std::condition_variable_any asked_;
    std::optional<Ask> ask_;
    std::optional<Picture> picture_;
    bool failed_ = false;
    std::jthread thread_; // last, so it ends before what it uses
};

} // namespace loupe
