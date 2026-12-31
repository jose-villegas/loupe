#include "engine/second_view.hpp"

#include <algorithm>
#include <chrono>
#include <exception>
#include <format>
#include <utility>

#include "engine/renderer.hpp"
#include "log/log.hpp"
#include "paths.hpp"
#include "scratch.hpp"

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
    small.bgr.resize(small.stride * static_cast<size_t>(small.height));
    std::vector<uint32_t> sums(small.stride);
    for (size_t y = 0; y < static_cast<size_t>(small.height); y++) {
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

SecondView::SecondView(Options options, Frames::BuiltPack built)
    : options_(std::move(options)), built_(std::move(built)) {}

SecondView::~SecondView() = default;

void
SecondView::ask(Frames::Moment moment, std::string camera, int shrink) {
    {
        const std::scoped_lock hold(lock_);
        if (failed_) {
            return;
        }
        ask_ = {.moment = std::move(moment), .camera = std::move(camera), .shrink = shrink};
    }
    if (!thread_.joinable()) {
        thread_ = std::jthread([this](const std::stop_token& stop) {
            try {
                run(stop);
            } catch (const std::exception& error) {
                fail(error.what());
            }
        });
    }
    asked_.notify_one();
}

std::optional<SecondView::Picture>
SecondView::take() {
    const std::scoped_lock hold(lock_);
    return std::exchange(picture_, std::nullopt);
}

bool
SecondView::failed() const {
    const std::scoped_lock hold(lock_);
    return failed_;
}

void
SecondView::fail(const std::string& why) {
    log::warn("no picture of what the selected camera sees: " + why);
    const std::scoped_lock hold(lock_);
    failed_ = true;
}

std::optional<SecondView::Ask>
SecondView::next(const std::stop_token& stop, std::chrono::steady_clock::duration rest) {
    std::unique_lock hold(lock_);
    asked_.wait_for(hold, stop, rest, [] { return false; });
    if (!asked_.wait(hold, stop, [this] { return ask_.has_value(); }) || stop.stop_requested()) {
        return std::nullopt;
    }
    return std::exchange(ask_, std::nullopt);
}

void
SecondView::run(const std::stop_token& stop) {
    const Scratch scratch("loupe-second-");
    std::string why;
    built_.renderer = second_copy(built_.renderer, &why);
    if (!built_.renderer) {
        fail(why);
        return;
    }
    // The shaded picture alone: nothing written but the frame autana's close writes.
    options_.render.view.clear();
    options_.record.clear();
    options_.out_video.clear();
    options_.out_bmp = utf8(scratch.path() / "frame.bmp");
    const std::unique_ptr<Frames> frames = Frames::open(options_, built_, &why);
    if (frames == nullptr || !frames->prepare_to_show(&why)) {
        fail(why);
        return;
    }
    // Rests as long as a picture took: two renderers drawing without a pause slow each other.
    std::chrono::steady_clock::duration took{};
    while (const std::optional<Ask> ask = next(stop, took)) {
        const auto began = std::chrono::steady_clock::now();
        if (!frames->show(ask->moment, ask->camera)) {
            fail(std::format("{} could not be drawn", ask->camera));
            return;
        }
        Picture picture = shrunk(frames->frame(), ask->shrink);
        took = std::chrono::steady_clock::now() - began;
        picture.camera = ask->camera;
        picture.t_ms = ask->moment.t_ms;
        picture.edited = ask->moment.edited;
        picture.shrink = ask->shrink;
        picture.draw_ms = std::chrono::duration<double, std::milli>(took).count();
        const std::scoped_lock hold(lock_);
        picture_ = std::move(picture);
    }
}

} // namespace loupe
