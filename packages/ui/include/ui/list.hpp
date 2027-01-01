// A list in the Inspector: a header with its name and count that folds it
// away, a row per entry, and + and - at the foot. An entry with fields is a
// panel its row opens and closes. A long list scrolls by itself.
#pragma once

#include <cstddef>
#include <functional>
#include <optional>
#include <set>
#include <string>

#include "window/expander.hpp"

namespace loupe::window {

// The lists folded away, by name.
using FoldedLists = std::set<std::string>;

using ListEntry = RowText;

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
    // An entry's fields, true when one was worked on, and whether they show. Without them a row is only a row.
    std::function<bool(size_t)> fields = {}, open = {};
    const char* empty = "Empty"; // said where there is no entry
    std::optional<ListButton> add = {}, remove = {};
};

// What was pressed this tick.
struct ListAsk {
    std::optional<size_t> clicked;
    bool add = false, remove = false;
};

ListAsk draw_list(FoldedLists& folded, const List& list);

} // namespace loupe::window
