// A list in the Inspector: a header with its name and count that folds it
// away, a row per entry with the picked one's fields under it, and + and - at
// the foot. A long one scrolls by itself.
#pragma once

#include <cstddef>
#include <functional>
#include <optional>
#include <set>
#include <string>

namespace loupe::window {

// The lists folded away, by name.
using FoldedLists = std::set<std::string>;

struct ListEntry {
    std::string label;  // its ImGui label, cut where it does not fit
    std::string detail; // greyed, at the right
    std::string tip;
};

// A button at the foot; greyed, with why as its tooltip, where it is refused.
struct ListButton {
    const char* label;
    std::string tip, refusal;
};

struct List {
    const char* name;
    size_t count = 0;
    std::function<ListEntry(size_t)> entry;
    std::optional<size_t> picked = {};
    std::function<void()> fields = {}; // the picked entry's
    const char* empty = "Empty";       // said where there is no entry
    std::optional<ListButton> add = {}, remove = {};
};

// What was pressed this tick.
struct ListAsk {
    std::optional<size_t> clicked;
    bool add = false, remove = false;
};

ListAsk draw_list(FoldedLists& folded, const List& list);

} // namespace loupe::window
