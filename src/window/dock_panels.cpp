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

// Cuts `share` of `node` off at `side`, split already or not; what is left goes to `rest`.
ImGuiID
cut(ImGuiID node, ImGuiDir side, float share, ImGuiID* rest = nullptr) {
    return ImGui::DockBuilderSplitNode(node, side, share, nullptr, rest);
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
    // A node goes once its panels are dragged out, and ImGui gives its ID to another.
    for (ImGuiID* id : {&column_, &left_, &left_below_, &rest_, &upper_, &bottom_, &right_, &below_viewport_}) {
        ImGuiDockNode* node = ImGui::DockBuilderGetNode(*id);
        if (node == nullptr || ImGui::DockNodeGetRootNode(node)->ID != dock) {
            *id = 0;
        }
    }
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

ImGuiID
DockPanels::home_node(Home home) {
    if ((home == Home::Left || home == Home::LeftBelow) && column_ == 0) {
        column_ = cut(dock_, ImGuiDir_Left, OUTLINER_SHARE, &rest_);
    }
    switch (home) {
        case Home::Floating: return 0;
        case Home::Middle: return ImGui::DockBuilderGetCentralNode(dock_)->ID;
        case Home::Left:
            if (left_ == 0) {
                left_ = cut(column_, ImGuiDir_Up, 1 - BOTTOM_SHARE, &left_below_);
            }
            return left_;
        case Home::LeftBelow:
            if (left_below_ == 0) {
                left_below_ = cut(column_, ImGuiDir_Down, BOTTOM_SHARE, &left_);
            }
            return left_below_;
        case Home::Bottom:
            if (bottom_ == 0) {
                bottom_ = cut(rest_ != 0 ? rest_ : dock_, ImGuiDir_Down, BOTTOM_SHARE, &upper_);
            }
            return bottom_;
        case Home::Right:
            if (right_ == 0) {
                const ImGuiID beside = rest_ != 0 ? rest_ : dock_;
                right_ = cut(upper_ != 0 ? upper_ : beside, ImGuiDir_Right, INSPECTOR_SHARE);
            }
            return right_;
        case Home::BelowViewport:
            if (below_viewport_ == 0) {
                below_viewport_ = cut(ImGui::DockBuilderGetCentralNode(dock_)->ID, ImGuiDir_Down, CONSOLE_SHARE);
            }
            return below_viewport_;
    }
    return 0;
}

} // namespace loupe::window
