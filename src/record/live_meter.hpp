// A live stream's pace as the window sees it: the frames per second over the
// last RATE_SPAN, how long each new frame waited to its draw from the arrival
// of the first byte of the read that completed it, and the frames since a
// mark (a line sent to the board). From the bytes each read took, the
// stall limit: how long a frame may take before the stream counts as stalled.
#pragma once

#include <chrono>
#include <cstddef>
#include <deque>
#include <optional>

namespace loupe {

class LiveMeter {
  public:
    using Clock = std::chrono::steady_clock;
    // The span fps() counts frames over.
    static constexpr Clock::duration RATE_SPAN = std::chrono::seconds(2);
    // How many of the latest frames latency_ms() reads.
    static constexpr size_t LATENCY_FRAMES = 120;
    // A stall's limit before the largest frame's own transfer time is added.
    static constexpr double STALL_BASE_S = 1.0;

    // The stream holds `count` frames, drawn by `drawn` from bytes the first
    // of which arrived at `arrived`; a count no higher than the last is no news.
    void saw(int count, Clock::time_point arrived, Clock::time_point drawn);
    // A read took `bytes`, the first of which arrived at `arrived`; the next
    // saw() shares the bytes taken since the last new frame over its new frames.
    void took(size_t bytes, Clock::time_point arrived);
    // From here, since_mark() counts again from 0.
    void mark();
    int count() const;
    int since_mark() const;
    // When the newest frame was drawn; none before the first.
    std::optional<Clock::time_point> last() const;
    // The frames drawn in the RATE_SPAN before `now`, per second.
    double fps(Clock::time_point now) const;
    // The 95th percentile of the latest LATENCY_FRAMES waits, in ms; 0 before a frame.
    double latency_ms() const;
    // The stream's rate: the bytes per second that arrived in the RATE_SPAN
    // up to the newest frame, idle time between frames included, so never
    // above the link's and never across the wait for the next; none before a frame.
    std::optional<double> bytes_per_s() const;
    // The largest frame seen, in bytes: a read's bytes shared evenly over the
    // frames it completed, so a keyframe read together with smaller frames
    // counts below its own size.
    size_t largest_frame_bytes() const;
    // STALL_BASE_S plus the largest frame's bytes at bytes_per_s(): the base
    // alone before a rate is known.
    double stall_limit_s() const;
    // Whether, at `now`, the newest frame is older than stall_limit_s().
    bool stalled(Clock::time_point now) const;

  private:
    // Bytes a read took, and when its first arrived.
    struct Took {
        Clock::time_point arrived;
        size_t bytes = 0;
    };

    int count_ = 0, marked_ = 0;
    std::deque<Clock::time_point> drawn_;
    std::deque<double> waits_ms_;
    std::deque<Took> took_;
    std::optional<Clock::time_point> first_took_, newest_arrived_;
    size_t unframed_ = 0, largest_ = 0;
};

} // namespace loupe
