// A text filter sized to the panel.
#include "ui/filter_box.hpp"

#include "imgui.h"

namespace loupe::ui {

void
filter_box(ImGuiTextFilter& filter, const char* hint) {
    if (hint != nullptr) {
        ImGui::SetNextItemWidth(-1.0F);
        filter.DrawWithHint("###Filter", hint);
        return;
    }
    constexpr const char FILTER[] = "Filter";
    ImGui::SetNextItemWidth(-(ImGui::CalcTextSize(FILTER).x + ImGui::GetStyle().ItemInnerSpacing.x));
    filter.Draw(FILTER);
}

} // namespace loupe::ui
