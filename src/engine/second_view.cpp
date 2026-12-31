#include "engine/second_view.hpp"

#include <chrono>
#include <exception>
#include <format>
#include <utility>

#include "engine/renderer.hpp"
#include "log/log.hpp"
#include "paths.hpp"
#include "scratch.hpp"

namespace loupe {

SecondView::SecondView(Options options, Frames::BuiltPack built)
    : options_(std::move(options)), built_(std::move(built)) {}

SecondView::~SecondView() = default;

void
SecondView::ask(Frames::Moment moment, std::string camera) {
    {
        const std::scoped_lock hold(lock_);
        if (failed_) {
            return;
        }
        ask_ = {.moment = std::move(moment), .camera = std::move(camera)};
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
SecondView::next(const std::stop_token& stop) {
    std::unique_lock hold(lock_);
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
    while (const std::optional<Ask> ask = next(stop)) {
        const auto began = std::chrono::steady_clock::now();
        if (!frames->show(ask->moment, ask->camera)) {
            fail(std::format("{} could not be drawn", ask->camera));
            return;
        }
        const Frame drawn = frames->frame();
        Picture picture{
            .bgr = {drawn.bgr.begin(), drawn.bgr.end()},
            .width = drawn.width,
            .height = drawn.height,
            .stride = drawn.stride,
            .camera = ask->camera,
            .t_ms = ask->moment.t_ms,
            .edited = ask->moment.edited,
            .draw_ms = std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - began).count()};
        const std::scoped_lock hold(lock_);
        picture_ = std::move(picture);
    }
}

} // namespace loupe
