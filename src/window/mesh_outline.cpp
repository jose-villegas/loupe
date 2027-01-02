// The dashed selection overlay, traced around the visible pixels of a mesh.
#define IMGUI_DEFINE_MATH_OPERATORS
#include "window/mesh_view.hpp"

#include <algorithm>
#include <array>
#include <cmath>

#include "imgui_internal.h"

namespace loupe::window {
namespace {

using Contours = std::vector<std::vector<ImVec2>>;
constexpr ImU32 ORANGE = IM_COL32(255, 158, 68, 255);

std::vector<uint8_t>
selected_pixels(std::span<const uint32_t> ids, const source::SourceMesh& mesh, MeshView::Selection selected) {
    std::vector<uint8_t> mask(ids.size());
    if (selected.source_object) {
        const auto& object = mesh.objects.at(*selected.source_object);
        std::ranges::transform(ids, mask.begin(), [&](uint32_t id) {
            return id != 0 && mesh.row_of[id - 1] - object.first_row < object.rows;
        });
    } else {
        std::ranges::transform(ids, mask.begin(), [id = selected.instance](uint32_t pixel) { return pixel == id; });
    }
    return mask;
}

constexpr std::array<uint8_t, 4> EDGE{1, 2, 4, 8};

// Each boundary edge points with the selected pixels on its right.
void
add_edges(std::span<uint8_t> edges, std::span<const uint8_t> mask, size_t x, size_t y, size_t width, size_t height) {
    const size_t stride = width + 1;
    const size_t i = y * width + x, corner = y * stride + x;
    edges[corner] |= (y == 0 || !mask[i - width]) ? EDGE[0] : 0;
    edges[corner + 1] |= (x + 1 == width || !mask[i + 1]) ? EDGE[1] : 0;
    edges[corner + stride + 1] |= (y + 1 == height || !mask[i + width]) ? EDGE[2] : 0;
    edges[corner + stride] |= (x == 0 || !mask[i - 1]) ? EDGE[3] : 0;
}

std::vector<uint8_t>
boundaries(std::span<const uint8_t> mask, size_t width, size_t height) {
    std::vector<uint8_t> edges((width + 1) * (height + 1));
    for (size_t y = 0; y < height; ++y) {
        for (size_t x = 0; x < width; ++x) {
            if (mask[y * width + x] != 0) {
                add_edges(edges, mask, x, y, width, height);
            }
        }
    }
    return edges;
}

size_t
next_edge(uint8_t choices, // NOLINT(bugprone-easily-swappable-parameters): available edge bits
          size_t incoming) {
    // At a diagonal contact, turn right to keep the two islands separate.
    for (const size_t turn : {1U, 0U, 3U, 2U}) {
        const size_t choice = (incoming + turn) % EDGE.size();
        if ((choices & EDGE[choice]) != 0) {
            return choice;
        }
    }
    return 0;
}

std::vector<ImVec2>
follow(std::vector<uint8_t>& edges,
       size_t stride, // NOLINT(bugprone-easily-swappable-parameters): row length, then starting offset
       size_t start) {
    const auto row = static_cast<ptrdiff_t>(stride);
    const std::array<ptrdiff_t, 4> step{1, row, -1, -row};
    std::vector<ImVec2> points;
    size_t corner = start;
    size_t last = EDGE.size();
    size_t direction = next_edge(edges.at(corner), 0);
    do {
        if (direction != last) {
            const size_t y = corner / stride;
            points.emplace_back(static_cast<float>(corner % stride), static_cast<float>(y));
        }
        edges[corner] ^= EDGE[direction];
        corner = static_cast<size_t>(static_cast<ptrdiff_t>(corner) + step[direction]);
        last = direction;
        direction = next_edge(edges[corner], last);
    } while (corner != start);
    return points;
}

Contours
contours(std::span<const uint8_t> mask, size_t width, size_t height) {
    auto edges = boundaries(mask, width, height);
    Contours paths;
    for (size_t start = 0; start < edges.size(); ++start) {
        while (edges[start] != 0) {
            paths.push_back(follow(edges, width + 1, start));
        }
    }
    return paths;
}

struct Dash {
    ImDrawList& draw;
    float phase;
    float scale;

    void segment(ImVec2 from, ImVec2 to);
};

void
Dash::segment(ImVec2 from, ImVec2 to) {
    const float on = 7.0F * scale;
    const float period = 12.0F * scale;
    const ImVec2 delta = to - from;
    const float length = std::hypot(delta.x, delta.y);
    float at = 0.0F;
    while (at < length) {
        const bool lit = phase < on;
        const float span = (lit ? on : period) - phase;
        const float end = std::min(at + span, length);
        if (lit) {
            draw.PathLineToMergeDuplicate(from + delta * (at / length));
            draw.PathLineToMergeDuplicate(from + delta * (end / length));
        }
        if (span <= length - at) {
            phase = lit ? on : 0.0F;
            if (lit) {
                draw.PathStroke(ORANGE, 1.35F * scale);
            }
        } else {
            phase += length - at;
        }
        at = end;
    }
}

void
draw_contours(const Contours& paths, const ImRect& rect, ImVec2 pixel, bool animate) {
    constexpr ImU32 RIM = IM_COL32(39, 27, 21, 255);
    ImDrawList& draw = *ImGui::GetWindowDrawList();
    const float scale = ImGui::GetStyle().FontScaleDpi * ImGui::GetStyle().FontScaleMain;
    const float phase =
        animate ? static_cast<float>(std::fmod(12.0 - std::fmod(ImGui::GetTime() * 8.0, 12.0), 12.0)) : 0.0F;
    draw.PushClipRect(rect.Min, rect.Max, true);
    for (const auto& points : paths) {
        for (const ImVec2 p : points) {
            draw.PathLineTo(rect.Min + p * pixel);
        }
        draw.PathStroke(RIM, 2.8F * scale, ImDrawFlags_Closed);

        Dash dash{.draw = draw, .phase = phase * scale, .scale = scale};
        ImVec2 from = rect.Min + points.back() * pixel;
        for (const ImVec2 p : points) {
            const ImVec2 to = rect.Min + p * pixel;
            dash.segment(from, to);
            from = to;
        }
        draw.PathStroke(ORANGE, 1.35F * scale);
    }
    draw.PopClipRect();
}

} // namespace

void
MeshView::outline(ImVec2 min, ImVec2 max, Selection selection, bool animate) {
    const uint64_t raster = drawing_->raster_revision();
    if (outlined_ != selection) {
        contours_.clear();
        outlined_ = selection;
        outline_revision_ = 0;
        // A copy left over from before a long period without a selection is stale.
        outline_after_ = std::max(outline_after_, std::max(raster, uint64_t{1}) - 1);
    }
    if ((selection.instance == 0 && !selection.source_object) || !ImGui::IsItemVisible()) {
        return;
    }
    if (waiting_ || raster != outline_revision_) {
        gpu_.before_panels([this](VkCommandBuffer commands) { drawing_->copy_ids(commands); });
    }
    // The raster for this tick is still queued. Keep its predecessor's contour
    // until the asynchronous copy of a newer raster arrives.
    const auto ids = drawing_->visible_ids();
    const auto width = static_cast<size_t>(width_), height = static_cast<size_t>(height_);
    if (ids.revision != outline_revision_ && ids.revision > outline_after_ && ids.pixels.size() == width * height) {
        contours_ = contours(selected_pixels(ids.pixels, drawing_->mesh(), selection), width, height);
        outline_revision_ = ids.revision;
    }
    draw_contours(contours_, {min, max}, (max - min) / ImVec2(static_cast<float>(width_), static_cast<float>(height_)),
                  animate);
}

} // namespace loupe::window
