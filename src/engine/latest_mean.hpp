// The mean of the latest `span` values added: a fixed window that drops its
// oldest value as each new one arrives past `span`.
#pragma once

#include <cstddef>
#include <deque>

namespace loupe {

class LatestMean {
  public:
    explicit LatestMean(size_t span) : span_(span) {}

    void
    add(double value) {
        values_.push_back(value);
        sum_ += value;
        if (values_.size() > span_) {
            sum_ -= values_.front();
            values_.pop_front();
        }
    }

    // 0 before a value.
    double
    mean() const {
        return values_.empty() ? 0.0 : sum_ / static_cast<double>(values_.size());
    }

  private:
    size_t span_;
    std::deque<double> values_;
    double sum_ = 0.0;
};

} // namespace loupe
