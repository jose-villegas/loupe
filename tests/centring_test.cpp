// A label's or icon's drawn ink sits in the middle of what holds it: up and
// down everywhere, and sideways too where a button holds one glyph. Capitals
// are H, flat at both ends; icons are ones whose drawing is symmetric.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <format>
#include <functional>

#include "checks.hpp"
#include "imgui_internal.h"
#include "implot.h"
#include "ui/flow.hpp"
#include "ui/fonts.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "window/panels.hpp"

namespace {

namespace icon = loupe::ui::icon;

loupe::test::Tally check{.test = "centring"};

constexpr float SCALES[] = {1.0F, 1.25F, 1.5F, 2.0F};
// Half a pixel for ImGui's whole-pixel positions, half for the ink's own.
constexpr float SLACK = 1.0F;
// Alpha below this is antialiasing's faint edge, not ink.
constexpr unsigned char FAINT = 64;

// The ink of the glyph quad at `v`: what its texels cover on screen.
ImRect
ink_of(const ImDrawVert* v) {
    ImTextureData* tex = ImGui::GetIO().Fonts->TexData;
    const ImVec2 size(static_cast<float>(tex->Width), static_cast<float>(tex->Height));
    const ImVec2 from(v[0].uv.x * size.x, v[0].uv.y * size.y);
    const ImVec2 to(v[2].uv.x * size.x, v[2].uv.y * size.y);
    const ImVec2 step((v[2].pos.x - v[0].pos.x) / (to.x - from.x), (v[2].pos.y - v[0].pos.y) / (to.y - from.y));
    ImRect ink(FLT_MAX, FLT_MAX, -FLT_MAX, -FLT_MAX);
    for (int y = static_cast<int>(std::lround(from.y)); y < std::lround(to.y); y++) {
        for (int x = static_cast<int>(std::lround(from.x)); x < std::lround(to.x); x++) {
            const auto* texel = static_cast<const unsigned char*>(tex->GetPixelsAt(x, y));
            if (texel[tex->BytesPerPixel - 1] < FAINT) {
                continue;
            }
            const ImVec2 at(v[0].pos.x + (static_cast<float>(x) - from.x) * step.x,
                            v[0].pos.y + (static_cast<float>(y) - from.y) * step.y);
            ink.Add(at);
            ink.Add(ImVec2(at.x + step.x, at.y + step.y));
        }
    }
    return ink;
}

// Every glyph's ink that stands in `box`, in drawing order, faded ones left out.
std::vector<ImRect>
glyphs_in(const ImRect& box) {
    std::vector<ImRect> found;
    for (const ImDrawList* list : ImGui::GetDrawData()->CmdLists) {
        const ImDrawVert* v = list->VtxBuffer.Data;
        for (int i = 0; i + 4 <= list->VtxBuffer.Size; i++) {
            const ImDrawVert* q = v + i;
            const bool quad = q[0].pos.y == q[1].pos.y && q[1].pos.x == q[2].pos.x && q[2].pos.y == q[3].pos.y
                              && q[0].uv.y == q[1].uv.y && q[1].uv.x == q[2].uv.x && q[0].uv.x < q[2].uv.x
                              && q[0].uv.y < q[2].uv.y && q[0].pos.x < q[2].pos.x
                              && (q[0].col >> IM_COL32_A_SHIFT) != 0;
            if (!quad) {
                continue;
            }
            const ImRect ink = ink_of(q);
            if (box.Contains(ink.GetCenter())) {
                found.push_back(ink);
            }
            i += 3;
        }
    }
    return found;
}

enum class Axes : std::uint8_t { Down, Both };

void
centred(const std::string& what, const ImRect& ink, const ImRect& box, Axes axes) {
    const float down = ink.GetCenter().y - box.GetCenter().y;
    const float right = ink.GetCenter().x - box.GetCenter().x;
    check(std::fabs(down) <= SLACK, std::format("{}: {} px below the middle", what, down));
    if (axes == Axes::Both) {
        check(std::fabs(right) <= SLACK, std::format("{}: {} px right of the middle", what, right));
    }
}

// The one or more glyphs in `box`, each centred up and down; a lone one both ways where `axes` asks.
void
holds(const std::string& what, const ImRect& box, size_t count, Axes axes = Axes::Down) {
    const std::vector<ImRect> found = glyphs_in(box);
    if (!check(found.size() == count, std::format("{}: {} glyphs, {} expected", what, found.size(), count))) {
        return;
    }
    for (const ImRect& ink : found) {
        centred(what, ink, box, axes);
    }
}

ImRect
item() {
    return {ImGui::GetItemRectMin(), ImGui::GetItemRectMax()};
}

// Each widget's box, as the last frame laid it out.
struct Boxes {
    ImRect icon_button, origin_button, eye_button, letter_tool, word_tool, button, tab, menu, tree, row, value, numbers,
        label, numbers_label, message;
};

void
draw(Boxes& boxes) {
    ImGui::SetNextWindowPos({0, 0});
    ImGui::SetNextWindowSize(ImGui::GetIO().DisplaySize);
    ImGui::Begin("Widgets", nullptr, ImGuiWindowFlags_NoTitleBar | ImGuiWindowFlags_MenuBar);
    if (ImGui::BeginMenuBar()) {
        if (ImGui::BeginMenu("H")) {
            ImGui::EndMenu();
        }
        boxes.menu = item();
        ImGui::EndMenuBar();
    }
    loupe::ui::tool_button("stop", icon::STOP);
    boxes.icon_button = item();
    loupe::ui::tool_button("origin", icon::ORIGIN);
    boxes.origin_button = item();
    loupe::ui::tool_button("eye", icon::MARKS);
    boxes.eye_button = item();
    loupe::ui::tool_button("letter", "H");
    boxes.letter_tool = item();
    const std::string word = std::format("{} H", icon::STOP);
    loupe::ui::tool_button("word", word.c_str(), false, nullptr, loupe::ui::button_width(word.c_str()));
    boxes.word_tool = item();
    ImGui::Button("H##plain", {ImGui::GetFrameHeight(), ImGui::GetFrameHeight()});
    boxes.button = item();
    if (ImGui::BeginTabBar("tabs")) {
        if (ImGui::BeginTabItem("H")) {
            ImGui::EndTabItem();
        }
        boxes.tab = item();
        ImGui::EndTabBar();
    }
    loupe::ui::begin_tree_row(false);
    ImGui::TreeNodeEx("H", ImGuiTreeNodeFlags_Leaf | ImGuiTreeNodeFlags_NoTreePushOnOpen);
    boxes.tree = item();
    loupe::ui::end_tree_row(false);
    loupe::ui::selectable_row("H##row", true, {0, 0}, 0);
    boxes.row = {ImGui::GetItemRectMin(), ImGui::GetItemRectMax()};

    const std::array<const char*, 1> labels = {"H"};
    const float column = loupe::window::field_column(labels);
    ImGui::PushID("read");
    const float left = ImGui::GetCursorScreenPos().x;
    loupe::window::field_row("H", column, std::string_view("0"));
    boxes.value = item();
    boxes.label = {{left, boxes.value.Min.y}, {boxes.value.Min.x, boxes.value.Max.y}};
    ImGui::PopID();
    std::array<float, 1> values = {0.0F};
    loupe::window::field_row("H", column, values, 1.0F, "%.0f");
    boxes.numbers = item();
    boxes.numbers_label = {{left, boxes.numbers.Min.y}, {boxes.numbers.Min.x, boxes.numbers.Max.y}};

    const ImVec2 at = ImGui::GetCursorScreenPos();
    loupe::ui::message_box(loupe::ui::DialogType::Information, "H");
    boxes.message = {at, ImGui::GetItemRectMax()};
    ImGui::End();
}

void
widgets(float scale) {
    Boxes boxes;
    for (int i = 0; i < 3; i++) {
        ImGui::NewFrame();
        draw(boxes);
        ImGui::Render();
    }
    const auto at = [scale](const char* what) { return std::format("scale {}, {}", scale, what); };
    holds(at("stop button"), boxes.icon_button, 1, Axes::Both);
    holds(at("origin button"), boxes.origin_button, 1, Axes::Both);
    holds(at("eye button"), boxes.eye_button, 1, Axes::Both);
    holds(at("letter tool button"), boxes.letter_tool, 1, Axes::Both);
    holds(at("icon and word"), boxes.word_tool, 2);
    holds(at("letter button"), boxes.button, 1, Axes::Both);
    holds(at("tab"), boxes.tab, 1);
    holds(at("menu"), boxes.menu, 1);
    holds(at("tree row"), boxes.tree, 1);
    holds(at("selectable row"), boxes.row, 1);
    holds(at("read-only value"), boxes.value, 1);
    holds(at("its label"), boxes.label, 1);
    holds(at("number field"), boxes.numbers, 1);
    holds(at("its label"), boxes.numbers_label, 1);
    holds(at("message box"), boxes.message, 2);
}

// A dialog's x, which panel_frames() draws as an icon.
void
close_mark(float scale) {
    bool open = true;
    float half = 0;
    for (int i = 0; i < 4; i++) {
        ImGui::NewFrame();
        if (i == 0) {
            ImGui::OpenPopup("Dialog");
        }
        ImGui::SetNextWindowPos({0, 0});
        if (ImGui::BeginPopupModal("Dialog", &open)) {
            half = ImGui::GetFontSize() * 0.5F;
            ImGui::Dummy({200 * scale, 50 * scale});
            ImGui::EndPopup();
        }
        loupe::ui::panel_frames();
        ImGui::Render();
    }
    const auto& style = ImGui::GetStyle();
    const ImGuiWindow* window = ImGui::FindWindowByName("Dialog");
    const ImVec2 middle(window->Pos.x + window->Size.x - window->WindowBorderSize - style.FramePadding.x - half,
                        window->Pos.y + style.FramePadding.y + half);
    // ImGui puts the button's corner on whole pixels.
    const ImVec2 corner(std::floor(middle.x - half), std::floor(middle.y - half));
    holds(std::format("scale {}, close mark", scale), {corner, {corner.x + half * 2, corner.y + half * 2}}, 1,
          Axes::Both);
}

} // namespace

int
main() {
    for (const float scale : SCALES) {
        for (const auto& drawn : std::array<void (*)(float), 2>{widgets, close_mark}) {
            ImGui::CreateContext();
            ImPlot::CreateContext();
            ImGuiIO& io = ImGui::GetIO();
            io.IniFilename = nullptr;
            io.DisplaySize = {600 * scale, 600 * scale};
            io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
            // Their textured quads would count as glyphs.
            io.Fonts->Flags |= ImFontAtlasFlags_NoBakedRoundCorners | ImFontAtlasFlags_NoBakedLines;
            loupe::ui::apply_theme(scale);
            loupe::ui::load_fonts();
            drawn(scale);
            ImPlot::DestroyContext();
            ImGui::DestroyContext();
        }
    }
    return check.passed ? 0 : 1;
}
