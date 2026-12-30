#include "window/view_flight.hpp"

#include <algorithm>
#include <cmath>
#include <format>

#include "imgui.h"

namespace loupe::window {
namespace {

constexpr float CROSSING_S = 100.0F;
constexpr float BOOST = 5.0F;
constexpr float MAX_STEP_S = 0.05F;
constexpr float ZOOM_STEP = 1.15F;
constexpr float DRAG_PER_NOTCH = 30.0F;
constexpr fly_motion_tuning_t TUNING = FLY_MOTION_TUNING_DEFAULT_INIT;

void
pan(ViewFlight& flight, ImVec2 delta) {
    const ViewCamera& camera = flight.camera;
    const ImVec2 size = ImGui::GetItemRectSize();
    const vec3f_t shift =
        vec3f_sub(vec3f_scale(camera.up, delta.y * static_cast<float>(camera.height) / size.y / camera.fy),
                  vec3f_scale(camera.right, delta.x * static_cast<float>(camera.width) / size.x / camera.fx));
    transformf_translate(&flight.fly.pose, vec3f_scale(shift, flight.distance));
    flight.changed = true;
}

void
orbit(ViewFlight& flight, ImVec2 delta) {
    const vec3f_t pivot = vec3f_add(flight.camera.eye, vec3f_scale(flight.camera.forward, flight.distance));
    fly_motion_steer_t input{};
    input.look = {.x = delta.x, .y = delta.y};
    if (fly_motion_update(&flight.fly, &input, 0.0F)) {
        const vec3f_t forward = quatf_rotate(flight.fly.pose.rotation, vec3f_forward());
        flight.fly.pose.position = vec3f_sub(pivot, vec3f_scale(forward, flight.distance));
        flight.changed = true;
    }
}

void
zoom(ViewFlight& flight, float steps) {
    constexpr float MIN_NEAR_PLANES = 2.0F;
    constexpr float MAX_DIAGONALS = 1000.0F;
    const float next = std::clamp(flight.distance * std::pow(ZOOM_STEP, -steps), flight.camera.near_z * MIN_NEAR_PLANES,
                                  flight.diagonal * MAX_DIAGONALS);
    transformf_translate(&flight.fly.pose, vec3f_scale(flight.camera.forward, flight.distance - next));
    flight.distance = next;
    flight.changed = true;
}

void
fly(ViewFlight& flight) {
    const ImGuiIO& io = ImGui::GetIO();
    const fly_motion_steer_t input = flight_steer();
    const float boost = io.KeyShift ? BOOST : 1.0F;
    flight.changed |= fly_motion_update(&flight.fly, &input, std::min(io.DeltaTime, MAX_STEP_S) * boost);
    const std::string speed = std::format("Speed {:.3g} units/s", flight.fly.speed * boost);
    const ImVec2 corner = ImGui::GetItemRectMin();
    const float pad = ImGui::GetStyle().WindowPadding.x;
    const ImVec2 at{corner.x + pad, ImGui::GetItemRectMax().y - pad - ImGui::GetFontSize()};
    const ImVec2 size = ImGui::CalcTextSize(speed.c_str());
    const ImVec2 inset = ImGui::GetStyle().FramePadding;
    ImDrawList* draw = ImGui::GetWindowDrawList();
    draw->AddRectFilled({at.x - inset.x, at.y - inset.y}, {at.x + size.x + inset.x, at.y + size.y + inset.y},
                        ImGui::GetColorU32(ImGuiCol_PopupBg), ImGui::GetStyle().FrameRounding);
    draw->AddText(at, ImGui::GetColorU32(ImGuiCol_Text), speed.c_str());
}

} // namespace

void
start_camera(ViewFlight& flight, transformf_t pose, box3f_t scene) {
    const float speed = fly_motion_start_speed(scene);
    flight.fly = fly_motion_start(pose, speed, TUNING);
    flight.diagonal = speed * FLY_MOTION_CROSSING_S;
    flight.distance = flight.diagonal / 2;
}

void
start_flight(ViewFlight& flight, transformf_t pose, box3f_t box, float distance) {
    const float ratio = flight.fly.start_speed > 0 ? flight.fly.speed / flight.fly.start_speed : 1.0F;
    flight.diagonal = vec3f_length(vec3f_sub(box.hi, box.lo));
    flight.distance = distance;
    // A ground plane can reach far beyond the buildings. Limit its influence on walking speed.
    constexpr float HEIGHTS = 6.0F;
    constexpr float FLOOR_SHARE = 0.2F;
    const float span = std::clamp((box.hi.y - box.lo.y) * HEIGHTS, flight.diagonal * FLOOR_SHARE, flight.diagonal);
    flight.fly = fly_motion_start(pose, span / CROSSING_S, TUNING);
    flight.fly.speed *= ratio;
    flight.changed = true;
}

namespace {

bool
began_over(ImGuiMouseButton button) {
    const ImVec2 start = ImGui::GetIO().MouseClickedPos[button];
    const ImVec2 low = ImGui::GetItemRectMin();
    const ImVec2 high = ImGui::GetItemRectMax();
    return start.x >= low.x && start.x < high.x && start.y >= low.y && start.y < high.y;
}

void
inspect(ViewFlight& flight, const ImGuiIO& io, bool look) {
    flight.frame_selected = ImGui::IsKeyPressed(ImGuiKey_F, false);
    if (io.MouseWheel != 0) {
        zoom(flight, io.MouseWheel);
    } else if ((ImGui::IsMouseDragging(ImGuiMouseButton_Middle) && began_over(ImGuiMouseButton_Middle))
               || (look && !io.KeyAlt && ImGui::IsMouseDragging(ImGuiMouseButton_Left)
                   && began_over(ImGuiMouseButton_Left))) {
        pan(flight, io.MouseDelta);
    } else if (io.KeyAlt && ImGui::IsMouseDragging(ImGuiMouseButton_Left) && began_over(ImGuiMouseButton_Left)) {
        orbit(flight, io.MouseDelta);
    } else if (io.KeyAlt && ImGui::IsMouseDragging(ImGuiMouseButton_Right) && began_over(ImGuiMouseButton_Right)) {
        zoom(flight, (io.MouseDelta.x - io.MouseDelta.y) / DRAG_PER_NOTCH);
    }
}

} // namespace

fly_motion_steer_t
flight_steer() {
    const ImGuiIO& io = ImGui::GetIO();
    fly_motion_steer_t steer{};
    if (ImGui::IsMouseDown(ImGuiMouseButton_Right) && began_over(ImGuiMouseButton_Right)) {
        steer.look = {.x = io.MouseDelta.x, .y = io.MouseDelta.y};
        if (!io.WantTextInput) {
            const auto axis = [](ImGuiKey positive, ImGuiKey negative) {
                return (ImGui::IsKeyDown(positive) ? 1.0F : 0.0F) - (ImGui::IsKeyDown(negative) ? 1.0F : 0.0F);
            };
            steer.move = {.x = axis(ImGuiKey_D, ImGuiKey_A),
                          .y = axis(ImGuiKey_E, ImGuiKey_Q),
                          .z = axis(ImGuiKey_W, ImGuiKey_S)};
        }
    }
    if (ImGui::IsItemHovered()) {
        steer.wheel = io.MouseWheel;
    }
    return steer;
}

void
navigate(ViewFlight& flight, bool focused, bool look) {
    const ImGuiIO& io = ImGui::GetIO();
    const bool hovered = ImGui::IsItemHovered();
    const bool right = ImGui::IsMouseDown(ImGuiMouseButton_Right);
    const bool begin = ImGui::IsItemClicked(ImGuiMouseButton_Right);
    if (begin && !focused) {
        ImGui::SetWindowFocus();
    }
    flight.flying = right && !io.KeyAlt && (begin || (focused && flight.flying));
    if (flight.flying) {
        fly(flight);
        return;
    }
    if (hovered && !io.WantTextInput) {
        inspect(flight, io, look);
    }
}

} // namespace loupe::window
