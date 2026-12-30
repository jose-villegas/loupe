// What a keys file's two forms share, a camera path's and a director's tracks:
// the millisecond grid their times are typed on, the ids that name their rows
// through edits and undo, a row's place in the file, and Catmull-Rom's
// neighbours for the auto tangents both build their curves with.
#pragma once

#include <algorithm>
#include <atomic>
#include <cstddef>
#include <cstdint>
#include <optional>
#include <vector>

namespace loupe::editor {

// A time typed, dragged or keyed is rounded to whole milliseconds.
constexpr float TIME_STEP_S = 1e-3F;
// Milliseconds in a second: the keys' times are seconds, play's milliseconds.
constexpr uint32_t MS_PER_S = 1000;

// An id no row has had yet this run, on any thread: a scene's files are read off the window's.
inline uint32_t
next_key_id() {
    static std::atomic<uint32_t> last = 0;
    return ++last;
}

// The place in the file of the row with `id`: its index in `saved`, the rows
// as the file holds them in order; none for a row the file does not hold.
template <class Row>
std::optional<uint32_t>
file_row(const std::vector<Row>& saved, uint32_t id) {
    const auto at = std::ranges::find(saved, id, &Row::id);
    return at == saved.end() ? std::nullopt : std::optional<uint32_t>(static_cast<uint32_t>(at - saved.begin()));
}

// The keys either side of key `i` of `count`, an end key standing in for the
// one it lacks: a Catmull-Rom tangent is (after - before) over their time apart.
struct Neighbours {
    size_t before, after;
};

constexpr Neighbours
neighbours(size_t i, size_t count) {
    return {.before = i > 0 ? i - 1 : 0, .after = std::min(count - 1, i + 1)};
}

} // namespace loupe::editor
