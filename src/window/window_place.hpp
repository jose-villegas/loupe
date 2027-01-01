// Where Loupe's window stands on the desktop, as it is remembered.
#pragma once

#include <span>

#include <nlohmann/json.hpp>

namespace loupe::window {

// In SDL's coordinates, without the title bar and borders.
struct Area {
    int x = 0, y = 0, width = 0, height = 0;
};

struct WindowPlace {
    Area area;              // when not maximised
    bool maximised = false; // over the screen `area` is on
};

NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE(Area, x, y, width, height)
NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE(WindowPlace, area, maximised)

// Whether a window at `area` can be seen and dragged on one of `screens`.
bool on_screen(const Area& area, std::span<const Area> screens);

} // namespace loupe::window
