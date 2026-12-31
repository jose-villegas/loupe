// Which remembered places the window opens at (window/window_place.hpp): those
// whose title bar can be reached on a screen there now.
#include <array>
#include <string>

#include "checks.hpp"
#include "window/window_place.hpp"

int
main() {
    using loupe::window::Area;
    loupe::test::Tally check{.test = "window_place"};
    // A laptop's screen, and one to its left and higher up.
    constexpr std::array SCREENS = {Area{.x = 0, .y = 0, .width = 1920, .height = 1040},
                                    Area{.x = -2560, .y = -300, .width = 2560, .height = 1400}};
    const auto opens = [&](const Area& area) { return on_screen(area, SCREENS); };
    check(opens({.x = 100, .y = 80, .width = 1280, .height = 800}), "on the first screen");
    check(opens({.x = -2000, .y = -200, .width = 1280, .height = 800}), "on the second");
    check(opens({.x = -400, .y = 50, .width = 1280, .height = 800}), "across both");
    check(opens({.x = 1700, .y = 900, .width = 1280, .height = 800}), "partly off, its title bar in reach");
    check(!opens({.x = 2000, .y = 80, .width = 1280, .height = 800}), "not on a screen that is gone");
    check(!opens({.x = 1900, .y = 80, .width = 1280, .height = 800}), "not with a sliver showing");
    check(!opens({.x = 100, .y = -60, .width = 1280, .height = 800}), "not with its title bar above the screen");
    check(!opens({.x = 100, .y = 1035, .width = 1280, .height = 800}), "nor below it");
    check(!opens({.x = 100, .y = 80, .width = 0, .height = 0}), "not without a size");
    check(!loupe::window::on_screen({.x = 100, .y = 80, .width = 1280, .height = 800}, {}),
          "not where no screen is known");
    return check.passed ? 0 : 1;
}
