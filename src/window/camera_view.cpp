#include "window/camera_view.hpp"

#include <algorithm>
#include <cmath>
#include <utility>

#include "ui/theme.hpp"

namespace loupe::window {

namespace {

// Of the panel: the picture's height, and the most it may take of either side.
constexpr float HEIGHT_SHARE = 0.25F, MOST_SHARE = 0.4F;
// The height it keeps in a small panel, the least worth drawing, and the gap to the panel's edges, at 100% scale.
constexpr float KEPT_PX = 64.0F, LEAST_PX = 40.0F, INSET_PX = 10.0F;
constexpr float EDGE_PX = 1.0F, HOVERED_EDGE_PX = 2.0F;
// A picture this late is shown dimmed until the next.
constexpr std::chrono::milliseconds LATE{250};
constexpr float DIMMED = 0.45F;

// Asks for the moment `frames` shows, when it is another than the one asked for.
void
ask_for(CameraView& view, const Frames& frames) {
    if (view.main_seen == frames.drawn() && std::get<std::string>(view.asked) == view.camera
        && std::get<int>(view.asked) == view.shrink) {
        return;
    }
    view.main_seen = frames.drawn();
    auto now = frames.moment();
    if (!now) {
        return;
    }
    const CameraView::Told told{now->edited, now->t_ms, view.camera, view.shrink};
    if (told == view.asked) {
        return;
    }
    if (view.asked == view.drawn) {
        view.current_at = std::chrono::steady_clock::now();
    }
    view.asked = told;
    view.view->ask(std::move(*now), view.camera, view.shrink);
}

void
take_picture(CameraView& view) {
    const auto picture = view.view->take();
    if (!picture) {
        return;
    }
    const Frame frame = picture->frame();
    if (view.texture == nullptr || view.texture->width() != frame.width || view.texture->height() != frame.height) {
        view.texture = std::make_unique<FrameTexture>(view.gpu, frame);
    } else {
        view.texture->upload(frame);
    }
    view.drawn = {picture->edited, picture->t_ms, picture->camera, picture->shrink};
    view.draw_ms = picture->draw_ms;
    view.current_at = std::chrono::steady_clock::now();
}

} // namespace

std::string
corner_camera(const Editor& editor, const Frames& frames) {
    const std::string& selected = editor.selected;
    if (!editor.marks.shown || selected.empty() || !frames.camera(selected)
        || (frames.following() && frames.is_active(selected))) {
        return {};
    }
    return selected;
}

void
step_camera_view(CameraView& view, const Frames& frames, const Options& options) {
    if (view.camera.empty() || view.camera == view.failed) {
        return;
    }
    if (view.view == nullptr) {
        view.view = std::make_unique<SecondView>(options, frames.built());
    }
    if (view.view->failed()) {
        view.failed = view.camera;
        return;
    }
    ask_for(view, frames);
    take_picture(view);
}

bool
draw_camera_view(CameraView& view, const Frame& frame, const ImRect& panel) {
    view.shown = false;
    if (view.camera.empty() || frame.width <= 0 || frame.height <= 0) {
        return false;
    }
    const float dpi = ImGui::GetStyle().FontScaleDpi;
    const float shape = static_cast<float>(frame.width) / static_cast<float>(frame.height);
    const float most = MOST_SHARE * std::min(panel.GetHeight(), panel.GetWidth() / shape);
    const float height = std::floor(std::min(std::max(panel.GetHeight() * HEIGHT_SHARE, KEPT_PX * dpi), most));
    if (height < LEAST_PX * dpi) {
        return false;
    }
    view.shrink = std::max(1, static_cast<int>(static_cast<float>(frame.height) / height));
    if (view.texture == nullptr || std::get<std::string>(view.drawn) != view.camera) {
        return false;
    }
    view.shown = true;
    const ImVec2 size(std::floor(height * shape), height);
    ImGui::SetCursorScreenPos({panel.Max.x - size.x - INSET_PX * dpi, panel.Max.y - size.y - INSET_PX * dpi});
    // A child owns the mouse where it lies over the picture, as the toolbox does.
    ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, ImVec2());
    bool clicked = false;
    if (ImGui::BeginChild("Camera view", size, ImGuiChildFlags_None,
                          ImGuiWindowFlags_NoScrollbar | ImGuiWindowFlags_NoScrollWithMouse)) {
        clicked = ImGui::InvisibleButton("Look through", size);
        const bool hovered = ImGui::IsItemHovered();
        ImGui::SetItemTooltip("Look through %s", view.camera.c_str());
        const ImVec2 min = ImGui::GetItemRectMin(), max = ImGui::GetItemRectMax();
        ImDrawList& draw = *ImGui::GetWindowDrawList();
        const bool late = view.asked != view.drawn && std::chrono::steady_clock::now() - view.current_at > LATE;
        draw.AddRectFilled(min, max, IM_COL32_BLACK);
        draw.AddImage(view.texture->ref(), min, max, {0, 0}, {1, 1},
                      ImGui::GetColorU32(IM_COL32_WHITE, late ? DIMMED : 1));
        const float pad = ImGui::GetStyle().FramePadding.y;
        const ImVec2 name = ImGui::CalcTextSize(view.camera.c_str());
        const ImVec2 low(min.x, max.y - name.y - pad), high(std::min(min.x + name.x + pad * 4, max.x), max.y);
        draw.AddRectFilled(low, high, ui::MARK_DISC, ImGui::GetStyle().FrameRounding, ImDrawFlags_RoundTopRight);
        const ImVec4 clip(min.x, min.y, max.x - pad, max.y);
        draw.AddText(nullptr, 0, {low.x + pad * 2, low.y + pad / 2}, ui::MARK, view.camera.c_str(), nullptr, 0, &clip);
        const float edge = (hovered ? HOVERED_EDGE_PX : EDGE_PX) * dpi;
        draw.AddRect(min, max, ui::SELECTED_MARK, 0, edge);
    }
    ImGui::EndChild();
    ImGui::PopStyleVar();
    return clicked;
}

} // namespace loupe::window
