// The one place Loupe includes autana's headers (tests/include_gate.cmake).
#pragma once

// C11's spelling of the assertion C++ calls static_assert, for autana's headers only.
#define _Static_assert static_assert // NOLINT(bugprone-reserved-identifier): C11 reserves it for this
extern "C" {
#include "render_library.h"
}
#undef _Static_assert

#include <string>

namespace loupe {
// The renderer of this thread's run; throws on a thread without one.
const render_library_t& engine();
// This thread's renderer, else the bundled one: for what needs no run, such as sampling a track.
const render_library_t& any_engine();
std::string incompatibility(const render_library_t& table);
} // namespace loupe
