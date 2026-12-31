// The window's panels (window/dock_panels.hpp), drawn headless: each opens at
// home again wherever it was moved, and the Window menu lists each one.
#include <array>
#include <cmath>
#include <cstdio>
#include <functional>
#include <map>
#include <span>
#include <string>
#include <vector>

#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "window/dock_panels.hpp"
#include "window/fonts.hpp"
#include "window/panels.hpp"
#include "window/theme.hpp"

namespace {

using loupe::window::DockPanels;
using loupe::window::Panel;
using loupe::window::PanelRow;
using loupe::window::PANELS;

loupe::test::Tally check{.test = "dock_panels"};

constexpr ImVec2 SIZE(1280, 800);
// Frames enough for ImGui to dock, focus and close.
constexpr int SETTLE = 4;
constexpr float SLACK = 1.5F;

const PanelRow&
row_of(Panel panel) {
    return PANELS.at(static_cast<size_t>(panel));
}

ImGuiWindow*
window_of(Panel panel) {
    return ImGui::FindWindowByName(row_of(panel).window.title);
}

// A window of the panels alone, under the menu bar when `menu` is set.
struct Screen {
    DockPanels panels;
    bool menu = false, reset = false;
    std::string said; // the text the last frame's menu drew

    Screen() {
        ImGui::CreateContext();
        ImPlot::CreateContext();
        ImGuiIO& io = ImGui::GetIO();
        io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
        io.ConfigFlags |= ImGuiConfigFlags_DockingEnable;
        io.IniFilename = nullptr;
        io.DisplaySize = SIZE;
        io.DeltaTime = 1.0F; // past a tooltip's delay
        loupe::window::load_fonts();
        loupe::window::apply_theme(1);
        for (const Panel panel : {Panel::Timeline, Panel::Curves}) {
            panels.set_open(panel, true); // as a scene opens
        }
        frames();
    }

    Screen(const Screen&) = delete;
    Screen& operator=(const Screen&) = delete;
    Screen(Screen&&) = delete;
    Screen& operator=(Screen&&) = delete;

    ~Screen() {
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
    }

    void
    draw_bar() {
        loupe::window::About about;
        loupe::window::FileMenu file;
        loupe::window::EditMenu edit;
        loupe::window::WindowMenu windows{.panels = panels};
        ImGui::LogToBuffer();
        (void)loupe::window::draw_menu(about, file, edit, windows);
        said = ImGui::GetCurrentContext()->LogBuffer.c_str();
        ImGui::LogFinish();
        reset |= windows.reset;
    }

    void
    frame() {
        ImGui::NewFrame();
        panels.tick();
        ImGui::SetNextWindowPos({});
        ImGui::SetNextWindowSize(SIZE);
        ImGui::Begin("host", nullptr,
                     ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoDocking | ImGuiWindowFlags_NoBringToFrontOnFocus
                         | (menu ? ImGuiWindowFlags_MenuBar : 0));
        if (menu) {
            draw_bar();
        }
        const ImGuiID dock = ImGui::GetID("panels");
        panels.lay_out(dock, ImGui::GetContentRegionAvail());
        ImGui::DockSpace(dock);
        ImGui::End();
        for (const PanelRow& row : PANELS) {
            if (panels.is_open(row.panel)) {
                (void)panels.begin(row.panel);
                ImGui::End();
            }
        }
        ImGui::Render();
    }

    void
    frames() {
        for (int i = 0; i < SETTLE; i++) {
            frame();
        }
    }

    void
    bring(Panel panel) {
        panels.bring(panel);
        frames();
    }

    void
    hide(Panel panel) {
        if (panels.is_open(panel)) {
            panels.toggle(panel);
        }
        frames();
    }

    // Drags it out of the dock.
    void
    float_out(Panel panel) {
        ImGui::DockContextQueueUndockWindow(ImGui::GetCurrentContext(), window_of(panel));
        frames();
    }

    // Drags it onto another's tabs.
    void
    drop_on(Panel panel, Panel other) {
        ImGui::DockContextQueueDock(ImGui::GetCurrentContext(), window_of(other), window_of(other)->DockNode,
                                    window_of(panel), ImGuiDir_None, 0, false);
        frames();
    }
};

bool
same_place(const ImRect& a, const ImRect& b) {
    return std::fabs(a.Min.x - b.Min.x) < SLACK && std::fabs(a.Min.y - b.Min.y) < SLACK
           && std::fabs(a.Max.x - b.Max.x) < SLACK && std::fabs(a.Max.y - b.Max.y) < SLACK;
}

std::string
text_of(const ImRect& r) {
    std::array<char, 96> text = {};
    (void)std::snprintf(text.data(), text.size(), "%.0f,%.0f to %.0f,%.0f", static_cast<double>(r.Min.x),
                        static_cast<double>(r.Min.y), static_cast<double>(r.Max.x), static_cast<double>(r.Max.y));
    return text.data();
}

// Where each of `wanted` stands in the default layout with all of them open.
std::map<Panel, ImRect>
places(std::span<const Panel> wanted) {
    Screen screen;
    for (const Panel panel : wanted) {
        screen.bring(panel);
    }
    std::map<Panel, ImRect> found;
    for (const Panel panel : wanted) {
        screen.bring(panel); // in front of its tabs, whose size it then has
        found[panel] = window_of(panel)->Rect();
    }
    return found;
}

// Moves `moved` away with `move`, closes them, and opens them again: each is where the default layout has it.
void
home_again(const std::string& how, std::span<const Panel> moved, const std::function<void(Screen&, Panel)>& move) {
    const std::map<Panel, ImRect> home = places(moved);
    Screen screen;
    for (const Panel panel : moved) {
        screen.bring(panel);
    }
    for (const Panel panel : moved) {
        move(screen, panel);
    }
    for (const Panel panel : moved) {
        screen.hide(panel);
        check(window_of(panel)->Active == false, how + row_of(panel).window.name + " closes");
    }
    for (const Panel panel : moved) {
        screen.bring(panel);
    }
    for (const Panel panel : moved) {
        screen.bring(panel);
        const ImGuiWindow* window = window_of(panel);
        check(window->DockIsActive && window->DockTabIsVisible && same_place(window->Rect(), home.at(panel)),
              how + row_of(panel).window.name + " is home: " + text_of(window->Rect()) + ", wanted "
                  + text_of(home.at(panel)));
    }
}

void
homes() {
    const auto out = [](Screen& screen, Panel panel) { screen.float_out(panel); };
    const auto stay = [](Screen&, Panel) {};
    for (const PanelRow& row : PANELS) {
        if (!row.closes || row.home == loupe::window::Home::Floating) {
            continue;
        }
        const std::array one = {row.panel};
        home_again("closed, ", one, stay);
        home_again("floated, ", one, out);
        const Panel other = row.panel == Panel::Inspector ? Panel::Outliner : Panel::Inspector;
        home_again("moved, ", one, [other](Screen& screen, Panel panel) { screen.drop_on(panel, other); });
    }
    // Whole sides, whose nodes go with their last panel, opened again in either order.
    home_again("left column, ", std::array{Panel::Outliner, Panel::Project}, out);
    home_again("left column, ", std::array{Panel::Project, Panel::Outliner}, out);
    home_again("bottom, ", std::array{Panel::Timeline, Panel::Curves, Panel::Debugger}, out);
    home_again("right and bottom, ", std::array{Panel::Inspector, Panel::Timeline, Panel::Curves}, out);
    home_again("bottom and right, ", std::array{Panel::Timeline, Panel::Curves, Panel::Inspector}, out);
    home_again("all sides, ",
               std::array{Panel::Timeline, Panel::Curves, Panel::Project, Panel::Inspector, Panel::Outliner}, out);
}

// A panel never opened yet finds its home though the others there were moved away.
void
first_time() {
    const ImRect home = places(std::array{Panel::Debugger}).at(Panel::Debugger);
    Screen screen;
    for (const Panel panel : {Panel::Timeline, Panel::Curves}) {
        screen.float_out(panel);
        screen.hide(panel);
    }
    screen.bring(Panel::Debugger);
    check(same_place(window_of(Panel::Debugger)->Rect(), home), "opened first, the Frame debugger takes the bottom");
}

// What closes with a scene opens where the person had it.
void
scene_switch() {
    Screen screen;
    screen.drop_on(Panel::Timeline, Panel::Inspector);
    const ImGuiID moved = window_of(Panel::Timeline)->DockId;
    screen.panels.set_open(Panel::Timeline, false);
    screen.frames();
    screen.panels.set_open(Panel::Timeline, true);
    screen.frames();
    check(window_of(Panel::Timeline)->DockId == moved, "Timeline stays where it was moved with the next scene");
}

void
reset() {
    const std::array wanted = {Panel::Outliner, Panel::Inspector, Panel::Project, Panel::Viewport};
    const std::map<Panel, ImRect> home = places(wanted);
    Screen screen;
    screen.float_out(Panel::Outliner);
    screen.drop_on(Panel::Project, Panel::Inspector);
    screen.hide(Panel::Inspector);
    screen.bring(Panel::Console);
    screen.panels.reset();
    screen.panels.set_open(Panel::Timeline, true);
    screen.frames();
    for (const Panel panel : wanted) {
        check(same_place(window_of(panel)->Rect(), home.at(panel)),
              std::string("Reset layout puts back ") + row_of(panel).window.name);
    }
    check(!screen.panels.is_open(Panel::Console), "and closes what the default layout has not");
}

// Each panel but the Viewport has an x, docked or floating.
void
crosses() {
    Screen screen;
    for (const PanelRow& row : PANELS) {
        screen.bring(row.panel);
        const bool wanted = row.panel != Panel::Viewport;
        check(window_of(row.panel)->HasCloseButton == wanted,
              std::string(row.window.name) + (wanted ? " has an x" : " has none"));
    }
}

// The open Window menu's rows by panel, each with the pointer's place on it.
std::map<Panel, ImVec2>
open_menu(Screen& screen) {
    ImGuiIO& io = ImGui::GetIO();
    screen.menu = true;
    screen.frames();
    const ImGuiWindow* host = ImGui::FindWindowByName("host");
    const float y = host->MenuBarRect().GetCenter().y;
    const ImGuiWindow* popup = nullptr;
    // File, then Window and About: no Edit without a project.
    for (float x = 0; x < SIZE.x && popup == nullptr; x += 8) {
        io.AddMousePosEvent(x, y);
        screen.frames();
        io.AddMouseButtonEvent(0, true);
        screen.frame();
        io.AddMouseButtonEvent(0, false);
        screen.frames();
        if (screen.said.find("Reset layout") != std::string::npos) {
            popup = ImGui::FindWindowByName("###Menu_00");
        } else {
            ImGui::ClosePopupsOverWindow(nullptr, false);
        }
    }
    std::map<Panel, ImVec2> rows;
    if (popup == nullptr) {
        return rows;
    }
    const float x = popup->Rect().GetCenter().x;
    for (float at = popup->Rect().Min.y; at < popup->Rect().Max.y; at += 4) {
        io.AddMousePosEvent(x, at);
        screen.frame();
        screen.frame();
        for (const PanelRow& row : PANELS) {
            if (ImGui::GetHoveredID() == ImHashStr(row.window.name, 0, popup->ID)) {
                rows.emplace(row.panel, ImVec2(x, at + 4));
            }
        }
    }
    return rows;
}

void
menu() {
    Screen screen;
    for (const PanelRow& row : PANELS) {
        screen.panels.set_has(row.panel, row.needs == nullptr);
        screen.panels.set_open(row.panel, false);
    }
    const std::map<Panel, ImVec2> rows = open_menu(screen);
    size_t after = 0;
    std::string heading;
    for (const PanelRow& row : PANELS) {
        if (heading != row.heading) {
            heading = row.heading;
            after = screen.said.find(heading, after);
            check(after != std::string::npos, "the heading " + heading + " in its place");
            after += heading.size();
        }
        after = screen.said.find(row.window.name, after);
        check(after != std::string::npos && rows.contains(row.panel), std::string("under it, ") + row.window.name);
    }
    for (const PanelRow& row : PANELS) {
        if (!rows.contains(row.panel)) {
            continue;
        }
        ImGui::GetIO().AddMousePosEvent(rows.at(row.panel).x, rows.at(row.panel).y);
        screen.frames();
        if (row.needs != nullptr) {
            check(screen.said.find(row.needs) != std::string::npos,
                  std::string(row.window.name) + " says what it needs: " + row.needs);
        }
        screen.panels.set_has(row.panel, true);
        screen.frames();
        if (row.needs != nullptr) {
            check(screen.said.find(row.needs) == std::string::npos,
                  std::string(row.window.name) + " says nothing once it has it");
        }
    }
    // A shown one comes to the front and stays open, though it has nothing to show.
    screen.bring(Panel::Timeline);
    screen.bring(Panel::Curves);
    screen.panels.set_has(Panel::Timeline, false);
    check(!window_of(Panel::Timeline)->DockTabIsVisible, "Curves is in front of Timeline");
    const std::map<Panel, ImVec2> now = open_menu(screen);
    if (check(now.contains(Panel::Timeline), "Timeline is in the menu")) {
        ImGuiIO& io = ImGui::GetIO();
        io.AddMousePosEvent(now.at(Panel::Timeline).x, now.at(Panel::Timeline).y);
        screen.frames();
        check(screen.said.find(row_of(Panel::Timeline).needs) == std::string::npos, "shown, Timeline is not grey");
        io.AddMouseButtonEvent(0, true);
        screen.frame();
        io.AddMouseButtonEvent(0, false);
        screen.frames();
        check(screen.panels.is_open(Panel::Timeline) && window_of(Panel::Timeline)->DockTabIsVisible,
              "picked while shown, Timeline comes to the front");
    }
}

} // namespace

int
main() {
    homes();
    first_time();
    scene_switch();
    reset();
    crosses();
    menu();
    return check.passed ? 0 : 1;
}
