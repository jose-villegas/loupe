#include "window/dock_panels.hpp"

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

// The Viewport's node, whatever was docked around it.
ImGuiID
middle(ImGuiID dock) {
    const ImGuiDockNode* node = ImGui::DockBuilderGetCentralNode(dock);
    return node != nullptr ? node->ID : 0;
}

ImGuiID
first_there(ImGuiID node, ImGuiID other) {
    return node != 0 ? node : other;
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
    dock_ = 0;
}

void
DockPanels::leave_project() {
    for (const PanelRow& row : PANELS) {
        if (row.needs != nullptr) {
            start(row);
        }
        at(row.panel).homeward = true;
    }
    dock_ = 0;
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
    if (dock_ == 0) {
        dock_ = dock;
        ImGui::DockBuilderRemoveNode(dock);
        ImGui::DockBuilderAddNode(dock, ImGuiDockNodeFlags_DockSpace);
        ImGui::DockBuilderSetNodeSize(dock, size);
        column_ = left_ = left_below_ = rest_ = upper_ = bottom_ = right_ = below_viewport_ = 0;
        for (const Home home : {Home::Left, Home::LeftBelow, Home::Bottom, Home::Right}) {
            home_node(home);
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
    for (ImGuiID* id : {&column_, &left_, &left_below_, &rest_, &upper_, &bottom_, &right_, &below_viewport_}) {
        ImGuiDockNode* node = ImGui::DockBuilderGetNode(*id);
        if (node == nullptr || ImGui::DockNodeGetRootNode(node)->ID != dock_) {
            *id = 0;
        }
    }
}

ImGuiID
DockPanels::home_node(Home home) {
    const auto column = [this] { return cut(column_, dock_, ImGuiDir_Left, OUTLINER_SHARE, &rest_); };
    const ImGuiID beside = first_there(rest_, dock_);
    switch (home) {
        case Home::Floating: break;
        case Home::Middle: return middle(dock_);
        case Home::Left: return cut(left_, column(), ImGuiDir_Up, 1 - BOTTOM_SHARE, &left_below_);
        case Home::LeftBelow: return cut(left_below_, column(), ImGuiDir_Down, BOTTOM_SHARE, &left_);
        case Home::Bottom: return cut(bottom_, beside, ImGuiDir_Down, BOTTOM_SHARE, &upper_);
        case Home::Right: return cut(right_, first_there(upper_, beside), ImGuiDir_Right, INSPECTOR_SHARE);
        case Home::BelowViewport: return cut(below_viewport_, middle(dock_), ImGuiDir_Down, CONSOLE_SHARE);
    }
    return 0;
}

} // namespace loupe::window
