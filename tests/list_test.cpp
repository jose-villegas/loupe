// The Inspector's list, drawn with no window: what shows open and folded, and
// what a press asks.
#include <array>
#include <string>

#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "window/flow.hpp"
#include "window/fonts.hpp"
#include "window/list.hpp"
#include "window/panels.hpp"
#include "window/path_editor.hpp"
#include "window/theme.hpp"

namespace {

using namespace loupe::window;
loupe::test::Tally check{.test = "list"};

constexpr float SIDE = 300.0F;

struct Shown {
    std::string text;
    ListAsk ask;
    float height = 0;
};

// One tick of `list`, and the text it drew.
Shown
tick(FoldedLists& folded, const List& list) {
    Shown shown;
    ImGui::NewFrame();
    ImGui::SetNextWindowPos({0, 0});
    ImGui::SetNextWindowSize({SIDE, SIDE});
    ImGui::Begin("panel", nullptr, ImGuiWindowFlags_NoDecoration);
    const float top = ImGui::GetCursorPosY();
    ImGui::LogToBuffer();
    shown.ask = draw_list(folded, list);
    shown.text = ImGui::GetCurrentContext()->LogBuffer.c_str();
    ImGui::LogFinish();
    shown.height = ImGui::GetCursorPosY() - top;
    ImGui::End();
    ImGui::EndFrame();
    return shown;
}

bool
holds(const Shown& shown, const char* text) {
    return shown.text.find(text) != std::string::npos;
}

// A click at `at`, over the three ticks ImGui takes to see it; what the list asked.
ListAsk
click(FoldedLists& folded, const List& list, ImVec2 at) {
    ImGuiIO& io = ImGui::GetIO();
    io.AddMousePosEvent(at.x, at.y);
    (void)tick(folded, list);
    io.AddMouseButtonEvent(ImGuiMouseButton_Left, true);
    (void)tick(folded, list);
    io.AddMouseButtonEvent(ImGuiMouseButton_Left, false);
    return tick(folded, list).ask;
}

// A camera's keys in an Inspector `height` tall and as wide as it opens, with what stands over the list and the
// status under it: how wide each of a point's three fields is, and whether the panel scrolls beside the list.
struct KeysShown {
    float field = 0;
    bool scrolls = false;
};

KeysShown
keys_in_panel(List list, float height) {
    constexpr float WIDTH = 254;
    constexpr float ABOVE = 168;
    KeysShown shown;
    FoldedLists folded;
    list.fields = [&shown] {
        std::array<float, 3> eye{-331.8F, 341.2F, 198.4F};
        for (const char* label : KEY_FIELD_LABELS) {
            (void)field_row(label, field_column(KEY_FIELD_LABELS), eye, 1.0F, "%.4g");
            shown.field = (ImGui::GetItemRectSize().x - (2 * ImGui::GetStyle().ItemInnerSpacing.x)) / 3;
        }
        ImGui::TextUnformatted("Handle on");
    };
    for (int i = 0; i < 4; i++) {
        ImGui::NewFrame();
        ImGui::SetNextWindowSize({WIDTH, height});
        ImGui::Begin(std::to_string(height).c_str(), nullptr, ImGuiWindowFlags_NoTitleBar);
        ImGui::Dummy({1, ABOVE});
        (void)draw_list(folded, list);
        ImGui::Separator();
        hint("Unsaved changes (Ctrl+S saves)");
        shown.scrolls = ImGui::GetCurrentWindow()->ScrollbarY;
        ImGui::End();
        ImGui::EndFrame();
    }
    return shown;
}

} // namespace

int
main() {
    ImGui::CreateContext();
    ImPlot::CreateContext(); // the theme's
    ImGuiIO& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = {SIDE, SIDE};
    apply_theme(1);
    load_fonts();

    FoldedLists folded;
    List list{.name = "Keys",
              .count = 3,
              .entry = [](size_t i) { return ListEntry{.label = "row " + std::to_string(i), .detail = {}, .tip = {}}; },
              .picked = 1,
              .fields = [] { ImGui::TextUnformatted("its fields"); },
              .add = ListButton{.label = "Add", .tip = "", .refusal = ""},
              .remove = ListButton{.label = "Remove", .tip = "", .refusal = "why not"}};
    (void)tick(folded, list);
    const Shown open = tick(folded, list);
    check(holds(open, "Keys") && holds(open, "row 0") && holds(open, "row 2"), "an open list shows its rows");
    check(open.text.find("row 1") < open.text.find("its fields")
              && open.text.find("its fields") < open.text.find("row 2"),
          "the picked row's fields stand under it");

    const ImVec2 header{SIDE / 2, ImGui::GetStyle().WindowPadding.y + ImGui::GetStyle().ItemSpacing.y + 4};
    (void)click(folded, list, header);
    const Shown closed = tick(folded, list);
    check(folded.contains("Keys") && holds(closed, "Keys") && !holds(closed, "row 0") && closed.height < open.height,
          "a click on the header folds it away");
    (void)click(folded, list, header);
    check(folded.empty() && holds(tick(folded, list), "row 0"), "another brings it back");

    list.count = 200;
    (void)tick(folded, list);
    check(tick(folded, list).height < SIDE, "a long list scrolls in its own box, its foot in sight");

    list.picked = 150;
    (void)tick(folded, list);
    (void)tick(folded, list);
    check(holds(tick(folded, list), "its fields"), "a row picked elsewhere is scrolled to");

    list.count = 20;
    list.picked = 10;
    io.DisplaySize = {1280, 800};
    constexpr float DEFAULT = 456; // in a 1280 by 800 window
    const KeysShown keys = keys_in_panel(list, DEFAULT);
    check(!keys.scrolls, "at the Inspector's default size only the list scrolls");
    {
        const FontScope mono(FontRole::Mono);
        check(keys.field >= ImGui::CalcTextSize("-331.8").x + ImGui::GetStyle().FramePadding.x,
              "a point's fields hold four digits, a sign and a point");
    }

    const KeysShown low = keys_in_panel(list, DEFAULT / 2);
    check(low.scrolls && low.field == keys.field,
          "in a low panel the panel alone scrolls, and the fields stay as wide");

    list = {.name = "Empty one", .entry = {}, .empty = "Nothing here"};
    (void)tick(folded, list);
    check(holds(tick(folded, list), "Nothing here"), "an empty list says so");
    ImPlot::DestroyContext();
    ImGui::DestroyContext();
    return check.passed ? 0 : 1;
}
