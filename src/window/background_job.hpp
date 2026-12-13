// Work the window runs off its thread, such as a Refresh's git or a scene's
// pack build, and takes back on a later tick once it has landed.
#pragma once

#include <chrono>
#include <future>
#include <optional>
#include <stop_token>
#include <utility>

namespace loupe::window {

// One job at a time, which gets a stop token: what it runs ends when cancel()
// asks, and it lands as it ends. Destroying it cancels the job and waits for it.
//
// start(work) runs work(stop) on its own thread, cancelling and waiting for a
// job still running and dropping what it brings. take() gives what the job
// brought once it has landed, none before. running() is true from start() to
// take(); cancelled() whether cancel() was asked; elapsed_s() the seconds
// since start().
template <typename T> class BackgroundJob {
  public:
    BackgroundJob() = default;
    BackgroundJob(const BackgroundJob&) = delete;
    BackgroundJob& operator=(const BackgroundJob&) = delete;
    BackgroundJob(BackgroundJob&&) = delete;
    BackgroundJob& operator=(BackgroundJob&&) = delete;

    ~BackgroundJob() { cancel(); }

    template <typename Work>
    void
    start(Work work) {
        cancel();
        job_ = {};
        stop_ = {};
        started_ = std::chrono::steady_clock::now();
        job_ = std::async(std::launch::async,
                          [work = std::move(work), stop = stop_.get_token()]() mutable { return work(stop); });
    }

    bool
    running() const {
        return job_.valid();
    }

    std::optional<T>
    take() {
        if (!job_.valid() || job_.wait_for(std::chrono::seconds(0)) != std::future_status::ready) {
            return std::nullopt;
        }
        return job_.get();
    }

    void
    cancel() {
        stop_.request_stop();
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
