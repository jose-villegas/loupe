#include "record/live_meter.hpp"

#include <algorithm>
#include <cmath>
#include <vector>

namespace loupe {

namespace {

// latency_ms()'s percentile.
constexpr double LATENCY_PERCENTILE = 0.95;

} // namespace

void
LiveMeter::saw(int count, Clock::time_point arrived, Clock::time_point drawn) {
    if (count <= count_) {
        return;
    }
    const double wait_ms = std::chrono::duration<double, std::milli>(drawn - arrived).count();
    largest_ = std::max(largest_, unframed_ / static_cast<size_t>(count - count_));
    unframed_ = 0;
    if (!took_.empty()) {
        newest_arrived_ = took_.back().arrived;
    }
    for (int i = count_; i < count; ++i) {
        drawn_.push_back(drawn);
        waits_ms_.push_back(wait_ms);
    }
    count_ = count;
    while (!drawn_.empty() && drawn - drawn_.front() > RATE_SPAN) {
        drawn_.pop_front();
    }
    while (waits_ms_.size() > LATENCY_FRAMES) {
        waits_ms_.pop_front();
    }
}

void
LiveMeter::mark() {
    marked_ = count_;
}

int
LiveMeter::count() const {
    return count_;
}

int
LiveMeter::since_mark() const {
    return count_ - marked_;
}

std::optional<LiveMeter::Clock::time_point>
LiveMeter::last() const {
    if (drawn_.empty()) {
        return std::nullopt;
    }
    return drawn_.back();
}

double
LiveMeter::fps(Clock::time_point now) const {
    const auto in_span = std::ranges::count_if(drawn_, [&](Clock::time_point t) { return now - t <= RATE_SPAN; });
    return static_cast<double>(in_span) / std::chrono::duration<double>(RATE_SPAN).count();
}

double
LiveMeter::latency_ms() const {
    if (waits_ms_.empty()) {
        return 0.0;
    }
    std::vector<double> sorted(waits_ms_.begin(), waits_ms_.end());
    std::ranges::sort(sorted);
    const auto at = static_cast<size_t>(std::ceil(LATENCY_PERCENTILE * static_cast<double>(sorted.size()))) - 1;
    return sorted[std::min(at, sorted.size() - 1)];
}

void
LiveMeter::took(size_t bytes, Clock::time_point arrived) {
    took_.push_back({.arrived = arrived, .bytes = bytes});
    first_took_ = first_took_.value_or(arrived);
    unframed_ += bytes;
    // Two spans: the rate's span ends at the newest frame, which may be a span behind.
    while (took_.front().arrived < arrived - (2 * RATE_SPAN)) {
        took_.pop_front();
    }
}

std::optional<double>
LiveMeter::bytes_per_s() const {
    if (!newest_arrived_ || !first_took_) {
        return std::nullopt;
    }
    const Clock::time_point end = *newest_arrived_;
    const Clock::duration span = std::min(RATE_SPAN, end - *first_took_);
    if (span <= Clock::duration::zero()) {
        return std::nullopt;
    }
    size_t bytes = 0;
    for (const Took& read : took_) {
        bytes += read.arrived > end - span && read.arrived <= end ? read.bytes : 0;
    }
    return static_cast<double>(bytes) / std::chrono::duration<double>(span).count();
}

size_t
LiveMeter::largest_frame_bytes() const {
    return largest_;
}

double
LiveMeter::stall_limit_s() const {
    const std::optional<double> rate = bytes_per_s();
    return STALL_BASE_S + (rate && *rate > 0.0 ? static_cast<double>(largest_) / *rate : 0.0);
}

bool
LiveMeter::stalled(Clock::time_point now) const {
    const std::optional<Clock::time_point> newest = last();
    return newest && std::chrono::duration<double>(now - *newest).count() > stall_limit_s();
}

} // namespace loupe
