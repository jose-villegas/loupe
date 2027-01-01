// The window's panels: one table of what the Window menu lists, where each one
// stands in the default layout and which have an x, and what is open of them.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <optional>
#include <string>
#include <vector>

#include "imgui.h"
#include "window/arrangement.hpp"
#include "window/visuals.hpp"

namespace loupe::window {

enum class Panel : uint8_t {
    Viewport,
    Scene,
    Outliner,
    Inspector,
    Project,
    Timeline,
    Curves,
    Debugger,
    Console,
    Packages
};

// A place in the default layout. Panels with the same one are tabs.
enum class Home : uint8_t { Middle, Left, LeftBelow, Right, Bottom, BelowViewport, Floating };

struct PanelWindow {
    const char *icon = nullptr, *name = nullptr, *title = nullptr;
};

template <size_t I, size_t N>
consteval PanelWindow
named(const WindowId<I, N>& window) {
    return {window.icon, window.name, window.title.data()};
}

struct PanelRow {
    Panel panel = Panel::Viewport;
    PanelWindow window;
    const char* heading = nullptr; // the Window menu's, over the panels of one topic
    Home home = Home::Floating;
    const char* needs = nullptr; // what gives it something to show; none for one that always has
    ImGuiKeyChord keys = 0;      // shows or hides it
    bool closes = true;          // has an x
    bool starts = false;         // open in the default layout
    bool with_scene = false;     // opens and closes with the scene
};

// In the Window menu's order, and Panel's.
constexpr std::array PANELS = {
    PanelRow{.panel = Panel::Viewport,
             .window = named(VIEWPORT),
             .heading = "Scene",
             .home = Home::Middle,
             .needs = "Open a project or a scene",
             .closes = false,
             .starts = true},
    PanelRow{.panel = Panel::Scene,
             .window = named(SCENE),
             .heading = "Scene",
             .home = Home::Middle,
             .needs = "Open a .scene.toml with a mesh",
             .with_scene = true},
    PanelRow{.panel = Panel::Outliner,
             .window = named(OUTLINER),
             .heading = "Scene",
             .home = Home::Left,
             .needs = "Open a scene or a source mesh",
             .starts = true},
    PanelRow{.panel = Panel::Inspector,
             .window = named(INSPECTOR),
             .heading = "Scene",
             .home = Home::Right,
             .needs = "Open a project or a scene",
             .starts = true},
    PanelRow{.panel = Panel::Project,
             .window = named(PROJECT),
             .heading = "Files",
             .home = Home::LeftBelow,
             .needs = "Open a project or a scene",
             .starts = true},
    PanelRow{.panel = Panel::Timeline,
             .window = named(TIMELINE),
             .heading = "Animation",
             .home = Home::Bottom,
             .needs = "Open a scene with a mesh, or a pack",
             .with_scene = true},
    PanelRow{.panel = Panel::Curves,
             .window = named(CURVES),
             .heading = "Animation",
             .home = Home::Bottom,
             .needs = "Open a scene with a timeline of tracks",
             .with_scene = true},
    PanelRow{.panel = Panel::Debugger,
             .window = named(DEBUGGER),
             .heading = "Debugging",
             .home = Home::Bottom,
             .needs = "Open a scene, a pack or a recording, or view a board",
             .with_scene = true},
    PanelRow{.panel = Panel::Console,
             .window = named(CONSOLE),
             .heading = "Debugging",
             .home = Home::BelowViewport,
             .keys = ImGuiMod_Ctrl | ImGuiMod_Shift | ImGuiKey_C},
    PanelRow{.panel = Panel::Packages,
             .window = named(PACKAGES),
             .heading = "Tools",
             .home = Home::Floating,
             .keys = ImGuiMod_Ctrl | ImGuiMod_Shift | ImGuiKey_P},
};

consteval bool
in_order() {
    for (size_t i = 0; i < PANELS.size(); i++) {
        if (PANELS[i].panel != static_cast<Panel>(i)) {
            return false;
        }
    }
    return true;
}

static_assert(in_order(), "a row for each Panel, in its order");

// Which panels are open, and where a closed one opens again.
class DockPanels {
  public:
    DockPanels() { reset(); }

    // As the default layout has them, laid out by the next lay_out().
    void reset();
    // How they stand, as restore() takes it. One that is open with a scene counts as closed.
    Arrangement arrangement() const;
    // As `kept` has them, those in the dock once the next lay_out() brings it.
    void restore(Arrangement kept);
    // No project is on screen: the dock goes, and the next lay_out() brings it back as it was.
    void put_away();
    // Starts a tick: what the last one drew is what is shown.
    void tick();

    bool
    is_open(Panel panel) const {
        return at(panel).open;
    }

    // Opened or closed with the scene, so it opens where it last stood.
    void
    set_open(Panel panel, bool open) {
        at(panel).open = open;
    }

    // Opens it, or brings it in front of its tabs.
    void bring(Panel panel);
    // Its key: shows or hides it.
    void toggle(Panel panel);

    // Whether begin() is about to bring it to the front.
    bool
    coming(Panel panel) const {
        return front_ == panel;
    }

    // Whether it is on screen, if only as a tab behind another.
    bool
    shown(Panel panel) const {
        return at(panel).open && at(panel).drawn;
    }

    // Whether it has something to show now.
    bool
    has(Panel panel) const {
        return at(panel).has;
    }

    void
    set_has(Panel panel, bool has) {
        at(panel).has = has;
    }

    // The names of those shown, in the menu's order.
    std::vector<std::string> shown_names() const;

    // Begins an open panel's window, with its x; ImGui::End() ends it.
    bool begin(Panel panel, ImGuiWindowFlags flags = 0);

    // Before each DockSpace(`dock`): docks at home what opens there. The first
    // time, and after put_away(), it brings the kept arrangement, or without
    // one the default layout, `size` large.
    void lay_out(ImGuiID dock, ImVec2 size);

    bool
    laid_out() const {
        return nodes_.dock != 0;
    }

  private:
    struct State {
        bool open = false, has = true;
        bool begun = false, drawn = false; // this tick, and the last
        bool homeward = true;              // goes to its home once open
    };

    State&
    at(Panel panel) {
        return states_.at(static_cast<size_t>(panel));
    }

    const State&
    at(Panel panel) const {
        return states_.at(static_cast<size_t>(panel));
    }

    void start(const PanelRow& row);
    void close(Panel panel);
    // The default layout's nodes, in the dock emptied.
    void cut_homes(ImVec2 size);
    // `dock` as kept_ has it; false when it has it not.
    bool bring_back(ImGuiID dock);
    // Zeroes the nodes that went once their panels were dragged out: ImGui gives their IDs to others.
    void forget_gone();
    // The dock node of `home`, cut again from what is left there when its panels were moved away.
    ImGuiID home_node(Home home);

    std::array<State, PANELS.size()> states_;
    std::optional<Panel> front_;
    Arrangement kept_; // the dock's while it is away

    DockNodes nodes_; // of the default layout; no dock while it is away
};

} // namespace loupe::window
