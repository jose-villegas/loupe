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
    if (!io.WantTextInput) {
        steer.move = {
            .x = axis(ImGuiKey_D, ImGuiKey_A), .y = axis(ImGuiKey_E, ImGuiKey_Q), .z = axis(ImGuiKey_W, ImGuiKey_S)};
    }
    include_mouse(steer);
    return steer;
}

void
include_mouse(fly_motion_steer_t& steer) {
    const ImGuiIO& io = ImGui::GetIO();
    const bool began_over =
        ImRect(ImGui::GetItemRectMin(), ImGui::GetItemRectMax()).Contains(io.MouseClickedPos[ImGuiMouseButton_Right]);
    if (ImGui::IsMouseDown(ImGuiMouseButton_Right) && began_over) {
        steer.look = {.x = io.MouseDelta.x, .y = io.MouseDelta.y};
    }
    if (ImGui::IsItemHovered()) {
        steer.wheel = io.MouseWheel;
    }
}

bool
drive_observer(Observer& observer, const fly_motion_steer_t& steer, float dt_seconds) {
    return fly_motion_update(&observer.fly, &steer, dt_seconds);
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
        observer.fly = fly_motion_start(frames.observer_pose().value_or(observer.fly.pose),
                                        observer_start_speed(frames.scene_box()), OBSERVER_TUNING);
    }
}

} // namespace loupe::window
