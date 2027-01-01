// Which remembered places the window opens at (window/window_place.hpp): those
// whose title bar can be reached on a screen there now.
#include <array>
#include <string>

#include "checks.hpp"
#include "window/window_place.hpp"

int
main() {
    using loupe::window::Area;
    using loupe::window::on_screen;
    loupe::test::Tally check{.test = "window_place"};
    // A laptop's screen, and one to its left and higher up.
    constexpr std::array SCREENS = {Area{.x = 0, .y = 0, .width = 1920, .height = 1040},
                                    Area{.x = -2560, .y = -300, .width = 2560, .height = 1400}};
    constexpr int WIDTH = 1280;
    constexpr int HEIGHT = 800;
    const auto opens_at = [&](int x, int y) {
        return on_screen({.x = x, .y = y, .width = WIDTH, .height = HEIGHT}, SCREENS);
    };
    check(opens_at(100, 80), "on the first screen");
    check(opens_at(-2000, -200), "on the second");
    check(opens_at(-400, 50), "across both");
    check(opens_at(1700, 900), "partly off, its title bar in reach");
    check(!opens_at(2000, 80), "not on a screen that is gone");
    check(!opens_at(1900, 80), "not with a sliver showing");
    check(!opens_at(100, -60), "not with its title bar above the screen");
    check(!opens_at(100, 1035), "nor below it");
    check(!on_screen({.x = 100, .y = 80, .width = 0, .height = 0}, SCREENS), "not without a size");
    check(!on_screen({.x = 100, .y = 80, .width = WIDTH, .height = HEIGHT}, {}), "not where no screen is known");
    return check.passed ? 0 : 1;
}
