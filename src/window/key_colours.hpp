// The editors' marks for keys and time, one look across the camera path
// overlay, the Timeline and Curves: a key, the picked key, and where the
// shown time stands (the path's marker, the playhead).
#pragma once

#include "imgui.h"

namespace loupe::window {

constexpr ImU32 KEY_COLOUR = IM_COL32(245, 245, 245, 230);
constexpr ImU32 PICKED_KEY_COLOUR = IM_COL32(80, 220, 255, 255);
constexpr ImU32 NOW_COLOUR = IM_COL32(240, 80, 80, 255);

} // namespace loupe::window
