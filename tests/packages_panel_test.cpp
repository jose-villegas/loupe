// Packages' listing state without a window: a listing asked for while a job
// runs lists again once that job lands, so a checkout changed mid-listing is
// not left showing the rows from before it; the selected folder stays selected
// when its row moves; and what a row offers the open project.

#include <array>
#include <chrono>
#include <filesystem>
#include <future>
#include <optional>
#include <stop_token>
#include <thread>
#include <utility>
#include <vector>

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

// Lands a listing of `folders`' rows, the bundled one's empty, in `panel`.
bool
list(loupe::window::Packages& panel, const std::vector<std::filesystem::path>& folders) {
    loupe::window::Listed rows;
    for (const std::filesystem::path& folder : folders) {
        rows.copies.emplace_back().folder = folder;
    }
    loupe::window::start_listing(panel, [rows = std::move(rows)](const std::stop_token&) { return rows; }, false);
    return landed(panel).has_value();
}

bool
the_selection_follows_its_folder() {
    loupe::window::Packages panel;
    bool ok = check(list(panel, {"", "/one", "/two"}), "three rows");
    panel.selected = 2;
    ok &= check(list(panel, {"", "/two", "/one"}) && panel.selected == 1, "a row that moves stays selected");
    ok &= check(list(panel, {"", "/one"}) && !panel.selected, "one that is gone leaves none selected");
    panel.selected = 0;
    return check(list(panel, {"", "/two"}) && panel.selected == 0, "the bundled one stays too") && ok;
}

bool
what_a_row_offers() {
    using loupe::window::ProjectAutana;
    using loupe::window::use_offer;
    using loupe::window::UseOffer;
    loupe::packages::Copy copy;
    copy.folder = "/autana";
    const ProjectAutana on_it{.tools = copy.folder, .named = {}, .asked = false};
    const ProjectAutana asked{.tools = copy.folder, .named = copy.folder, .asked = true};
    bool ok = check(use_offer(copy, std::nullopt) == UseOffer::None, "nothing without a project");
    ok &= check(use_offer(copy, on_it) == UseOffer::InUse, "in use by the project that runs it");
    ok &= check(use_offer(copy, asked) == UseOffer::Use, "Use while the project's autana waits for an answer");
    ok &= check(use_offer({}, on_it) == UseOffer::Use, "Use on the bundled row, for a project on another");
    return ok;
}

bool
its_first_size() {
    using loupe::window::first_size;
    using Size = std::array<float, 2>;
    bool ok = check(first_size(1.5F, {2000, 1200}) == Size{1290, 630}, "it opens larger on a scaled display");
    ok &= check(first_size(2, {1280, 800}) == Size{1160, 680}, "and inside a small window");
    return ok;
}

} // namespace

int
main() {
    bool ok = a_change_during_a_listing_lists_again();
    ok &= the_selection_follows_its_folder();
    ok &= what_a_row_offers();
    ok &= its_first_size();
    return ok ? 0 : 1;
}
