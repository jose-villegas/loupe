// The Packages panel (Window > Packages, Ctrl+Shift+P): a row per copy of a
// package Loupe runs the tools of (packages/packages.hpp), with its commit,
// how its pack formats stand against this Loupe's, whether its tree is clean,
// the projects that use it; under it, the selected copy's details and its
// Refresh, as Unity's Package Manager. Refresh runs off the window's thread;
// the panel says it is running and, after, what it did.
#pragma once

#include <cstddef>
#include <future>
#include <optional>
#include <string>
#include <vector>

#include "packages/packages.hpp"

namespace loupe::window {

struct Packages {
    bool open = false;
    std::vector<packages::Copy> copies;
    bool listed = false;                 // `copies` is current; false lists them again
    std::future<std::string> refreshing; // valid while a Refresh runs: its refusal, empty when it moved
    std::string refreshed;               // what the last Refresh did, or why it did not
    std::optional<size_t> selected;      // the row the details show; none picks the open project's
    bool refresh = false;                // Refresh was pressed on the selected row this tick
};

// The panel's contents, inside its window.
void draw_packages(Packages& panel);

} // namespace loupe::window
