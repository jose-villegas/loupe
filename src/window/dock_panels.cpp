#include "window/dock_panels.hpp"

#include <utility>

#include "imgui_internal.h"

namespace loupe::window {

namespace {

// The Inspector takes its share after the left column. Both columns split at the same height.
constexpr float OUTLINER_SHARE = 0.22F;
constexpr float INSPECTOR_SHARE = 0.26F;
// At 1280 × 800 and 150%, leave the 368 px image at full size below the tools.
constexpr float BOTTOM_SHARE = 0.365F;
// The Console's share of the viewport's height, when it opens under it.
constexpr float CONSOLE_SHARE = 0.35F;

// `node`, cut `share` wide off `from` at `side` when it is not there, split already or not; what is left goes to `rest`.
ImGuiID
cut(ImGuiID& node, ImGuiID from, ImGuiDir side, float share, ImGuiID* rest = nullptr) {
    if (node == 0) {
        node = ImGui::DockBuilderSplitNode(from, side, share, nullptr, rest);
    }
    return node;
}

ImGuiID
first_there(ImGuiID node, ImGuiID other) {
    return node != 0 ? node : other;
}

// The central node in `node`, 0 for none. ImGui's own search finds it only once the dock was drawn.
ImGuiID
central(const ImGuiDockNode* node) {
    if (node == nullptr) {
        return 0;
    }
    if (node->IsLeafNode()) {
        return node->IsCentralNode() ? node->ID : 0;
    }
    return first_there(central(node->ChildNodes[0]), central(node->ChildNodes[1]));
}

// The Viewport's node, whatever was docked around it.
ImGuiID
middle(ImGuiID dock) {
    return central(ImGui::DockBuilderGetNode(dock));
}

} // namespace

void
DockPanels::start(const PanelRow& row) {
    State& state = at(row.panel);
    state.open = row.starts;
    state.homeward = true;
}

void
DockPanels::reset() {
    for (const PanelRow& row : PANELS) {
        start(row);
    }
    front_.reset();
    kept_ = {};
    nodes_ = {};
}

Arrangement
DockPanels::arrangement() const {
    Arrangement now;
    now.nodes = nodes_;
    for (const PanelRow& row : PANELS) {
        const State& state = at(row.panel);
        now.panels[row.window.name] = {.open = state.open && !row.with_scene, .homeward = state.homeward, .window = ""};
    }
    read_windows(now);
    if (laid_out() || kept_.nodes.dock == 0) {
        return now;
    }
    // What is docked floats while the dock is away: it stands where the dock had it.
    now.docking = kept_.docking;
    now.nodes = kept_.nodes;
    for (const auto& [name, stand] : kept_.panels) {
        Arrangement::Stand& panel = now.panels[name];
        if (stand.docked() || panel.docked()) {
            panel.window = stand.window;
        }
    }
    return now;
}

void
DockPanels::restore(Arrangement kept) {
    reset();
    for (const PanelRow& row : PANELS) {
        if (const auto found = kept.panels.find(row.window.name); found != kept.panels.end()) {
            at(row.panel).open = found->second.open || !row.closes;
            at(row.panel).homeward = found->second.homeward;
        }
    }
    kept_ = std::move(kept);
    put_windows(kept_);
}

void
DockPanels::put_away() {
    if (laid_out()) {
        kept_ = arrangement();
        nodes_ = {};
    }
}

bool
DockPanels::bring_back(ImGuiID dock) {
    if (kept_.nodes.dock != dock) {
        return false;
    }
    kept_ = arrangement(); // with what was moved while the dock was away
    put_windows(kept_);
    nodes_ = kept_.nodes;
    return middle(nodes_.dock) != 0;
}

void
DockPanels::cut_homes(ImVec2 size) {
    const ImGuiID dock = nodes_.dock;
    ImGui::DockBuilderRemoveNode(dock);
    ImGui::DockBuilderAddNode(dock, ImGuiDockNodeFlags_DockSpace);
    ImGui::DockBuilderSetNodeSize(dock, size);
    nodes_ = {.dock = dock};
    for (const Home home : {Home::Left, Home::LeftBelow, Home::Bottom, Home::Right}) {
        home_node(home);
    }
}

void
DockPanels::tick() {
    for (State& state : states_) {
        state.drawn = state.begun;
        state.begun = false;
    }
}

void
DockPanels::bring(Panel panel) {
    at(panel).open = true;
    front_ = panel;
}

void
DockPanels::close(Panel panel) {
    at(panel).open = false;
    at(panel).homeward = true;
}

void
DockPanels::toggle(Panel panel) {
    if (is_open(panel)) {
        close(panel);
    } else {
        bring(panel);
    }
}

std::vector<std::string>
DockPanels::shown_names() const {
    std::vector<std::string> names;
    for (const PanelRow& row : PANELS) {
        if (shown(row.panel)) {
            names.emplace_back(row.window.name);
        }
    }
    return names;
}

bool
DockPanels::begin(Panel panel, ImGuiWindowFlags flags) {
    const PanelRow& row = PANELS.at(static_cast<size_t>(panel));
    State& state = at(panel);
    if (front_ == panel) {
        ImGui::SetNextWindowFocus();
        front_.reset();
    }
    state.begun = true;
    const bool visible = ImGui::Begin(row.window.title, row.closes ? &state.open : nullptr, flags);
    if (!state.open) {
        close(panel);
    }
    return visible;
}

void
DockPanels::lay_out(ImGuiID dock, ImVec2 size) {
    if (!laid_out()) {
        if (!bring_back(dock)) {
            nodes_.dock = dock;
            cut_homes(size);
        }
    }
    forget_gone();
    bool docked = false;
    for (const PanelRow& row : PANELS) {
        State& state = at(row.panel);
        if (state.open && state.homeward) {
            const ImGuiID node = home_node(row.home);
            // Settings made for a window not drawn yet would take its first size from it.
            if (node != 0 || ImGui::FindWindowByName(row.window.title) != nullptr) {
                ImGui::DockBuilderDockWindow(row.window.title, node);
            }
            state.homeward = false;
            docked = true;
        }
    }
    if (docked) {
        ImGui::DockBuilderFinish(dock);
    }
}

void
DockPanels::forget_gone() {
    for (ImGuiID* id : {&nodes_.column, &nodes_.left, &nodes_.left_below, &nodes_.rest, &nodes_.upper, &nodes_.bottom,
                        &nodes_.right, &nodes_.below_viewport}) {
        ImGuiDockNode* node = ImGui::DockBuilderGetNode(*id);
        if (node == nullptr || ImGui::DockNodeGetRootNode(node)->ID != nodes_.dock) {
            *id = 0;
        }
    }
}

ImGuiID
DockPanels::home_node(Home home) {
    const auto column = [this] { return cut(nodes_.column, nodes_.dock, ImGuiDir_Left, OUTLINER_SHARE, &nodes_.rest); };
    const ImGuiID beside = first_there(nodes_.rest, nodes_.dock);
    switch (home) {
        case Home::Floating: break;
        case Home::Middle: return middle(nodes_.dock);
        case Home::Left: return cut(nodes_.left, column(), ImGuiDir_Up, 1 - BOTTOM_SHARE, &nodes_.left_below);
        case Home::LeftBelow: return cut(nodes_.left_below, column(), ImGuiDir_Down, BOTTOM_SHARE, &nodes_.left);
        case Home::Bottom: return cut(nodes_.bottom, beside, ImGuiDir_Down, BOTTOM_SHARE, &nodes_.upper);
        case Home::Right: return cut(nodes_.right, first_there(nodes_.upper, beside), ImGuiDir_Right, INSPECTOR_SHARE);
        case Home::BelowViewport: return cut(nodes_.below_viewport, middle(nodes_.dock), ImGuiDir_Down, CONSOLE_SHARE);
    }
    return 0;
}

} // namespace loupe::window
