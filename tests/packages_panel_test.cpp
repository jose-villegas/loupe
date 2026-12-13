// Packages' listing state without a window: a listing asked for while a job
// runs lists again once that job lands, so a checkout changed mid-listing is
// not left showing the rows from before it.

#include <chrono>
#include <future>
#include <optional>
#include <stop_token>
#include <thread>

#include "checks.hpp"
#include "window/packages_panel.hpp"

namespace {

constexpr const char TEST[] = "packages_panel_test";
constexpr loupe::test::Checks check{TEST};
// How long a job that was let go may take to land.
constexpr auto LANDS_WITHIN = std::chrono::seconds(10);

// A listing that lands, with no rows, once `go` is set.
auto
listing_after(std::shared_future<void> go) {
    return [go = std::move(go)](const std::stop_token&) {
        go.wait();
        return loupe::window::Listed{};
    };
}

// The panel's job, taken once it lands; none when it does not within LANDS_WITHIN.
std::optional<loupe::window::Listed>
landed(loupe::window::Packages& panel) {
    const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
    std::optional<loupe::window::Listed> got = loupe::window::take_listing(panel);
    while (!got && std::chrono::steady_clock::now() < until) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
        got = loupe::window::take_listing(panel);
    }
    return got;
}

bool
a_change_during_a_listing_lists_again() {
    loupe::window::Packages panel;
    bool ok = check(loupe::window::listing_due(panel), "a panel never listed asks for a listing");
    std::promise<void> go;
    loupe::window::start_listing(panel, listing_after(go.get_future().share()), false);
    ok &= check(!loupe::window::listing_due(panel), "none starts while one runs");
    ok &= check(!loupe::window::take_listing(panel), "a job still running gives nothing");
    // A checkout changes while the listing, which read the uses before it, runs.
    panel.listed = false;
    go.set_value();
    ok &= check(landed(panel).has_value(), "the job's rows, once it lands");
    ok &= check(loupe::window::listing_due(panel), "the change asks for another listing after it");
    std::promise<void> again;
    again.set_value();
    loupe::window::start_listing(panel, listing_after(again.get_future().share()), false);
    ok &= check(landed(panel).has_value() && !loupe::window::listing_due(panel),
                "with no change during it, a listing leaves none asked for");
    return ok;
}

} // namespace

int
main() {
    return a_change_during_a_listing_lists_again() ? 0 : 1;
}
