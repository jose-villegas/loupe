#include "window/window_place.hpp"

#include <algorithm>

namespace loupe::window {

namespace {

// How much of the window's top must be on a screen: enough to take its title bar by.
constexpr int GRIP_WIDTH = 100;
constexpr int GRIP_HEIGHT = 20;

} // namespace

bool
on_screen(const Area& area, std::span<const Area> screens) {
    if (area.width < GRIP_WIDTH || area.height < GRIP_HEIGHT) {
        return false;
    }
    return std::ranges::any_of(screens, [&area](const Area& screen) {
        const int across = std::min(area.x + area.width, screen.x + screen.width) - std::max(area.x, screen.x);
        return across >= GRIP_WIDTH && area.y >= screen.y && area.y + GRIP_HEIGHT <= screen.y + screen.height;
    });
}

} // namespace loupe::window
