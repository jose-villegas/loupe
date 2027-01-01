// The Inspector's list, drawn with no window: what shows open and folded, and
// what a press asks.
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

// Whether an Inspector `height` tall and as wide as it opens scrolls beside `list`, a camera's keys, with what
// stands over the list and the status under it.
bool
panel_scrolls(List list, float height) {
    constexpr float WIDTH = 254;
    constexpr float ABOVE = 168;
    bool scrolls = false;
    FoldedLists folded;
    list.fields = [] {
        for (const char* label : KEY_FIELD_LABELS) {
            ImGui::TextUnformatted(label);
        }
    };
    for (int i = 0; i < 4; i++) {
        ImGui::NewFrame();
        ImGui::SetNextWindowSize({WIDTH, height});
        ImGui::Begin(std::to_string(height).c_str(), nullptr, ImGuiWindowFlags_NoTitleBar);
        ImGui::Dummy({1, ABOVE});
        (void)draw_list(folded, list);
        ImGui::Separator();
        hint("Unsaved changes (Ctrl+S saves)");
        scrolls = ImGui::GetCurrentWindow()->ScrollbarY;
        ImGui::End();
        ImGui::EndFrame();
    }
    return scrolls;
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
    check(!panel_scrolls(list, DEFAULT), "at the Inspector's default size only the list scrolls");
    check(panel_scrolls(list, DEFAULT / 2), "in a low panel the panel alone scrolls");

    list = {.name = "Empty one", .entry = {}, .empty = "Nothing here"};
    (void)tick(folded, list);
    check(holds(tick(folded, list), "Nothing here"), "an empty list says so");
    ImPlot::DestroyContext();
    ImGui::DestroyContext();
    return check.passed ? 0 : 1;
}
