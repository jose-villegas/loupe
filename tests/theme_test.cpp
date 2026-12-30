// Contrast of the colours Loupe draws, after disabled text blends into its background.
#include <algorithm>
#include <cmath>
#include <format>

#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "window/theme.hpp"
// After imgui.h, whose types it uses.
#include "ImCurveEdit.h"
#include "ImGuizmo.h"

namespace {

using namespace loupe::window;
using loupe::project::AssetKind;
loupe::test::Tally check{.test = "theme"};

float
linear(float value) {
    return value <= 0.04045F ? value / 12.92F : std::pow((value + 0.055F) / 1.055F, 2.4F);
}

float
luminance(ImVec4 colour) {
    return 0.2126F * linear(colour.x) + 0.7152F * linear(colour.y) + 0.0722F * linear(colour.z);
}

float
contrast(ImVec4 foreground, ImVec4 background) {
    const auto mix = [alpha = foreground.w](float front, float back) { return std::lerp(back, front, alpha); };
    const float ink = luminance(
        {mix(foreground.x, background.x), mix(foreground.y, background.y), mix(foreground.z, background.z), 1});
    const float paper = luminance(background);
    return (std::max(ink, paper) + 0.05F) / (std::min(ink, paper) + 0.05F);
}

void
readable(ImVec4 text, ImGuiCol surface, const char* role) {
    const auto& style = ImGui::GetStyle();
    const auto background = style.Colors[surface];
    const float normal = contrast(text, background);
    text.w *= style.DisabledAlpha;
    const float disabled = contrast(text, background);
    check(normal >= 4.5F && disabled >= 3.0F,
          std::format("{} on {}: {:.2f}, disabled {:.2f}", role, ImGui::GetStyleColorName(surface), normal, disabled));
}

// A key in the centre of ImCurveEdit's inclusive frame range.
struct OneKey final : ImCurveEdit::Delegate {
    ImVec2 low{0, 0}, high{9, 10}, point{5, 5};

    size_t
    GetCurveCount() override {
        return 1;
    }

    ImVec2&
    GetMin() override {
        return low;
    }

    ImVec2&
    GetMax() override {
        return high;
    }

    size_t
    GetPointCount(size_t) override {
        return 1;
    }

    uint32_t
    GetCurveColor(size_t) override {
        return HIDDEN;
    }

    ImVec2*
    GetPoints(size_t) override {
        return &point;
    }

    int
    EditPoint(size_t, int, ImVec2) override {
        return 0;
    }

    void
    AddPoint(size_t, ImVec2) override {}
};

void
points() {
    auto& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = {400, 400};
    OneKey key;
    const auto draw = [&key](ImU32 colour) {
        ImGui::NewFrame();
        ImGui::SetNextWindowSize({300, 300});
        ImGui::Begin("Curve");
        const auto graph = ImGui::GetID("graph");
        ImGui::SetCursorScreenPos({100, 100});
        ImCurveEdit::Edit(key, {100, 100}, graph);
        curve_marks(graph);
        const auto& vertices = ImGui::GetCurrentWindow()->DC.ChildWindows.back()->DrawList->VtxBuffer;
        const bool found = std::ranges::any_of(vertices, [colour](const ImDrawVert& v) { return v.col == colour; });
        ImGui::End();
        ImGui::Render();
        return found;
    };
    check(draw(KEY_COLOUR), "normal curve point");
    io.AddMousePosEvent(150, 150);
    io.AddMouseButtonEvent(0, true);
    check(draw(ImGui::GetColorU32(ImGuiCol_NavCursor)), "hovered curve point");
    io.AddMouseButtonEvent(0, false);
    io.AddMousePosEvent(110, 110);
    check(draw(PICKED_KEY_COLOUR), "picked curve point");
}

void
palette() {
    const auto& ink = ImGui::GetStyle().Colors;
    const auto panel = ink[ImGuiCol_WindowBg];
    check(panel.x == panel.y && panel.y == panel.z, "neutral surround");
    const auto picked = ImGui::ColorConvertU32ToFloat4(PICKED_KEY_COLOUR);
    check(PICKED_KEY_COLOUR == ImGui::GetColorU32(ImGuiCol_Text)
              && contrast(picked, ImGui::ColorConvertU32ToFloat4(KEY_COLOUR)) >= 1.25F,
          "picked keys are near-white and lighter than gold keys");
    check(contrast(ImGui::ColorConvertU32ToFloat4(CONTROL_OUTLINE), panel) >= 3, "off controls stand out");
    const auto grab = ink[ImGuiCol_SliderGrabActive];
    check(contrast(grab, ink[ImGuiCol_FrameBgActive]) >= 3 && contrast(ink[ImGuiCol_Text], grab) >= 4.5F,
          "dragged scrubber and the value over it");
    for (auto surface : {ImGuiCol_WindowBg, ImGuiCol_PopupBg, ImGuiCol_Header, ImGuiCol_HeaderHovered,
                         ImGuiCol_HeaderActive, ImGuiCol_Button, ImGuiCol_ButtonHovered, ImGuiCol_ButtonActive,
                         ImGuiCol_FrameBg, ImGuiCol_FrameBgHovered, ImGuiCol_FrameBgActive, ImGuiCol_TextSelectedBg,
                         ImGuiCol_PlotHistogram, ImGuiCol_Tab, ImGuiCol_TabSelected, ImGuiCol_TabHovered}) {
        readable(ink[ImGuiCol_Text], surface, "text");
        readable(ink[ImGuiCol_TextDisabled], surface, "hint");
    }
    for (auto surface : {ImGuiCol_WindowBg, ImGuiCol_Header, ImGuiCol_HeaderHovered, ImGuiCol_HeaderActive}) {
        for (auto kind : {AssetKind::Scene, AssetKind::Animation, AssetKind::Keys}) {
            readable(file_colour(kind), surface, loupe::project::kind_name(kind));
        }
    }
    for (auto status : {ERROR_COLOUR, WARNING_COLOUR, VALID_COLOUR}) {
        readable(status, ImGuiCol_WindowBg, "status");
    }
    check(contrast(ImGui::ColorConvertU32ToFloat4(BLOCK_TEXT), ImGui::ColorConvertU32ToFloat4(BLOCK_COLOUR)) >= 4.5F,
          "clip names");
    const auto selected = ink[ImGuiCol_Header];
    const auto hover = ImGui::ColorConvertU32ToFloat4(ROW_HOVER);
    const auto both = ImGui::ColorConvertU32ToFloat4(SELECTED_ROW_HOVER);
    check(luminance(panel) < luminance(hover) && luminance(hover) < luminance(selected)
              && luminance(selected) < luminance(both) && contrast(hover, selected) >= 1.15F
              && contrast(both, selected) >= 1.15F,
          "row hover stays quieter than selection and lightens a selected row");
    for (auto fill : {selected, hover, both}) {
        check(contrast(ink[ImGuiCol_TextDisabled], fill) >= 4.5F, "secondary row text");
    }
    for (auto fill : {selected, hover, both, panel, ink[ImGuiCol_CheckboxSelectedBg], ink[ImGuiCol_FrameBgActive]}) {
        check(contrast(ink[ImGuiCol_NavCursor], fill) >= 3 && contrast(ink[ImGuiCol_CheckMark], fill) >= 3,
              "focus, selection edge and tick");
    }
    for (auto component : COMPONENT_COLOURS) {
        readable(ImGui::ColorConvertU32ToFloat4(component), ImGuiCol_WindowBg, "axis");
    }
    const auto& axes = ImGuizmo::GetStyle().Colors;
    check(contrast(axes[ImGuizmo::DIRECTION_Y], axes[ImGuizmo::DIRECTION_X]) >= 1.8F
              && contrast(ImGui::ColorConvertU32ToFloat4(COMPONENT_COLOURS[1]),
                          ImGui::ColorConvertU32ToFloat4(COMPONENT_COLOURS[0]))
                     >= 1.8F,
          "red and green differ in lightness");
}

} // namespace

int
main() {
    for (const float scale : {1.0F, 1.5F, 2.0F}) {
        ImGui::CreateContext();
        ImPlot::CreateContext();
        auto original = ImGui::GetStyle();
        original.ScaleAllSizes(scale);
        apply_theme(scale);
        const auto& style = ImGui::GetStyle();
        check(style.FramePadding.x == style.FrameRounding, "labels start at the corner centre");
        check(style.FramePadding.y == original.FramePadding.y && style.ItemSpacing.y == original.ItemSpacing.y,
              "row height");
        check(style.FrameRounding == std::floor(7 * scale) && style.TabRounding == 8 * scale
                  && style.ChildRounding == std::floor(9 * scale) && style.PopupRounding == 10 * scale
                  && style.ScrollbarRounding == 12 * scale,
              "scaled corners");
        if (scale == 1) {
            palette();
            points();
        }
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
    }
    return check.passed ? 0 : 1;
}
