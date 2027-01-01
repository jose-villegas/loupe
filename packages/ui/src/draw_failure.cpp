// A failure's visible line and tooltip.
#include "ui/draw_failure.hpp"

#include "ui/theme.hpp"

namespace loupe::ui {

namespace {

constexpr float TOOLTIP_WRAP_LINES = 40.0F;

} // namespace

void
draw_failure(const std::string& line, const std::string& more, bool highlight) {
    ImGui::PushStyleColor(ImGuiCol_Text, highlight ? ERROR_COLOUR : ImGui::GetStyleColorVec4(ImGuiCol_Text));
    ImGui::TextWrapped("%s", line.c_str());
    ImGui::PopStyleColor();
    if (!more.empty() && ImGui::BeginItemTooltip()) {
        ImGui::PushTextWrapPos(ImGui::GetFontSize() * TOOLTIP_WRAP_LINES);
        ImGui::TextUnformatted(more.c_str());
        ImGui::PopTextWrapPos();
        ImGui::EndTooltip();
    }
}

} // namespace loupe::ui
