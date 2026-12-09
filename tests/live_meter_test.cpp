// The live meter: frames per second over its span, the 95th percentile of the
// waits from bytes to draw, the frames since a mark, and the stall limit
// from the bytes each read took, on made-up times.
#include <chrono>
#include <cmath>
#include <cstddef>
#include <optional>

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

// Frames for the stall limit: each FRAME_BYTES but one LARGEST, early, out of
// the rate's span; the bytes that trickle in while the stream waits.
constexpr size_t FRAME_BYTES = 10000;
constexpr size_t LARGEST = 100000;
constexpr int LARGEST_AT = 10;
constexpr size_t TRICKLE = 50000;
// The rate the frames make, and how near the limit a stall is tried.
constexpr double RATE = FRAME_BYTES * FPS;
constexpr double NEAR_LIMIT = 0.03;

bool
near(double a, double b, double within) {
    return std::abs(a - b) <= within;
}

// A stall just under the limit is none, one just over is, and bytes that
// arrive while the stream waits leave the limit as it was.
bool
stall_limit() {
    LiveMeter meter;
    bool ok = check(meter.stall_limit_s() == LiveMeter::STALL_BASE_S && !meter.bytes_per_s(),
                    "no frame: the base limit, no rate");
    LiveMeter::Clock::time_point t{};
    for (int i = 1; i <= FRAMES; ++i) {
        t += FRAME;
        meter.took(i == LARGEST_AT ? LARGEST : FRAME_BYTES, t);
        meter.saw(i, t, t);
    }
    const std::optional<double> rate = meter.bytes_per_s();
    ok &= check(rate && near(*rate, RATE, RATE * 0.05), "the rate: the bytes of the span before the newest frame");
    ok &= check(meter.largest_frame_bytes() == LARGEST, "the largest frame's bytes");
    const double limit = LiveMeter::STALL_BASE_S + static_cast<double>(LARGEST) / rate.value_or(RATE);
    ok &= check(near(meter.stall_limit_s(), limit, 1e-9), "the limit: the base plus the largest frame at that rate");
    const auto at = [&](double s) {
        return t + std::chrono::duration_cast<LiveMeter::Clock::duration>(std::chrono::duration<double>(s));
    };
    meter.took(TRICKLE, at(limit / 2));
    ok &= check(meter.bytes_per_s() == rate, "bytes arriving during the wait leave the rate as it was");
    ok &= check(!meter.stalled(at(limit * (1 - NEAR_LIMIT))), "a stall just under the limit is none");
    ok &= check(meter.stalled(at(limit * (1 + NEAR_LIMIT))), "a stall just over the limit is one");
    return ok;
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
    ok &= stall_limit();
    return ok ? 0 : 1;
}
