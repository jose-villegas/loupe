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

} // namespace loupe
