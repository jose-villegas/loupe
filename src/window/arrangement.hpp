// How the panels stand, as text ImGui reads back: kept while no project is on
// screen, and between runs.
#pragma once

#include <map>
#include <string>

#include <nlohmann/json.hpp>

#include "imgui.h"

namespace loupe::window {

// The default layout's nodes, 0 for one that is gone: the left column over its
// two homes, `rest` beside it, and `upper` over the bottom.
struct DockNodes {
    ImGuiID dock = 0;
    ImGuiID column = 0, left = 0, left_below = 0;
    ImGuiID rest = 0, upper = 0, bottom = 0, right = 0, below_viewport = 0;
};

struct Arrangement {
    // One panel: whether it is open, whether it goes to its home once open,
    // and ImGui's settings of its window.
    struct Stand {
        bool open = false, homeward = true;
        std::string window;

        bool
        docked() const {
            return window.find("DockId=") != std::string::npos;
        }
    };

    std::map<std::string, Stand> panels; // by name
    std::string docking;                 // ImGui's settings of the dock nodes
    DockNodes nodes;                     // no dock before it was first laid out
};

NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE(DockNodes, dock, column, left, left_below, rest, upper, bottom, right,
                                   below_viewport)
NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE(Arrangement::Stand, open, homeward, window)
NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE(Arrangement, panels, docking, nodes)

// Fills in the windows of `arrangement`'s panels and its docking as ImGui has them now.
void read_windows(Arrangement& arrangement);
// Has ImGui stand them so again.
void put_windows(const Arrangement& arrangement);

} // namespace loupe::window
