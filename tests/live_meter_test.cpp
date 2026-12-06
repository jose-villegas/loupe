// The live meter: frames per second over its span, the 95th percentile of the
// waits from bytes to draw, and the frames since a mark, on made-up times.
#include <chrono>
#include <cmath>

#include "checks.hpp"
#include "record/live_meter.hpp"

namespace {

using loupe::LiveMeter;
using std::chrono::milliseconds;

constexpr loupe::test::Checks check{"live_meter_test"};
// A board's pace, and the wait each frame's bytes had before its draw.
constexpr int FPS = 30;
constexpr milliseconds FRAME{1000 / FPS};
constexpr milliseconds WAIT{12};
// The one slow frame, below the 95th percentile of 100.
constexpr milliseconds SLOW{400};
constexpr int FRAMES = 100;

bool
near(double a, double b, double within) {
    return std::abs(a - b) <= within;
}

} // namespace

int
main() {
    LiveMeter meter;
    bool ok = check(meter.fps(LiveMeter::Clock::now()) == 0.0 && meter.latency_ms() == 0.0 && !meter.last(),
                    "nothing seen: no rate, no latency, no last frame");
    const LiveMeter::Clock::time_point start{};
    LiveMeter::Clock::time_point t = start;
    for (int i = 1; i <= FRAMES; ++i) {
        t += FRAME;
        meter.saw(i, t - (i == FRAMES / 2 ? SLOW : WAIT), t);
    }
    ok &= check(meter.count() == FRAMES && meter.last() == t, "every frame counted, the last drawn at its time");
    ok &= check(near(meter.fps(t), FPS, 1.0), "frames per second over the span: the board's pace");
    ok &= check(near(meter.latency_ms(), static_cast<double>(WAIT.count()), 0.5),
                "the 95th percentile wait leaves one slow frame out");
    meter.saw(FRAMES, t, t + SLOW);
    ok &= check(meter.count() == FRAMES, "the same count again is no news");
    ok &= check(meter.fps(t + LiveMeter::RATE_SPAN + FRAME) == 0.0, "no frame in the last span: no rate");

    meter.mark();
    ok &= check(meter.since_mark() == 0, "a mark counts from 0");
    meter.saw(FRAMES + 3, t, t + FRAME);
    ok &= check(meter.since_mark() == 3, "three frames in one take count three since the mark");
    return ok ? 0 : 1;
}
