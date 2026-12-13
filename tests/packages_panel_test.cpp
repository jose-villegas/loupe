// Packages' listing state without a window: a listing asked for while a job
// runs lists again once that job lands, so a checkout changed mid-listing is
// not left showing the rows from before it.

#include <future>
#include <utility>

#include "checks.hpp"
#include "window/packages_panel.hpp"

namespace {

constexpr const char TEST[] = "packages_panel_test";
constexpr loupe::test::Checks check{TEST};

// A job that has already landed with no rows.
std::future<loupe::window::Listed>
landed() {
    std::promise<loupe::window::Listed> done;
    done.set_value({});
    return done.get_future();
}

bool
a_change_during_a_listing_lists_again() {
    loupe::window::Packages panel;
    bool ok = check(loupe::window::listing_due(panel), "a panel never listed asks for a listing");
    std::promise<loupe::window::Listed> running;
    loupe::window::start_listing(panel, running.get_future(), false);
    ok &= check(!loupe::window::listing_due(panel), "none starts while one runs");
    ok &= check(!loupe::window::take_listing(panel), "a job still running gives nothing");
    // A checkout changes while the listing, which read the uses before it, runs.
    panel.listed = false;
    running.set_value({});
    ok &= check(loupe::window::take_listing(panel).has_value(), "the job's rows, once it lands");
    ok &= check(loupe::window::listing_due(panel), "the change asks for another listing after it");
    loupe::window::start_listing(panel, landed(), false);
    ok &= check(loupe::window::take_listing(panel).has_value() && !loupe::window::listing_due(panel),
                "with no change during it, a listing leaves none asked for");
    return ok;
}

} // namespace

int
main() {
    return a_change_during_a_listing_lists_again() ? 0 : 1;
}
