// The Frame debugger's row as it docks: Scenes, the view picker, then the
// timeline. However wide the dock, the scrubber is at least
// TIMELINE_MIN_EMS font sizes wide and ends inside the window.
#include <cstdio>
#include <vector>

#include "engine/frames.hpp"
#include "imgui.h"
#include "window/panels.hpp"

namespace {

using loupe::window::TIMELINE_MIN_EMS;

// The dock's widths, in font sizes: the doc pictures' 480 points at 13, and narrower.
constexpr float WIDTHS_EMS[] = {60.0F, 37.0F, 25.0F, 18.0F};
constexpr float HEIGHT_EMS = 10.0F;
constexpr int LAST_FRAME = 29;

int failures = 0;

void
expect(bool ok, const char* what, float width_ems) {
    std::fprintf(stderr, "timeline_test: %s at %.0f font sizes %s\n", what, static_cast<double>(width_ems),
                 ok ? "ok" : "FAILED");
    failures += ok ? 0 : 1;
}

// The scrubber's left and right edges, and the window's right edge, after one
// frame of the row in a window `width_ems` font sizes wide.
struct Measured {
    float left, right, window_right;
};

Measured
row(float width_ems) {
    const float em = ImGui::GetFontSize();
    ImGui::NewFrame();
    ImGui::SetNextWindowPos({0.0F, 0.0F});
    ImGui::SetNextWindowSize({width_ems * em, HEIGHT_EMS * em});
    ImGui::Begin("Frame debugger", nullptr, ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoMove);
    // As run_window.cpp's draw_debugger lays it out; the observer is off for `shaded`.
    (void)ImGui::Button("Scenes");
    ImGui::SameLine();
    int view = 0;
    const std::vector<loupe::DebugView> views = {{.id = 0, .name = "shaded"}, {.id = 1, .name = "meshlets"}};
    (void)loupe::window::draw_view_picker(views, &view);
    ImGui::SameLine();
    loupe::window::Timeline timeline;
    loupe::window::draw_timeline_row(0, 0, LAST_FRAME, timeline);
    const Measured measured = {.left = ImGui::GetItemRectMin().x,
                               .right = ImGui::GetItemRectMax().x,
                               .window_right = ImGui::GetWindowPos().x + ImGui::GetWindowSize().x};
    ImGui::End();
    ImGui::Render();
    return measured;
}

} // namespace

int
main() {
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.DisplaySize = {1000.0F, 1000.0F};
    // Nothing is drawn, so the atlas needs no renderer to build it up front.
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    (void)row(WIDTHS_EMS[0]);
    for (const float width : WIDTHS_EMS) {
        const Measured m = row(width);
        const float em = ImGui::GetFontSize();
        expect(m.right - m.left >= (TIMELINE_MIN_EMS * em) - 1.0F, "the scrubber is at least its least width", width);
        expect(m.right <= m.window_right, "the scrubber ends inside the window", width);
    }
    ImGui::DestroyContext();
    return failures == 0 ? 0 : 1;
}
