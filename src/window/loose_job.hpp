// A look at the disk that nothing waits for, unlike a BackgroundJob: a dead
// network path can hold one for minutes, and the window goes on, opens another
// project or closes meanwhile. A look dropped ends by itself, unheard.
#pragma once

#include <chrono>
#include <exception>
#include <memory>
#include <mutex>
#include <optional>
#include <thread>
#include <utility>

#include "log/log.hpp"

namespace loupe::window {

// start(work) runs work() on a thread of its own, dropping the look before it;
// take() gives what it brought, once; running() is true from start() to take()
// or stop(). A look that throws is said in the log and brings T{}.
template <typename T> class LooseJob {
  public:
    template <typename Work>
    void
    start(Work work) {
        shared_ = std::make_shared<Shared>();
        started_ = std::chrono::steady_clock::now();
        std::thread([shared = shared_, work = std::move(work)] {
            T got{};
            try {
                got = work();
            } catch (const std::exception& error) {
                log::error(error.what());
            }
            const std::scoped_lock hold(shared->lock);
            shared->got = std::move(got);
        }).detach();
    }

    std::optional<T>
    take() {
        if (!shared_) {
            return std::nullopt;
        }
        std::optional<T> got;
        {
            const std::scoped_lock hold(shared_->lock);
            got = std::exchange(shared_->got, std::nullopt);
        }
        if (got) {
            shared_.reset();
        }
        return got;
    }

    bool
    running() const {
        return shared_ != nullptr;
    }

    void
    stop() {
        shared_.reset();
    }

    double
    elapsed_s() const {
        return std::chrono::duration<double>(std::chrono::steady_clock::now() - started_).count();
    }

  private:
    struct Shared {
        std::mutex lock;
        std::optional<T> got;
    };

    std::shared_ptr<Shared> shared_;
    std::chrono::steady_clock::time_point started_;
};

} // namespace loupe::window
