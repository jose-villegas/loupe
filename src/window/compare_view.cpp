#include "window/compare_view.hpp"

#include <algorithm>
#include <cmath>
#include <cstddef>
#include <format>
#include <iterator>
#include <map>
#include <utility>

#include "imgui.h"
#include "paths.hpp"
#include "project/project.hpp"
#include "source/view_settings.hpp"
#include "window/flow.hpp"

namespace loupe::window {

namespace {

namespace fs = std::filesystem;
using source::Alignment;
using source::SourceMesh;

constexpr const char COMPARE[] = "Compare";
constexpr const char COMPARE_MENU[] = "compare";

// `from` behind `to`, its own indices moved past those there.
void
append(SourceMesh& to, SourceMesh from) {
    const auto vertices = static_cast<uint32_t>(to.vertices.size());
    const auto indices = static_cast<uint32_t>(to.indices.size());
    const auto rows = static_cast<uint32_t>(to.row_of.size());
    const auto objects = static_cast<uint32_t>(to.objects.size());
    const auto materials = static_cast<uint32_t>(to.materials.size());
    const auto images = static_cast<int>(to.images.size());
    std::ranges::for_each(from.indices, [vertices](uint32_t& index) { index += vertices; });
    std::ranges::for_each(from.row_of, [rows](uint32_t& row) { row += rows; });
    for (source::SourceRange& range : from.ranges) {
        range.first_index += indices;
        range.object += objects;
        range.material += materials;
    }
    for (source::SourceObject& object : from.objects) {
        object.first_row += rows;
    }
    for (source::SourceMaterial& material : from.materials) {
        for (int* const image : {&material.base_colour, &material.opacity}) {
            *image += *image == source::SourceMaterial::NO_IMAGE ? 0 : images;
        }
    }
    const auto move_behind = [](auto& all, auto& more) {
        all.insert(all.end(), std::make_move_iterator(more.begin()), std::make_move_iterator(more.end()));
    };
    move_behind(to.vertices, from.vertices);
    move_behind(to.indices, from.indices);
    move_behind(to.row_of, from.row_of);
    move_behind(to.ranges, from.ranges);
    move_behind(to.objects, from.objects);
    move_behind(to.materials, from.materials);
    move_behind(to.images, from.images);
    to.images_missing += from.images_missing;
}

// `file` whole, its images sought where the viewer last said they are.
std::optional<SourceMesh>
read_located(const fs::path& file, const fs::path& config, std::string* why, const std::stop_token& stop) {
    std::optional<SourceMesh> mesh = source::read_source(file, why, stop);
    if (!mesh) {
        return std::nullopt;
    }
    const fs::path textures = source::view_settings(config, file).textures;
    if (mesh->images_missing > 0 && !textures.empty()) {
        (void)source::locate_images(*mesh, textures);
    }
    return mesh;
}

mat4f_t
matrix_of(const Alignment& alignment) {
    const float s = alignment.scale;
    const vec3f_t& at = alignment.shift;
    return {{{s, 0, 0, at.x}, {0, s, 0, at.y}, {0, 0, s, at.z}, {0, 0, 0, 1}}};
}

// The scene's own sources, each read once, and a part for every object that draws one.
bool
read_sources(const ReferenceAsk& ask, const std::vector<project::DrawnMesh>& drawn, SourceMesh& all,
             ReferenceRead& read, const std::stop_token& stop) {
    std::map<fs::path, ReferencePart> sources;
    for (const project::DrawnMesh& each : drawn) {
        auto found = sources.find(each.source);
        if (found == sources.end()) {
            std::optional<SourceMesh> mesh = read_located(each.source, ask.config, &read.why, stop);
            if (!mesh) {
                return false;
            }
            const ReferencePart whole = {.object = {},
                                         .first_object = static_cast<uint32_t>(all.objects.size()),
                                         .objects = static_cast<uint32_t>(mesh->objects.size()),
                                         .to_object = draw::SOURCE_MIRROR};
            append(all, std::move(*mesh));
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
    std::optional<SourceMesh> other = read_located(ask.other, ask.config, &read.why, stop);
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
                                  .to_object = mat4f_mul(draw::SOURCE_MIRROR, matrix_of(*read.alignment))});
        }
    }
    read.name = utf8(ask.other.filename());
    all = std::move(*other);
    return true;
}

// How many times its own size a frame shows in `room`: a whole number, each
// engine pixel a sharp square, or under one where it does not fit.
float
zoom_in(const FrameTexture& board, ImVec2 room) {
    const float fits =
        std::min(room.x / static_cast<float>(board.width()), room.y / static_cast<float>(board.height()));
    return fits >= 1.0F ? std::floor(fits) : std::max(fits, 0.01F);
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
    view.reference = MeshView::make(gpu, *read.picture, why);
    if (view.reference == nullptr) {
        return std::nullopt;
    }
    view.name = std::move(read.name);
    view.parts = std::move(read.parts);
    view.alignment = read.alignment;
    return view;
}

void
draw_reference(CompareView& view, const Frames& frames,
               int width, // NOLINT(bugprone-easily-swappable-parameters): width, then height
               int height) {
    std::optional<ViewCamera> camera = frames.view_camera();
    if (!camera) {
        return;
    }
    std::vector<draw::MeshPart> standing;
    for (const ReferencePart& part : view.parts) {
        if (const std::optional<mat4f_t> world = frames.world(part.object)) {
            standing.push_back({.first_object = part.first_object,
                                .objects = part.objects,
                                .to_world = mat4f_mul(*world, part.to_object)});
        }
    }
    view.reference->drawing().place(std::move(standing));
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
    const float zoom = zoom_in(board, room);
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
