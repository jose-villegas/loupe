// Loupe's dark theme. The frame around the render stays neutral.
#include "window/theme.hpp"

#include <algorithm>
#include <cmath>
#include <format>
#include <span>

#include "imgui_internal.h"
#include "implot.h"
#include "window/icons.hpp"
// After imgui.h, whose types it uses.
#include "ImGuizmo.h"

namespace loupe::window {

namespace {

constexpr ImU32 TEXT = IM_COL32(240, 239, 237, 255);
constexpr ImU32 SECONDARY = IM_COL32(195, 195, 195, 255);
constexpr ImU32 PANEL = IM_COL32(22, 22, 22, 255);
constexpr ImU32 BAR = IM_COL32(12, 12, 12, 255);
constexpr ImU32 FIELD = IM_COL32(13, 13, 13, 255);
constexpr ImU32 EDGE = IM_COL32(48, 48, 48, 255);
constexpr ImU32 SELECTED = IM_COL32(47, 47, 47, 255);
constexpr ImU32 HOVER = IM_COL32(70, 70, 70, 255);
constexpr ImU32 ACTIVE = IM_COL32(94, 60, 44, 255);
constexpr ImU32 ACCENT = IM_COL32(246, 184, 140, 255);
constexpr ImU32 MINT = IM_COL32(152, 223, 204, 255);
constexpr ImU32 ANIMATION = IM_COL32(205, 184, 255, 255);
constexpr ImU32 GRIP = IM_COL32(133, 133, 133, 255);
constexpr float STROKE = 2.0F;

ImVec4
rgba(ImU32 colour) {
    return ImGui::ColorConvertU32ToFloat4(colour);
}

void
controls(ImGuiStyle& style) {
    auto& ink = style.Colors;
    ink[ImGuiCol_Text] = rgba(TEXT);
    ink[ImGuiCol_TextDisabled] = rgba(SECONDARY);
    ink[ImGuiCol_WindowBg] = rgba(PANEL);
    ink[ImGuiCol_ChildBg] = rgba(HIDDEN);
    ink[ImGuiCol_PopupBg] = rgba(IM_COL32(39, 39, 39, 255));
    ink[ImGuiCol_Border] = rgba(IM_COL32(79, 79, 79, 255));
    ink[ImGuiCol_BorderShadow] = rgba(HIDDEN);
    ink[ImGuiCol_FrameBg] = rgba(FIELD);
    ink[ImGuiCol_FrameBgHovered] = rgba(HOVER);
    ink[ImGuiCol_FrameBgActive] = rgba(IM_COL32(28, 28, 28, 255));
    ink[ImGuiCol_TitleBg] = ink[ImGuiCol_TitleBgActive] = ink[ImGuiCol_TitleBgCollapsed] = rgba(BAR);
    ink[ImGuiCol_MenuBarBg] = rgba(IM_COL32(17, 17, 17, 255));
    ink[ImGuiCol_ScrollbarBg] = rgba(ROW_COLOUR);
    ink[ImGuiCol_ScrollbarGrab] = rgba(IM_COL32(85, 85, 85, 255));
    ink[ImGuiCol_ScrollbarGrabHovered] = rgba(GRIP);
    ink[ImGuiCol_ScrollbarGrabActive] = rgba(ACCENT);
    ink[ImGuiCol_CheckMark] = rgba(ACCENT);
    ink[ImGuiCol_CheckboxSelectedBg] = rgba(SELECTED);
    ink[ImGuiCol_SliderGrab] = ink[ImGuiCol_ScrollbarGrab];
    ink[ImGuiCol_SliderGrabActive] = rgba(IM_COL32(106, 106, 106, 255));
    ink[ImGuiCol_Button] = rgba(EDGE);
    ink[ImGuiCol_ButtonHovered] = rgba(HOVER);
    ink[ImGuiCol_ButtonActive] = rgba(ACTIVE);
    ink[ImGuiCol_Header] = rgba(SELECTED);
    ink[ImGuiCol_HeaderHovered] = rgba(HOVER);
    ink[ImGuiCol_HeaderActive] = rgba(ACTIVE);
    ink[ImGuiCol_Separator] = rgba(IM_COL32(9, 9, 9, 255));
    ink[ImGuiCol_ResizeGrip] = rgba(EDGE);
    ink[ImGuiCol_SeparatorHovered] = ink[ImGuiCol_ResizeGripHovered] = rgba(GRIP);
    ink[ImGuiCol_SeparatorActive] = ink[ImGuiCol_ResizeGripActive] = rgba(ACCENT);
    ink[ImGuiCol_InputTextCursor] = rgba(ACCENT);
}

void
docks(ImGuiStyle& style) {
    // Each tab has its own x.
    style.DockingNodeHasCloseButton = false;
    auto& ink = style.Colors;
    ink[ImGuiCol_TabHovered] = rgba(HOVER);
    ink[ImGuiCol_Tab] = ink[ImGuiCol_TabDimmed] = rgba(BAR);
    ink[ImGuiCol_TabSelected] = rgba(SELECTED);
    ink[ImGuiCol_TabSelectedOverline] = rgba(ACCENT);
    ink[ImGuiCol_TabDimmedSelected] = rgba(PANEL);
    ink[ImGuiCol_TabDimmedSelectedOverline] = rgba(HIDDEN);
    ink[ImGuiCol_DockingPreview] = rgba(ACCENT);
    ink[ImGuiCol_DockingPreview].w = 0.5F;
    ink[ImGuiCol_DockingEmptyBg] = rgba(BAR);
    ink[ImGuiCol_PlotLines] = rgba(KEY_COLOUR);
    ink[ImGuiCol_PlotLinesHovered] = rgba(ACCENT);
    ink[ImGuiCol_PlotHistogram] = rgba(ACTIVE);
    ink[ImGuiCol_PlotHistogramHovered] = rgba(SELECTED);
    ink[ImGuiCol_TableHeaderBg] = ink[ImGuiCol_TableBorderStrong] = rgba(BAR);
    ink[ImGuiCol_TableBorderLight] = rgba(EDGE);
    ink[ImGuiCol_TableRowBg] = rgba(HIDDEN);
    ink[ImGuiCol_TableRowBgAlt] = rgba(IM_COL32(255, 255, 255, 15));
    ink[ImGuiCol_TextLink] = rgba(ACCENT);
    ink[ImGuiCol_TextSelectedBg] = rgba(ACTIVE);
    ink[ImGuiCol_TreeLines] = rgba(EDGE);
    ink[ImGuiCol_DragDropTarget] = rgba(ACCENT);
    ink[ImGuiCol_DragDropTargetBg] = rgba(ACCENT);
    ink[ImGuiCol_DragDropTargetBg].w = 0.15F;
    ink[ImGuiCol_UnsavedMarker] = ink[ImGuiCol_NavCursor] = ink[ImGuiCol_NavWindowingHighlight] = rgba(ACCENT);
    ink[ImGuiCol_NavWindowingDimBg] = rgba(IM_COL32(0, 0, 0, 51));
    ink[ImGuiCol_ModalWindowDimBg] = rgba(IM_COL32(0, 0, 0, 89));
}

} // namespace

const ImVec4 ERROR_COLOUR = rgba(IM_COL32(255, 173, 168, 255));
const ImVec4 WARNING_COLOUR = rgba(IM_COL32(255, 214, 143, 255));
const ImVec4 VALID_COLOUR = rgba(MINT);
const ImVec4 INFO_COLOUR = rgba(IM_COL32(139, 184, 255, 255));
const ImU32 HIDDEN = IM_COL32(0, 0, 0, 0);
const ImU32 KEY_COLOUR = IM_COL32(246, 206, 132, 255);
const ImU32 PICKED_KEY_COLOUR = TEXT;
const ImU32 MARKER_RIM = PANEL;
const ImU32 NOW_COLOUR = IM_COL32(255, 177, 138, 255);
const ImU32 CURVE_COLOUR = ANIMATION;
const ImU32 BLOCK_COLOUR = IM_COL32(66, 56, 91, 255);
const ImU32 BLOCK_TEXT = IM_COL32(227, 213, 255, 255);
const ImU32 ROW_COLOUR = IM_COL32(16, 16, 16, 255);
const ImU32 SELECTED_ROW_COLOUR = SELECTED;
const ImU32 ROW_HOVER = IM_COL32(35, 35, 35, 255);
const ImU32 SELECTED_ROW_HOVER = IM_COL32(59, 59, 59, 255);
const ImU32 MARK = TEXT;
const ImU32 SELECTED_MARK = ACCENT;
const ImU32 MARK_DISC = IM_COL32(22, 22, 22, 120);
const ImU32 ZOOM_GRIP = GRIP;
const ImU32 ZOOM_ACTIVE = ACCENT;
const ImU32 CONTROL_OUTLINE = IM_COL32(112, 112, 112, 255);
// x, y, z, w. Green is lighter than red on both the graph and the handles.
const std::array<ImU32, 4> COMPONENT_COLOURS = {IM_COL32(255, 128, 128, 255), IM_COL32(161, 242, 181, 255),
                                                IM_COL32(139, 184, 255, 255), TEXT};

bool
accent_button(const char* label) {
    ImGui::PushStyleColor(ImGuiCol_Button, ACCENT);
    ImGui::PushStyleColor(ImGuiCol_ButtonHovered, IM_COL32(255, 202, 166, 255));
    ImGui::PushStyleColor(ImGuiCol_ButtonActive, NOW_COLOUR);
    ImGui::PushStyleColor(ImGuiCol_Text, FIELD);
    const bool pressed = ImGui::Button(label); // manual: data
    ImGui::PopStyleColor(4);
    return pressed;
}

bool
tool_button(const char* label, const char* glyph, bool active, const char* tip, float width) {
    ImGui::PushStyleColor(ImGuiCol_Button, active ? ACTIVE : FIELD);
    if (active) {
        ImGui::PushStyleColor(ImGuiCol_Text, ACCENT);
    }
    const float side = ImGui::GetFrameHeight();
    const auto id = std::format("{}###{}", glyph, label);
    // manual: data, the tool's icon and stable name
    const bool clicked = ImGui::Button(id.c_str(), {width > 0 ? width : side, side});
    ImGui::PopStyleColor(active ? 2 : 1);
    if (ImGui::IsItemHovered(ImGuiHoveredFlags_ForTooltip | ImGuiHoveredFlags_AllowWhenDisabled)) {
        ImGui::SetTooltip("%s", tip ? tip : label);
    }
    return clicked;
}

void
apply_theme(float scale) {
    auto& style = ImGui::GetStyle();
    controls(style);
    docks(style);
    style.DisabledAlpha = 0.68F;
    style.WindowRounding = 11;
    style.ChildRounding = 9;
    style.FrameRounding = style.MenuItemRounding = style.SelectableRounding = 7;
    style.FramePadding.x = style.FrameRounding;
    style.PopupRounding = 10;
    style.ScrollbarRounding = 12;
    // Clear of the outline of a panel's card.
    style.ScrollbarPadding = 3;
    style.GrabRounding = style.TabRounding = 8;
    style.TabBarBorderSize = 0;
    style.TabBarOverlineSize = STROKE;
    style.ScaleAllSizes(scale);
    style.FontScaleDpi = scale;

    auto& axes = ImGuizmo::GetStyle().Colors;
    axes[ImGuizmo::DIRECTION_X] = rgba(IM_COL32(182, 38, 38, 255));
    axes[ImGuizmo::DIRECTION_Y] = rgba(IM_COL32(24, 182, 64, 255));
    axes[ImGuizmo::DIRECTION_Z] = rgba(IM_COL32(8, 18, 164, 255));
    axes[ImGuizmo::SELECTION] = rgba(ACCENT);
    auto& plot = ImPlot::GetStyle();
    const ImU32 lines[] = {MINT, ANIMATION, KEY_COLOUR, ACCENT};
    plot.Colormap = ImPlot::AddColormap("Loupe", lines, IM_ARRAYSIZE(lines));
    plot.Colors[ImPlotCol_Selection] = rgba(ACCENT);
}

static void
outline() {
    ImGui::PushStyleVar(ImGuiStyleVar_FrameBorderSize, ImGui::GetStyle().FontScaleDpi);
    ImGui::PushStyleColor(ImGuiCol_Border, CONTROL_OUTLINE);
}

bool
checkbox(const char* label, bool* value) {
    outline();
    // manual: data, the caller's label
    const bool changed = ImGui::Checkbox(label, value);
    ImGui::PopStyleColor();
    ImGui::PopStyleVar();
    return changed;
}

bool
radio_button(const char* label, int* value, int choice) {
    outline();
    // manual: data, the caller's label
    const bool changed = ImGui::RadioButton(label, value, choice);
    ImGui::PopStyleColor();
    ImGui::PopStyleVar();
    return changed;
}

ImVec4
file_colour(project::AssetKind kind) {
    switch (kind) {
        case project::AssetKind::Scene: return rgba(MINT);
        case project::AssetKind::Animation: return rgba(ANIMATION);
        case project::AssetKind::Keys: return rgba(KEY_COLOUR);
        case project::AssetKind::Other: return rgba(SECONDARY);
        default: return ImGui::GetStyleColorVec4(ImGuiCol_Text);
    }
}

// Unframed tree rows have square corners. Paint a rounded fill under the label.
void
begin_tree_row(bool selected) {
    const ImVec2 at = ImGui::GetCursorScreenPos();
    const ImVec2 end(at.x + ImGui::GetContentRegionAvail().x, at.y + ImGui::GetTextLineHeight());
    const bool hovered = ImGui::IsMouseHoveringRect(at, end) && ImGui::IsWindowHovered();
    if (selected || hovered) {
        const auto fill = hovered ? (selected ? SELECTED_ROW_HOVER : ROW_HOVER) : SELECTED;
        ImGui::GetWindowDrawList()->AddRectFilled(at, end, fill, ImGui::GetStyle().SelectableRounding);
    }
    ImGui::PushStyleColor(ImGuiCol_HeaderHovered, HIDDEN);
    ImGui::PushStyleColor(ImGuiCol_HeaderActive, HIDDEN);
}

float
playhead_width() {
    return STROKE * ImGui::GetStyle().FontScaleDpi;
}

static void
selection_edge() {
    const ImVec2 at = ImGui::GetItemRectMin();
    const float width = STROKE * ImGui::GetStyle().FontScaleDpi;
    const float inset = width * 0.5F;
    ImGui::GetWindowDrawList()->AddRectFilled({at.x, at.y + width}, {at.x + width, ImGui::GetItemRectMax().y - width},
                                              ACCENT, inset);
}

void
end_tree_row(bool selected) {
    ImGui::PopStyleColor(2);
    if (selected) {
        selection_edge();
    }
}

bool
selectable_row(const char* label, bool selected, ImVec2 size) {
    // Selectable extends its fill into half the gap between items.
    const auto& style = ImGui::GetStyle();
    const float inset = style.SelectableRounding - style.ItemSpacing.x * 0.5F;
    const float width = size.x > 0 ? size.x : ImGui::GetContentRegionAvail().x;
    const float slack = width - ImGui::CalcTextSize(label, nullptr, true).x;
    ImGui::PushStyleVar(ImGuiStyleVar_SelectableTextAlign, {slack > inset ? inset / slack : 0.0F, 0.5F});
    ImGui::PushStyleColor(ImGuiCol_HeaderHovered, selected ? SELECTED_ROW_HOVER : ROW_HOVER);
    // manual: data, the object's or track's name
    const bool clicked = ImGui::Selectable(label, selected, ImGuiSelectableFlags_None, size);
    ImGui::PopStyleColor();
    ImGui::PopStyleVar();
    if (selected) {
        selection_edge();
    }
    return clicked;
}

// Docking draws a panel square. Paint the background over what lies outside its rounded card, then the outline.
static void
card(const ImGuiWindow& panel) {
    const auto& style = ImGui::GetStyle();
    const auto& host = *panel.DockNode->HostWindow;
    const bool floating = host.RootWindow == &host;
    auto inside = host.Rect();
    inside.Expand(-host.WindowBorderSize);
    ImRect box(panel.InnerRect.Min, panel.Rect().Max);
    box.ClipWith(inside);
    const float gap = std::round(style.FontScaleDpi);
    const float rounding = style.ChildRounding;
    auto edge = box;
    edge.Expand(-gap);
    const ImVec2 middle = ImFloor(box.GetCenter());
    const ImRect quarters[] = {{box.Min, middle},
                               {{middle.x, box.Min.y}, {box.Max.x, middle.y}},
                               {{box.Min.x, middle.y}, {middle.x, box.Max.y}},
                               {middle, box.Max}};
    auto* draw = panel.DrawList;
    for (const auto& quarter : quarters) {
        // Past a floating window's own corner lies whatever is behind it: leave that alone.
        const bool own = floating && ImGui::CalcRoundingFlagsForRectInRect(quarter, inside, 0) != ImDrawFlags_RoundNone;
        draw->PushClipRect(quarter.Min, quarter.Max);
        draw->AddRect(edge.Min, edge.Max, BAR, rounding, own ? gap : rounding, ImDrawFlags_StrokeOutside);
        draw->PopClipRect();
    }
    draw->PushClipRectFullScreen();
    draw->AddRect(edge.Min, edge.Max, EDGE, rounding, style.FontScaleDpi);
    draw->PopClipRect();
}

// ImGui draws the resting dividers in the border's colour. Give them the background's.
static void
hide_dividers(ImDrawList& draw) {
    const auto border = ImGui::GetColorU32(ImGuiCol_Border);
    for (auto& vertex : draw.VtxBuffer) {
        if (vertex.col == border) {
            vertex.col = BAR;
        }
    }
}

// What ImGui::CloseButton() draws for a button at the origin, whose edges ImGui puts on whole pixels.
struct CloseMark {
    ImDrawList cross{ImGui::GetDrawListSharedData()}, hover{ImGui::GetDrawListSharedData()};

    CloseMark() {
        const float half = ImGui::GetFontSize() * 0.5F;
        const float reach = half * 0.7071F - 1;
        const float width = std::floor(ImGui::GetStyle()._MainScale);
        for (auto* list : {&cross, &hover}) {
            list->_ResetForNewFrame();
            list->_SetPixelDensity(ImGui::GetMainViewport()->FramebufferScale.x);
        }
        cross.AddLine({half + reach, half + reach}, {half - reach, half - reach}, IM_COL32_WHITE, width);
        cross.AddLine({half + reach, half - reach}, {half - reach, half + reach}, IM_COL32_WHITE, width);
        hover.AddRectFilled({}, {half * 2, half * 2}, IM_COL32_WHITE);
    }
};

// Whether `drawn` starts with `mark`'s vertices, moved to `at`.
static bool
is_mark(std::span<const ImDrawVert> drawn, const ImDrawList& mark, ImVec2 at) {
    constexpr float SLACK = 0.01F;
    const std::span wanted(mark.VtxBuffer.Data, static_cast<size_t>(mark.VtxBuffer.Size));
    return drawn.size() >= wanted.size()
           && std::ranges::equal(drawn.first(wanted.size()), wanted, [at](const ImDrawVert& a, const ImDrawVert& b) {
                  return std::fabs(a.pos.x - b.pos.x - at.x) < SLACK && std::fabs(a.pos.y - b.pos.y - at.y) < SLACK;
              });
}

// Hides vertices of one colour, which it returns.
static ImU32
take(std::span<ImDrawVert> drawn) {
    const ImU32 colour = std::ranges::max(drawn, {}, [](const ImDrawVert& v) { return v.col >> IM_COL32_A_SHIFT; }).col;
    for (auto& vertex : drawn) {
        vertex.col &= ~IM_COL32_A_MASK;
    }
    return colour;
}

static ImVec4
clip_of(const ImDrawList& draw, unsigned vertex) {
    for (const auto& cmd : draw.CmdBuffer) {
        const std::span indices(draw.IdxBuffer.Data + cmd.IdxOffset, cmd.ElemCount);
        if (vertex >= cmd.VtxOffset && std::ranges::find(indices, vertex - cmd.VtxOffset) != indices.end()) {
            return cmd.ClipRect;
        }
    }
    return {};
}

// ImGui draws every close button as two thin lines, on a square when hovered. Draw our icon and corners instead.
static void
close_icons(ImDrawList& draw, const CloseMark& mark) {
    const int lines = mark.cross.VtxBuffer.Size, square = mark.hover.VtxBuffer.Size;
    const ImVec2 first = mark.cross.VtxBuffer[0].pos;
    const float size = ImGui::GetFontSize();
    const int end = draw.VtxBuffer.Size - lines;
    for (int i = 0; i <= end; ++i) {
        const std::span drawn(draw.VtxBuffer.Data, static_cast<size_t>(end + lines));
        const auto cross = drawn.subspan(static_cast<size_t>(i));
        const ImVec2 at{cross[0].pos.x - first.x, cross[0].pos.y - first.y};
        if (!is_mark(cross, mark.cross, at)) {
            continue;
        }
        const ImVec4 clip = clip_of(draw, static_cast<unsigned>(i));
        const ImU32 ink = take(cross.first(static_cast<size_t>(lines)));
        ImU32 fill = HIDDEN;
        if (i >= square) {
            const auto before = drawn.subspan(static_cast<size_t>(i - square), static_cast<size_t>(square));
            fill = is_mark(before, mark.hover, at) ? take(before) : HIDDEN;
        }
        unsigned code = 0;
        ImTextCharFromUtf8(&code, icon::CLOSE, nullptr);
        const auto& glyph = *ImGui::GetFontBaked()->FindGlyph(static_cast<ImWchar>(code));
        draw.PushClipRect({clip.x, clip.y}, {clip.z, clip.w});
        draw.AddRectFilled(at, {at.x + size, at.y + size}, fill, ImGui::GetStyle().FrameRounding);
        // Lucide's glyph boxes start at the lower left of its em square, not at the drawing.
        const ImVec2 middle{glyph.X0 + glyph.AdvanceX * 0.5F, glyph.Y1 - glyph.AdvanceX * 0.5F};
        draw.AddText({std::round(at.x + size * 0.5F - middle.x), std::round(at.y + size * 0.5F - middle.y)}, ink,
                     icon::CLOSE);
        draw.PopClipRect();
        i += lines - 1;
    }
}

void
panel_frames() {
    const auto& ctx = *ImGui::GetCurrentContext();
    const auto& style = ImGui::GetStyle();
    const CloseMark close;
    for (auto* panel : ctx.Windows) {
        if (!panel->Active || panel->Hidden) {
            continue;
        }
        close_icons(*panel->DrawList, close);
        if (panel->DockNodeAsHost != nullptr && panel->DockNodeAsHost->IsDockSpace()) {
            hide_dividers(*panel->DrawList);
        } else if (panel->DockIsActive && panel->DockTabIsVisible) {
            card(*panel);
        }
    }
    if (ctx.ActiveId && ctx.ActiveId == ctx.InputTextState.ID && ctx.NavWindow && ctx.NavId == ctx.ActiveId) {
        auto* panel = ctx.NavWindow;
        const auto box = ImGui::WindowRectRelToAbs(panel, panel->NavRectRel[ctx.NavLayer]);
        panel->DrawList->PushClipRect(panel->InnerRect.Min, panel->InnerRect.Max);
        panel->DrawList->AddRect(box.Min, box.Max, ACCENT, style.FrameRounding, STROKE * style.FontScaleDpi);
        panel->DrawList->PopClipRect();
    }
}

// ImCurveEdit's DrawPoint and selection box use literal RGB. Keep their antialiased edges.
void
curve_marks(ImGuiID graph) {
    constexpr ImU32 POINT = 0x0080ffU, HOVERED_POINT = 0x80b0ffU, SELECTION_BOX = 0xff0000U;
    constexpr ImU32 PICKED_POINT_OR_CURVE = 0xffffffU;
    for (auto* child : ImGui::GetCurrentWindow()->DC.ChildWindows) {
        if (child->ChildId != graph) {
            continue;
        }
        for (auto& vertex : child->DrawList->VtxBuffer) {
            ImU32 mark = ACCENT;
            switch (vertex.col & ~IM_COL32_A_MASK) {
                case POINT: mark = KEY_COLOUR; break;
                case PICKED_POINT_OR_CURVE: mark = PICKED_KEY_COLOUR; break;
                case HOVERED_POINT:
                case SELECTION_BOX: break;
                default: continue;
            }
            vertex.col = (vertex.col & IM_COL32_A_MASK) | (mark & ~IM_COL32_A_MASK);
        }
    }
}

} // namespace loupe::window
