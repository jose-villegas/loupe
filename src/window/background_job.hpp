// Work the window runs off its thread, such as a Refresh's git, a scene's
// pack build, an edited timeline's build or a save's bake check, and takes back
// on a later tick once it has landed.
#pragma once

#include <chrono>
#include <exception>
#include <format>
#include <future>
#include <optional>
#include <stop_token>
#include <utility>

#include "log/log.hpp"

namespace loupe::window {

// One job at a time, which gets a stop token: what it runs ends when cancel()
// asks, and it lands as it ends. stop() cancels it and waits for it to end,
// dropping what it brings, as destroying it does.
//
// start(work) runs work(stop) on its own thread, after stop(). take() gives
// what the job brought once it has landed(), T{} if it threw, none before.
// running() is true from start() to take() or stop(); cancelled() whether
// cancel() was asked; elapsed_s() the seconds since start().
template <typename T> class BackgroundJob {
  public:
    BackgroundJob() = default;
    BackgroundJob(const BackgroundJob&) = delete;
    BackgroundJob& operator=(const BackgroundJob&) = delete;
    BackgroundJob(BackgroundJob&&) noexcept = default;

    BackgroundJob& operator=(BackgroundJob&&) = delete;

    ~BackgroundJob() { stop(); }

    template <typename Work>
    void
    start(Work work) {
        stop();
        stop_ = {};
        started_ = std::chrono::steady_clock::now();
        job_ = std::async(std::launch::async,
                          [work = std::move(work), stop = stop_.get_token()]() mutable { return work(stop); });
    }

    bool
    running() const {
        return job_.valid();
    }

    bool
    landed() const {
        return job_.valid() && job_.wait_for(std::chrono::seconds(0)) == std::future_status::ready;
    }

    std::optional<T>
    take() {
        if (!landed()) {
            return std::nullopt;
        }
        try {
            return job_.get();
        } catch (const std::exception& error) {
            log::error(std::format("a job of the window's failed: {}", error.what()));
            return T{};
        }
    }

    void
    cancel() {
        stop_.request_stop();
    }

    void
    stop() {
        cancel();
        job_ = {}; // an async future's release waits for its job
    }

    bool
    cancelled() const {
        return stop_.stop_requested();
    }

    double
    elapsed_s() const {
        return std::chrono::duration<double>(std::chrono::steady_clock::now() - started_).count();
    }

  private:
    std::future<T> job_;
    std::stop_source stop_;
    std::chrono::steady_clock::time_point started_;
};

} // namespace loupe::window
