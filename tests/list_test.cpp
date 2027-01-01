// The Inspector's list, drawn with no window: what shows open and folded, and
// what a press asks.
#include <set>
#include <string>

#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "ui/flow.hpp"
#include "ui/fonts.hpp"
#include "ui/icons.hpp"
#include "ui/list.hpp"
#include "ui/theme.hpp"
#include "window/panels.hpp"
#include "window/path_editor.hpp"

namespace {

using namespace loupe::window;
loupe::test::Tally check{.test = "list"};

constexpr float SIDE = 300.0F;

struct Shown {
    std::string text;
    loupe::ui::ListAsk ask;
    float height = 0;
};

// One tick of `list`, and the text it drew.
Shown
tick(loupe::ui::FoldedLists& folded, const loupe::ui::List& list) {
    Shown shown;
    ImGui::NewFrame();
    ImGui::SetNextWindowPos({0, 0});
    ImGui::SetNextWindowSize({SIDE, SIDE});
    ImGui::Begin("panel", nullptr, ImGuiWindowFlags_NoDecoration);
    const float top = ImGui::GetCursorPosY();
    ImGui::LogToBuffer();
    shown.ask = loupe::ui::draw_list(folded, list);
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
loupe::ui::ListAsk
click(loupe::ui::FoldedLists& folded, const loupe::ui::List& list, ImVec2 at) {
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
panel_scrolls(loupe::ui::List list, float height) {
    constexpr float WIDTH = 254;
    constexpr float ABOVE = 168;
    bool scrolls = false;
    loupe::ui::FoldedLists folded;
    list.fields = [](size_t) {
        for (const char* label : KEY_FIELD_LABELS) {
            ImGui::TextUnformatted(label);
        }
        return false;
    };
    list.open = [picked = list.picked](size_t i) { return picked == i; };
    for (int i = 0; i < 4; i++) {
        ImGui::NewFrame();
        ImGui::SetNextWindowSize({WIDTH, height});
        ImGui::Begin(std::to_string(height).c_str(), nullptr, ImGuiWindowFlags_NoTitleBar);
        ImGui::Dummy({1, ABOVE});
        (void)loupe::ui::draw_list(folded, list);
        ImGui::Separator();
        loupe::ui::hint("Unsaved changes (Ctrl+S saves)");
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
    loupe::ui::apply_theme(1);
    loupe::ui::load_fonts();

    loupe::ui::FoldedLists folded;
    std::set<size_t> opened{1};
    loupe::ui::List list{
        .name = "Keys",
        .count = 3,
        .entry =
            [](size_t i) { return loupe::ui::ListEntry{.label = "row " + std::to_string(i), .detail = {}, .tip = {}}; },
        .picked = 1,
        .fields =
            [](size_t i) {
                ImGui::TextUnformatted(("fields of " + std::to_string(i)).c_str());
                return false;
            },
        .open = [&opened](size_t i) { return opened.contains(i); },
        .add = loupe::ui::ListButton{.label = "Add", .tip = "", .refusal = ""},
        .remove = loupe::ui::ListButton{.label = "Remove", .tip = "", .refusal = "why not"}};
    (void)tick(folded, list);
    const Shown open = tick(folded, list);
    check(holds(open, "Keys") && holds(open, "row 0") && holds(open, "row 2"), "an open list shows its rows");
    check(open.text.find("row 1") < open.text.find("fields of 1")
              && open.text.find("fields of 1") < open.text.find("row 2"),
          "an open entry's fields stand under its row");
    check(holds(open, (std::string(loupe::ui::icon::UNFOLDED) + " row 1").c_str())
              && holds(open, (std::string(loupe::ui::icon::FOLDED) + " row 0").c_str()),
          "its row's triangle says so");
    opened = {0, 2};
    const Shown two = tick(folded, list);
    check(holds(two, "fields of 0") && holds(two, "fields of 2") && !holds(two, "fields of 1"),
          "several are open at once, the picked one or not");
    opened = {1};
    loupe::ui::List plain = list;
    plain.fields = {};
    const Shown rows = tick(folded, plain);
    check(holds(rows, "row 1") && !holds(rows, (std::string(loupe::ui::icon::FOLDED) + " row").c_str())
              && !holds(rows, "fields of"),
          "a list without fields has no triangles");
    (void)tick(folded, list);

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
    opened = {150};
    (void)tick(folded, list);
    (void)tick(folded, list);
    check(holds(tick(folded, list), "fields of 150"), "a row picked elsewhere is scrolled to");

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
