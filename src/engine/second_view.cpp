#include "engine/second_view.hpp"

#include <algorithm>
#include <atomic>
#include <chrono>
#include <condition_variable>
#include <exception>
#include <format>
#include <list>
#include <mutex>
#include <stop_token>
#include <utility>

#include "engine/renderer.hpp"
#include "log/log.hpp"
#include "paths.hpp"

namespace loupe {

namespace {

constexpr int BGR_BYTES = 3;

// `drawn` with each `by` by `by` square as its mean; what is left over at the right and top is cut off.
SecondView::Picture
shrunk(const Frame& drawn, int by) {
    by = std::clamp(by, 1, std::max(1, std::min(drawn.width, drawn.height)));
    const auto step = static_cast<size_t>(by);
    SecondView::Picture small;
    small.width = drawn.width / by;
    small.height = drawn.height / by;
    small.stride = static_cast<size_t>(small.width) * BGR_BYTES;
    const auto rows = static_cast<size_t>(small.height);
    small.bgr.resize(small.stride * rows);
    std::vector<uint32_t> sums(small.stride);
    for (size_t y = 0; y < rows; y++) {
        std::ranges::fill(sums, 0U);
        for (size_t row = 0; row < step; row++) {
            const uint8_t* from = drawn.bgr.data() + ((y * step + row) * drawn.stride);
            for (size_t x = 0; x < sums.size(); x += BGR_BYTES) {
                for (size_t col = 0; col < step; col++, from += BGR_BYTES) {
                    sums[x] += from[0];
                    sums[x + 1] += from[1];
                    sums[x + 2] += from[2];
                }
            }
        }
        for (size_t x = 0; x < sums.size(); x++) {
            small.bgr[(y * small.stride) + x] = static_cast<uint8_t>(sums[x] / (step * step));
        }
    }
    return small;
}

} // namespace

struct SecondView::Worker {
    struct Ask {
        Frames::Moment moment;
        std::string camera;
        int shrink = 1;
    };

    // The thread's alone.
    Options options;
    Frames::BuiltPack built;

    std::mutex lock; // of the four below
    std::condition_variable_any asked;
    std::optional<Ask> ask;
    std::optional<Picture> picture;
    bool failed = false;

    std::atomic<bool> ended = false;

    void run(const std::stop_token& stop);
    void draw(const std::stop_token& stop);
    // The newest ask, once `rest` has passed; none when stopped.
    std::optional<Ask> next(const std::stop_token& stop, std::chrono::steady_clock::duration rest);
    // Says why in the log, unless the view is gone already.
    void fail(const std::stop_token& stop, const std::string& why);
};

namespace {

// A destroyed view's thread, and the flag it sets last.
struct Ending {
    std::shared_ptr<const std::atomic<bool>> ended;
    std::jthread thread;
};

std::list<Ending> ending;

} // namespace

SecondView::SecondView(Options options, Frames::BuiltPack built) : worker_(std::make_shared<Worker>()) {
    worker_->options = std::move(options);
    worker_->built = std::move(built);
}

SecondView::~SecondView() {
    std::erase_if(ending, [](const Ending& each) { return each.ended->load(); });
    if (thread_.joinable()) {
        thread_.request_stop();
        ending.push_back({.ended = {worker_, &worker_->ended}, .thread = std::move(thread_)});
    }
}

void
SecondView::wait_for_ended() {
    ending.clear();
}

void
SecondView::ask(Frames::Moment moment, std::string camera, int shrink) {
    {
        const std::scoped_lock hold(worker_->lock);
        if (worker_->failed) {
            return;
        }
        worker_->ask = {.moment = std::move(moment), .camera = std::move(camera), .shrink = shrink};
    }
    if (!thread_.joinable()) {
        thread_ = std::jthread([worker = worker_](const std::stop_token& stop) { worker->run(stop); });
    }
    worker_->asked.notify_one();
}

std::optional<SecondView::Picture>
SecondView::take() {
    const std::scoped_lock hold(worker_->lock);
    return std::exchange(worker_->picture, std::nullopt);
}

bool
SecondView::failed() const {
    const std::scoped_lock hold(worker_->lock);
    return worker_->failed;
}

void
SecondView::Worker::fail(const std::stop_token& stop, const std::string& why) {
    if (!stop.stop_requested()) {
        log::warn("no picture of what the selected camera sees: " + why);
    }
    const std::scoped_lock hold(lock);
    failed = true;
}

std::optional<SecondView::Worker::Ask>
SecondView::Worker::next(const std::stop_token& stop, std::chrono::steady_clock::duration rest) {
    std::unique_lock hold(lock);
    asked.wait_for(hold, stop, rest, [] { return false; });
    if (!asked.wait(hold, stop, [this] { return ask.has_value(); }) || stop.stop_requested()) {
        return std::nullopt;
    }
    return std::exchange(ask, std::nullopt);
}

void
SecondView::Worker::run(const std::stop_token& stop) {
    try {
        draw(stop);
    } catch (const std::exception& error) {
        fail(stop, error.what());
    }
    built = {}; // the copy's file goes here, not with whoever lets go of the worker last
    ended = true;
}

void
SecondView::Worker::draw(const std::stop_token& stop) {
    std::string why;
    built.renderer = second_copy(built.renderer, &why);
    if (!built.renderer) {
        fail(stop, why);
        return;
    }
    if (stop.stop_requested()) {
        return;
    }
    // The shaded picture alone: nothing written but the frame autana's close writes.
    options.render.view.clear();
    options.record.clear();
    options.out_video.clear();
    options.out_bmp = utf8(renderer_file(built.renderer).parent_path() / "frame.bmp");
    const std::unique_ptr<Frames> frames = Frames::open(options, built, &why);
    if (frames == nullptr || !frames->prepare_to_show(&why)) {
        fail(stop, why);
        return;
    }
    // Rests as long as a picture took: two renderers drawing without a pause slow each other.
    std::chrono::steady_clock::duration took{};
    while (const std::optional<Ask> now = next(stop, took)) {
        const auto began = std::chrono::steady_clock::now();
        if (!frames->show(now->moment, now->camera)) {
            fail(stop, std::format("{} could not be drawn", now->camera));
            return;
        }
        Picture small = shrunk(frames->frame(), now->shrink);
        took = std::chrono::steady_clock::now() - began;
        small.camera = now->camera;
        small.t_ms = now->moment.t_ms;
        small.edited = now->moment.edited;
        small.shrink = now->shrink;
        small.draw_ms = std::chrono::duration<double, std::milli>(took).count();
        const std::scoped_lock hold(lock);
        picture = std::move(small);
    }
}

} // namespace loupe
