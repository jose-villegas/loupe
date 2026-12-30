#include "window/observer.hpp"

#include "imgui.h"
#include "imgui_internal.h"
#include "window/flow.hpp"
#include "window/theme.hpp"

namespace loupe::window {

namespace {

// The observer checkbox's label.
constexpr const char OBSERVER[] = "observer";

float
axis(ImGuiKey positive, ImGuiKey negative) {
    return (ImGui::IsKeyDown(positive) ? 1.0F : 0.0F) - (ImGui::IsKeyDown(negative) ? 1.0F : 0.0F);
}

} // namespace

float
observer_start_speed(box3f_t scene) {
    if (box3f_is_empty(scene)) {
        return FLY_MOTION_START_SPEED;
    }
    return vec3f_length(vec3f_sub(scene.hi, scene.lo)) / OBSERVER_CROSSING_S;
}

fly_motion_steer_t
observer_steer() {
    const ImGuiIO& io = ImGui::GetIO();
    fly_motion_steer_t steer{};
    const bool began_over =
        ImRect(ImGui::GetItemRectMin(), ImGui::GetItemRectMax()).Contains(io.MouseClickedPos[ImGuiMouseButton_Right]);
    if (ImGui::IsMouseDown(ImGuiMouseButton_Right) && began_over) {
        steer.look = {.x = io.MouseDelta.x, .y = io.MouseDelta.y};
        if (!io.WantTextInput) {
        steer.move = {
            .x = axis(ImGuiKey_D, ImGuiKey_A), .y = axis(ImGuiKey_E, ImGuiKey_Q), .z = axis(ImGuiKey_W, ImGuiKey_S)};
        }
    }
    if (ImGui::IsItemHovered()) {
        steer.wheel = io.MouseWheel;
    }
    return steer;
}

void
draw_observer_toggle(const Frames& frames, Observer& observer) {
    if (!frames.can_observe()) {
        return;
    }
    flow(check_width(OBSERVER));
    const bool was = observer.on;
    checkbox(OBSERVER, &observer.on);
    if (observer.on && !was) {
        observer.flight = {};
        start_camera(observer.flight, frames.observer_pose().value_or(transformf_identity()), frames.scene_box());
    }
}

} // namespace loupe::window
