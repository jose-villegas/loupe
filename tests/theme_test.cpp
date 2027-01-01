// Contrast of the colours Loupe draws, after disabled text blends into its background.
#include <algorithm>
#include <cmath>
#include <format>
#include <functional>
#include <string>

#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "ui/fonts.hpp"
#include "ui/theme.hpp"
#include "window/visuals.hpp"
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
        return loupe::ui::HIDDEN;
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
        loupe::ui::curve_marks(graph);
        const auto& vertices = ImGui::GetCurrentWindow()->DC.ChildWindows.back()->DrawList->VtxBuffer;
        const bool found = std::ranges::any_of(vertices, [colour](const ImDrawVert& v) { return v.col == colour; });
        ImGui::End();
        ImGui::Render();
        return found;
    };
    check(draw(loupe::ui::KEY_COLOUR), "normal curve point");
    io.AddMousePosEvent(150, 150);
    io.AddMouseButtonEvent(0, true);
    check(draw(ImGui::GetColorU32(ImGuiCol_NavCursor)), "hovered curve point");
    io.AddMouseButtonEvent(0, false);
    io.AddMousePosEvent(110, 110);
    check(draw(loupe::ui::PICKED_KEY_COLOUR), "picked curve point");
}

// The last opaque colour the frame drew at `at`, or HIDDEN.
ImU32
drawn_at(ImVec2 at) {
    ImU32 colour = loupe::ui::HIDDEN;
    for (const auto* list : ImGui::GetDrawData()->CmdLists) {
        for (const auto& cmd : list->CmdBuffer) {
            if (!ImRect(cmd.ClipRect).Contains(at)) {
                continue;
            }
            for (unsigned i = cmd.IdxOffset; i < cmd.IdxOffset + cmd.ElemCount; i += 3) {
                const auto corner = [&](unsigned n) {
                    return list->VtxBuffer[static_cast<int>(cmd.VtxOffset + list->IdxBuffer[static_cast<int>(i + n)])];
                };
                const ImDrawVert a = corner(0), b = corner(1), c = corner(2);
                const bool opaque = (a.col & b.col & c.col & IM_COL32_A_MASK) == IM_COL32_A_MASK;
                // An empty triangle would count as holding every point.
                if (opaque && ImTriangleArea(a.pos, b.pos, c.pos) > 0
                    && ImTriangleContainsPoint(a.pos, b.pos, c.pos, at)) {
                    colour = a.col;
                }
            }
        }
    }
    return colour;
}

// Three docked panels, the left one scrolling both ways, and two tabbed in a floating window.
void
draw_panels() {
    auto& io = ImGui::GetIO();
    ImGui::NewFrame();
    ImGui::SetNextWindowPos({});
    ImGui::SetNextWindowSize(io.DisplaySize);
    ImGui::Begin("Host", nullptr, ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoBringToFrontOnFocus);
    const auto dock = ImGui::GetID("panels");
    if (ImGui::DockBuilderGetNode(dock) == nullptr) {
        ImGui::DockBuilderAddNode(dock, ImGuiDockNodeFlags_DockSpace);
        ImGui::DockBuilderSetNodeSize(dock, ImGui::GetContentRegionAvail());
        ImGuiID right = 0, left = 0;
        ImGui::DockBuilderSplitNode(dock, ImGuiDir_Left, 0.5F, &left, &right);
        const auto below = ImGui::DockBuilderSplitNode(right, ImGuiDir_Down, 0.5F, nullptr, &right);
        ImGui::DockBuilderDockWindow("Left", left);
        ImGui::DockBuilderDockWindow("Right", right);
        ImGui::DockBuilderDockWindow("Below", below);
        const auto floating = ImGui::DockBuilderAddNode();
        ImGui::DockBuilderSetNodePos(floating, {io.DisplaySize.x * 0.6F, io.DisplaySize.y * 0.1F});
        ImGui::DockBuilderSetNodeSize(floating, {io.DisplaySize.x * 0.3F, io.DisplaySize.y * 0.3F});
        ImGui::DockBuilderDockWindow("Floating", floating);
        ImGui::DockBuilderDockWindow("Tab", floating);
        ImGui::DockBuilderFinish(dock);
        ImGui::DockBuilderFinish(floating);
    }
    ImGui::DockSpace(dock);
    ImGui::End();
    for (const char* name : {"Left", "Right", "Below", "Tab", "Floating"}) {
        if (ImGui::Begin(name, nullptr, ImGuiWindowFlags_HorizontalScrollbar) && name[0] == 'L') {
            ImGui::Dummy({io.DisplaySize.x * 2, io.DisplaySize.y * 2});
        }
        ImGui::End();
    }
    loupe::ui::panel_frames();
    ImGui::Render();
}

ImRect
body(const char* name) {
    const auto* panel = ImGui::FindWindowByName(name);
    return {panel->InnerRect.Min, panel->Rect().Max};
}

void
cards(float scale) {
    auto& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.ConfigFlags |= ImGuiConfigFlags_DockingEnable;
    io.IniFilename = nullptr;
    io.DisplaySize = {600 * scale, 600 * scale};
    io.AddMousePosEvent(-FLT_MAX, -FLT_MAX);
    const auto frames = [] {
        for (int i = 0; i < 10; ++i) {
            draw_panels();
        }
    };
    frames();
    const auto bar = ImGui::GetColorU32(ImGuiCol_TitleBg);
    const auto fill = ImGui::GetColorU32(ImGuiCol_WindowBg);
    const float in = 0.5F;
    const auto* scrolling = ImGui::FindWindowByName("Left");
    check(scrolling->ScrollbarX && scrolling->ScrollbarY, "the left panel scrolls both ways");
    for (const char* name : {"Left", "Right", "Below"}) {
        ImRect box = body(name);
        const auto middle = box.GetCenter();
        box.Expand(-in);
        for (const ImVec2 corner : {box.GetTL(), box.GetTR(), box.GetBL(), box.GetBR()}) {
            check(drawn_at(corner) == bar, std::format("{}: background at a corner, scale {}", name, scale));
        }
        for (const ImVec2 edge : {ImVec2{box.Min.x, middle.y}, {box.Max.x, middle.y}, {middle.x, box.Max.y}}) {
            check(drawn_at(edge) == bar, std::format("{}: background along an edge, scale {}", name, scale));
        }
        check(drawn_at(middle) == fill, std::format("{}: the panel's fill, scale {}", name, scale));
    }
    const ImRect floating = body("Floating");
    check(drawn_at({floating.Min.x + 1.5F * scale, floating.Min.y + in}) == bar, "floating: rounded under its tabs");
    const auto* host = ImGui::FindWindowByName("Floating")->DockNode->HostWindow;
    check(drawn_at({host->Pos.x + in, host->Pos.y + host->Size.y * 0.7F}) == ImGui::GetColorU32(ImGuiCol_Border),
          "floating: keeps its border");
    check(drawn_at({floating.Max.x - in, floating.Max.y - in}) != bar, "floating: nothing outside its rounded corner");

    const ImVec2 divider{(body("Left").Max.x + body("Right").Min.x) * 0.5F, io.DisplaySize.y * 0.75F};
    check(drawn_at(divider) == bar, std::format("divider hidden at rest, scale {}", scale));
    io.AddMousePosEvent(divider.x, divider.y);
    frames();
    check(drawn_at(divider) == ImGui::GetColorU32(ImGuiCol_SeparatorHovered), "divider lit under the mouse");
    io.AddMouseButtonEvent(0, true);
    frames();
    check(drawn_at(divider) == ImGui::GetColorU32(ImGuiCol_SeparatorActive), "divider lit while dragged");
    io.AddMouseButtonEvent(0, false);
    frames();
}

struct Closable {
    bool tab = true, dialog = true;
    // Half a close button. Between frames ImGui gives the size before scaling.
    float half = 0;
};

// A docked tab and a dialog, each with a close button; `panel_frames()` runs as at the end of a tick.
void
draw_closable(Closable& open) {
    ImGui::NewFrame();
    open.half = ImGui::GetFontSize() * 0.5F;
    const auto dock = ImGui::DockSpaceOverViewport();
    ImGui::SetNextWindowDockID(dock);
    ImGui::Begin("Tab", &open.tab);
    if (open.dialog) {
        ImGui::OpenPopup("Dialog");
    }
    ImGui::SetNextWindowSize({ImGui::GetIO().DisplaySize.x * 0.5F, ImGui::GetIO().DisplaySize.y * 0.5F});
    if (ImGui::BeginPopupModal("Dialog", &open.dialog)) {
        ImGui::EndPopup();
    }
    ImGui::End();
    loupe::ui::panel_frames();
    ImGui::Render();
}

// How many vertices of `colour` the frame drew within `reach` of `at`.
int
inked(ImVec2 at, float reach, ImU32 colour) {
    int count = 0;
    for (const auto* list : ImGui::GetDrawData()->CmdLists) {
        count += static_cast<int>(std::ranges::count_if(list->VtxBuffer, [&](const ImDrawVert& v) {
            return v.col == colour && std::fabs(v.pos.x - at.x) < reach && std::fabs(v.pos.y - at.y) < reach;
        }));
    }
    return count;
}

// The close button at `at` is one icon, has rounded corners when hovered, and keeps its hit area.
void
closes(const std::string& name, ImVec2 at, float half, bool* open, const std::function<void()>& frame) {
    auto& io = ImGui::GetIO();
    const auto hovered = ImGui::GetColorU32(ImGuiCol_ButtonHovered);
    const auto frames = [&frame] {
        for (int i = 0; i < 4; ++i) {
            frame();
        }
    };
    // The lower corner: a dialog's edge, which resizes it, reaches over the upper ones.
    const ImVec2 corner{at.x - half + 0.5F, at.y + half - 0.5F};
    io.AddMousePosEvent(corner.x, corner.y);
    frames();
    check(drawn_at({corner.x + 1, at.y}) == hovered, name + ": hover fills the button");
    check(inked(at, half + 1, hovered) > 4, name + ": hover has rounded corners");
    // ImGui's two lines have eight.
    const int marks = inked(at, half, ImGui::GetColorU32(ImGuiCol_Text));
    check(marks == 4, std::format("{}: one icon's four vertices, {}", name, marks));
    io.AddMouseButtonEvent(0, true);
    frames();
    io.AddMouseButtonEvent(0, false);
    frames();
    check(!*open, name + ": a click in the corner closes it");
}

void
close_buttons(float scale) {
    auto& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.ConfigFlags |= ImGuiConfigFlags_DockingEnable;
    io.IniFilename = nullptr;
    io.DisplaySize = {600 * scale, 600 * scale};
    loupe::ui::load_fonts();
    Closable open;
    const auto frame = [&open] { draw_closable(open); };
    for (int i = 0; i < 4; ++i) {
        frame();
    }
    const auto& style = ImGui::GetStyle();
    const float half = open.half;
    const ImVec2 inset{style.FramePadding.x + half, style.FramePadding.y + half};
    const auto* window = ImGui::FindWindowByName("Dialog");
    closes(std::format("dialog, scale {}", scale),
           {window->Pos.x + window->Size.x - window->WindowBorderSize - inset.x, window->Pos.y + inset.y}, half,
           &open.dialog, frame);
    const auto* bar = ImGui::FindWindowByName("Tab")->DockNode->TabBar;
    const auto& item = bar->Tabs[0];
    closes(std::format("tab, scale {}", scale),
           {bar->BarRect.Min.x + item.Offset + item.Width - inset.x, bar->BarRect.Min.y + inset.y}, half, &open.tab,
           frame);
}

void
palette() {
    const auto& ink = ImGui::GetStyle().Colors;
    const auto panel = ink[ImGuiCol_WindowBg];
    check(panel.x == panel.y && panel.y == panel.z, "neutral surround");
    const auto picked = ImGui::ColorConvertU32ToFloat4(loupe::ui::PICKED_KEY_COLOUR);
    check(loupe::ui::PICKED_KEY_COLOUR == ImGui::GetColorU32(ImGuiCol_Text)
              && contrast(picked, ImGui::ColorConvertU32ToFloat4(loupe::ui::KEY_COLOUR)) >= 1.25F,
          "picked keys are near-white and lighter than gold keys");
    check(contrast(ImGui::ColorConvertU32ToFloat4(loupe::ui::CONTROL_OUTLINE), panel) >= 3, "off controls stand out");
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
    for (auto status : {loupe::ui::ERROR_COLOUR, loupe::ui::WARNING_COLOUR, loupe::ui::VALID_COLOUR}) {
        readable(status, ImGuiCol_WindowBg, "status");
    }
    check(contrast(ImGui::ColorConvertU32ToFloat4(loupe::ui::BLOCK_TEXT),
                   ImGui::ColorConvertU32ToFloat4(loupe::ui::BLOCK_COLOUR))
              >= 4.5F,
          "clip names");
    const auto selected = ink[ImGuiCol_Header];
    const auto hover = ImGui::ColorConvertU32ToFloat4(loupe::ui::ROW_HOVER);
    const auto both = ImGui::ColorConvertU32ToFloat4(loupe::ui::SELECTED_ROW_HOVER);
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
    for (auto component : loupe::ui::COMPONENT_COLOURS) {
        readable(ImGui::ColorConvertU32ToFloat4(component), ImGuiCol_WindowBg, "axis");
    }
    const auto& axes = ImGuizmo::GetStyle().Colors;
    check(contrast(axes[ImGuizmo::DIRECTION_Y], axes[ImGuizmo::DIRECTION_X]) >= 1.8F
              && contrast(ImGui::ColorConvertU32ToFloat4(loupe::ui::COMPONENT_COLOURS[1]),
                          ImGui::ColorConvertU32ToFloat4(loupe::ui::COMPONENT_COLOURS[0]))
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
        loupe::ui::apply_theme(scale);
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
        cards(scale);
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
        ImGui::CreateContext();
        ImPlot::CreateContext();
        loupe::ui::apply_theme(scale);
        close_buttons(scale);
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
    }
    return check.passed ? 0 : 1;
}
