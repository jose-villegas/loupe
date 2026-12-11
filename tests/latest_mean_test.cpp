// LatestMean: 0 before a value, the mean of every value up to its span, then of
// the latest span only, the oldest dropped as each new one arrives.
#include "checks.hpp"
#include "engine/latest_mean.hpp"

namespace {

constexpr loupe::test::Checks check{"latest_mean_test"};
constexpr size_t SPAN = 3;

} // namespace

int
main() {
    loupe::LatestMean mean(SPAN);
    bool ok = check(mean.mean() == 0.0, "0 before a value");
    mean.add(2.0);
    ok &= check(mean.mean() == 2.0, "one value is its own mean");
    mean.add(4.0);
    mean.add(6.0);
    ok &= check(mean.mean() == 4.0, "the mean of a full span");
    mean.add(14.0);
    ok &= check(mean.mean() == 8.0, "past the span, the oldest is dropped: (4 + 6 + 14) / 3");
    mean.add(1.0);
    mean.add(1.0);
    mean.add(1.0);
    ok &= check(mean.mean() == 1.0, "a span of new values leaves none of the old");
    return ok ? 0 : 1;
}
