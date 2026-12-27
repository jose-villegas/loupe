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
const render_library_t& engine();
std::string incompatibility(const render_library_t& table);
} // namespace loupe
