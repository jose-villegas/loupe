#include "window/compare_view.hpp"

#include <algorithm>
#include <cmath>
#include <cstddef>
#include <format>
#include <iterator>
#include <map>
#include <utility>

#include "engine/engine_frame.hpp"
#include "imgui.h"
#include "paths.hpp"
#include "project/project.hpp"
#include "source/align.hpp"
#include "source/view_settings.hpp"
#include "window/flow.hpp"

namespace loupe::window {

namespace {

namespace fs = std::filesystem;
using source::Alignment;
using source::SourceMesh;

constexpr const char COMPARE[] = "Compare";
constexpr const char COMPARE_MENU[] = "compare";

// The scene's own sources, each read once, and a part for every object that draws one.
bool
read_sources(const ReferenceAsk& ask, const std::vector<project::DrawnMesh>& drawn, SourceMesh& all,
             ReferenceRead& read, const std::stop_token& stop) {
    std::map<fs::path, ReferencePart> sources;
    for (const project::DrawnMesh& each : drawn) {
        auto found = sources.find(each.source);
        if (found == sources.end()) {
            std::optional<SourceMesh> mesh = source::read_located(
                each.source, source::view_settings(ask.config, each.source).textures, &read.why, stop);
            if (!mesh) {
                return false;
            }
            const ReferencePart whole = {.object = {},
                                         .first_object = static_cast<uint32_t>(all.objects.size()),
                                         .objects = static_cast<uint32_t>(mesh->objects.size()),
                                         .to_object = Z_MIRROR};
            source::append(all, std::move(*mesh));
            found = sources.emplace(each.source, whole).first;
        }
        read.parts.push_back(found->second);
        read.parts.back().object = each.object;
    }
    read.name =
        sources.size() == 1 ? utf8(sources.begin()->first.filename()) : std::format("{} source files", sources.size());
    return true;
}

// Another version, laid over the one of the scene's sources it shares the most names with.
bool
read_other(const ReferenceAsk& ask, const std::vector<project::DrawnMesh>& drawn, SourceMesh& all, ReferenceRead& read,
           const std::stop_token& stop) {
    std::optional<SourceMesh> other =
        source::read_located(ask.other, source::view_settings(ask.config, ask.other).textures, &read.why, stop);
    if (!other) {
        return false;
    }
    std::map<fs::path, std::optional<Alignment>> sources;
    fs::path nearest;
    for (const project::DrawnMesh& each : drawn) {
        if (sources.contains(each.source)) {
            continue;
        }
        const std::optional<SourceMesh> mesh = source::read_source(each.source, &read.why, stop);
        const std::optional<Alignment> over =
            mesh ? source::align_by_name({.from = other->objects, .to = mesh->objects}, &read.why) : std::nullopt;
        sources.emplace(each.source, over);
        if (over && (!read.alignment || over->matched > read.alignment->matched)) {
            read.alignment = over;
            nearest = each.source;
        }
    }
    if (!read.alignment) {
        return false;
    }
    for (const project::DrawnMesh& each : drawn) {
        if (each.source == nearest) {
            read.parts.push_back({.object = each.object,
                                  .first_object = 0,
                                  .objects = static_cast<uint32_t>(other->objects.size()),
                                  .to_object = mat4f_mul(Z_MIRROR, source::to_matrix(*read.alignment))});
        }
    }
    read.name = utf8(ask.other.filename());
    all = std::move(*other);
    return true;
}

void
caption(const char* text) {
    ImGui::TextDisabled("%s", text);
    ImGui::SetItemTooltip("%s", text);
}

} // namespace

ReferenceRead
read_reference(const ReferenceAsk& ask, const std::stop_token& stop) {
    ReferenceRead read;
    const std::vector<project::DrawnMesh> drawn = project::drawn_meshes(ask.scene);
    if (drawn.empty()) {
        read.why = std::format("{} draws no mesh made from a source file", utf8(ask.scene.filename()));
        return read;
    }
    SourceMesh all;
    if (!(ask.other.empty() ? read_sources(ask, drawn, all, read, stop) : read_other(ask, drawn, all, read, stop))) {
        return read;
    }
    std::vector<std::optional<source::Texels>> images = source::read_images(all, ask.unpack, stop);
    read.picture = draw::SourcePicture{.mesh = std::move(all), .images = std::move(images)};
    return read;
}

std::optional<CompareView>
open_compare(Gpu& gpu, ReferenceRead read, std::string* why) {
    if (!read.picture) {
        *why = read.why;
        return std::nullopt;
    }
    CompareView view;
    view.reference = MeshView::make(gpu, std::move(*read.picture), why);
    if (view.reference == nullptr) {
        return std::nullopt;
    }
    view.name = std::move(read.name);
    view.parts = std::move(read.parts);
    view.alignment = read.alignment;
    return view;
}

std::vector<draw::MeshPart>
placed_parts(const std::vector<ReferencePart>& parts, const Frames& frames, const std::string* selected) {
    std::vector<draw::MeshPart> standing;
    uint32_t id = 0;
    for (const ReferencePart& part : parts) {
        ++id;
        if (const std::optional<mat4f_t> world = frames.world(part.object)) {
            standing.push_back({.first_object = part.first_object,
                                .objects = part.objects,
                                .to_world = mat4f_mul(*world, part.to_object),
                                .instance_id = selected == nullptr ? 0U : id,
                                .selected = selected != nullptr && part.object == *selected});
        }
    }
    return standing;
}

void
draw_reference(CompareView& view, const Frames& frames,
               int width, // NOLINT(bugprone-easily-swappable-parameters): width, then height
               int height) {
    std::optional<ViewCamera> camera = frames.view_camera();
    if (!camera) {
        return;
    }
    view.reference->drawing().place(placed_parts(view.parts, frames));
    const float across = static_cast<float>(width) / static_cast<float>(camera->width);
    const float down = static_cast<float>(height) / static_cast<float>(camera->height);
    camera->fx *= across;
    camera->cx *= across;
    camera->fy *= down;
    camera->cy *= down;
    camera->width = width;
    camera->height = height;
    view.reference->draw(*camera);
    view.drawn = frames.drawn();
    view.width = width;
    view.height = height;
}

CompareAsk
draw_compare_menu(bool comparing, std::optional<double> reading) {
    CompareAsk ask = CompareAsk::None;
    if (reading) {
        const std::string wait = std::format("Reading the source... {:.0f} s", *reading);
        flow(text_width(wait.c_str()));
        ImGui::AlignTextToFramePadding();
        ImGui::TextDisabled("%s", wait.c_str());
        return ask;
    }
    flow(button_width(COMPARE));
    if (ImGui::Button(COMPARE)) {
        ImGui::OpenPopup(COMPARE_MENU);
    }
    ImGui::SetItemTooltip("Show the scene beside the meshes it was made from");
    if (ImGui::BeginPopup(COMPARE_MENU)) {
        if (ImGui::MenuItem("Compare with source")) {
            ask = CompareAsk::Sources;
        }
        ImGui::SetItemTooltip("The source files its imports name");
        if (ImGui::MenuItem("Compare with...")) {
            ask = CompareAsk::Other;
        }
        ImGui::SetItemTooltip("Another version of one, such as the author's original, placed by the names both share");
        if (ImGui::MenuItem("Stop comparing", nullptr, false, comparing)) {
            ask = CompareAsk::Stop;
        }
        ImGui::EndPopup();
    }
    return ask;
}

FrameRect
draw_compare(CompareView& view, const FrameTexture& board, const Frames& frames, bool observed) {
    const ImVec2 at = ImGui::GetCursorPos();
    const float gap = ImGui::GetStyle().ItemSpacing.x;
    const ImVec2 whole = ImGui::GetContentRegionAvail();
    const float half = std::max(1.0F, (whole.x - gap) / 2.0F);
    caption("What the board draws");
    const ImVec2 room = {half, std::max(1.0F, ImGui::GetContentRegionAvail().y)};
    const float zoom = fit_zoom(board, room);
    const float top = ImGui::GetCursorPosY();
    const FrameRect rect = draw_frame(board, zoom, room);

    const float right = at.x + half + gap;
    ImGui::SetCursorPos({right, at.y});
    caption(std::format("{}, under Loupe's own light", view.name).c_str());
    const ImVec2 size = {rect.max.x - rect.min.x, rect.max.y - rect.min.y};
    ImGui::SetCursorPos(
        {right + std::max(0.0F, (room.x - size.x) / 2.0F), top + std::max(0.0F, (room.y - size.y) / 2.0F)});
    if (observed) {
        hint("The frame is seen from outside its camera. Turn Observe off to see the source beside it.");
        return rect;
    }
    const ImVec2 pixels = ImGui::GetIO().DisplayFramebufferScale;
    const int width = std::max(1, static_cast<int>(size.x * pixels.x));
    const int height = std::max(1, static_cast<int>(size.y * pixels.y));
    if (view.drawn != frames.drawn() || view.width != width || view.height != height || view.reference->waiting()) {
        draw_reference(view, frames, width, height);
    }
    const ImTextureRef picture = view.reference->picture();
    if (picture.GetTexID() == ImTextureID_Invalid) {
        hint("The graphics card has no room for the picture");
        return rect;
    }
    ImGui::Image(picture, size);
    return rect;
}

void
observe_compare(const CompareView& view, Observed& seen) {
    seen.compare = view.name;
    seen.compare_parts = static_cast<int>(view.parts.size());
    seen.compare_matched = view.alignment ? view.alignment->matched : 0;
}

} // namespace loupe::window
