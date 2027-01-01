#include "window/compare_view.hpp"

#include <algorithm>
#include <cmath>
#include <cstddef>
#include <format>
#include <functional>
#include <iterator>
#include <map>
#include <set>
#include <utility>

#include "engine/engine_frame.hpp"
#include "imgui.h"
#include "paths.hpp"
#include "project/project.hpp"
#include "source/align.hpp"
#include "source/view_settings.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "window/source_fetch.hpp"

namespace loupe::window {

namespace {

namespace fs = std::filesystem;
using source::Alignment;
using source::SourceMesh;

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

bool
same_camera(const ViewCamera& a, const ViewCamera& b) {
    return a.width == b.width && a.height == b.height && a.fx == b.fx && a.fy == b.fy && a.cx == b.cx && a.cy == b.cy
           && a.near_z == b.near_z && vec3f_equal(a.eye, b.eye) && vec3f_equal(a.right, b.right)
           && vec3f_equal(a.up, b.up) && vec3f_equal(a.forward, b.forward);
}

// Compare the decoded inputs across the GPU upload and the optional CPU reload.
// Both reads use the same texture format, even on a GPU with block compression.
size_t
signature(const draw::SourcePicture& picture) {
    size_t result = 0;
    const auto mix = [&](size_t value) { result = result * 16777619U + value; };
    const auto buffer = [&](const auto& values) {
        const auto bytes = std::as_bytes(std::span(values));
        mix(std::hash<std::string_view>{}({reinterpret_cast<const char*>(bytes.data()), bytes.size()}));
    };
    const auto& mesh = picture.mesh;
    buffer(mesh.vertices);
    buffer(mesh.indices);
    buffer(mesh.ranges);
    mix(mesh.objects.size());
    for (const auto& material : mesh.materials) {
        buffer(material.colour);
        mix(static_cast<size_t>(material.base_colour));
        mix(static_cast<size_t>(material.opacity));
        mix(material.cut_out);
    }
    for (const auto& image : picture.images) {
        mix(image.has_value());
        if (image) {
            mix(image->width);
            mix(image->height);
            mix(static_cast<size_t>(image->format));
            buffer(image->bytes);
        }
    }
    return result;
}

} // namespace

ReferenceRead
read_reference(const ReferenceAsk& ask, const std::stop_token& stop) {
    ReferenceRead read;
    read.ask = ask;
    read.lighting = project::read_lighting(ask.scene);
    std::vector<project::DrawnMesh> drawn = project::drawn_meshes(ask.scene);
    if (drawn.empty()) {
        read.why = std::format("{} draws no mesh made from a source file", utf8(ask.scene.filename()));
        return read;
    }
    std::set<fs::path> left_out;
    std::erase_if(drawn, [&](const project::DrawnMesh& each) {
        const bool unread = !source::reads(each.source);
        if (unread) {
            left_out.insert(each.source);
        }
        return unread;
    });
    if (drawn.empty()) {
        read.why = std::format("{} draws only Blender files, which Loupe cannot read", utf8(ask.scene.filename()));
        return read;
    }
    if (ask.other.empty()) {
        read.left_out.assign(left_out.begin(), left_out.end());
    }
    if (ask.demos != nullptr && !ensure_sources(*ask.demos, missing_sources(ask.scene), &read.why, stop)) {
        return read;
    }
    SourceMesh all;
    if (!(ask.other.empty() ? read_sources(ask, drawn, all, read, stop) : read_other(ask, drawn, all, read, stop))) {
        return read;
    }
    std::vector<std::optional<source::Texels>> images = source::read_images(all, ask.unpack, stop);
    read.picture = draw::SourcePicture{.mesh = std::move(all), .images = std::move(images)};
    if (!stop.stop_requested()) {
        read.signature = signature(*read.picture);
    }
    return read;
}

std::optional<CompareView>
open_compare(Gpu& gpu, ReferenceRead read, std::string* why) {
    CompareView view;
    view.signature = read.signature;
    view.ask = std::move(read.ask);
    view.lighting = std::move(read.lighting);
    view.name = std::move(read.name);
    view.parts = std::move(read.parts);
    view.left_out = std::move(read.left_out);
    view.alignment = read.alignment;
    view.reference = MeshView::from_read(gpu, std::move(read), why);
    if (view.reference == nullptr) {
        return std::nullopt;
    }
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
    const float across = static_cast<float>(width) / static_cast<float>(camera->width);
    const float down = static_cast<float>(height) / static_cast<float>(camera->height);
    camera->fx *= across;
    camera->cx *= across;
    camera->fy *= down;
    camera->cy *= down;
    camera->width = width;
    camera->height = height;
    view.drawn = frames.drawn();
    MeshView& mesh = *view.reference;
    auto placed = placed_parts(view.parts, frames);
    if (!std::ranges::equal(placed, mesh.drawing().parts(), draw::same_geometry)) {
        mesh.drawing().place(std::move(placed));
    } else if (!mesh.waiting() && same_camera(*camera, mesh.camera())) {
        return;
    }
    mesh.draw(*camera);
}

bool
draw_reading(BackgroundJob<ReferenceRead>& job, std::string_view label, const SourceProgress& fetching) {
    const bool ending = job.cancelled();
    const auto wait = fetching && !ending ? *fetching : ui::wait_notice(ending ? "Cancelling" : label, job.elapsed_s());
    if (wait.text.empty()) {
        return false;
    }
    if (ImGui::GetCursorPosY() > ImGui::GetCursorStartPos().y) {
        ui::flow(ui::wait_size(wait, !ending).x);
    }
    ImGui::PushID("reading"); // the panel may show another wait's Cancel
    const bool cancel = ui::draw_wait_notice(wait, !ending);
    ImGui::PopID();
    if (cancel) {
        job.cancel();
    }
    return cancel;
}

CompareAsk
draw_compare_menu(bool comparing, BackgroundJob<ReferenceRead>& reading, const SourceProgress& fetching) {
    CompareAsk ask = CompareAsk::None;
    if (reading.running()) {
        (void)draw_reading(reading, "Reading the source", fetching);
        return ask;
    }
    ui::flow(ImGui::GetFrameHeight());
    if (ui::tool_button("Compare", ui::icon::COMPARE, comparing, "Compare: show the scene beside its source meshes")) {
        ImGui::OpenPopup(COMPARE_MENU);
    }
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
    if (fetching) {
        if (!fetching->text.empty()) {
            ui::flow(ui::wait_size(*fetching, true).x);
        }
        ImGui::PushID("fetching"); // apart from another wait's Cancel
        ask = ui::draw_wait_notice(*fetching, true) ? CompareAsk::StopFetch : ask;
        ImGui::PopID();
    }
    return ask;
}

static bool
over_board(float edge) {
    if (ImGui::IsMouseDown(ImGuiMouseButton_Right)) {
        return ImGui::GetIO().MouseClickedPos[ImGuiMouseButton_Right].x < edge;
    }
    return ImGui::IsItemHovered();
}

static void
refresh_reference(CompareView& view, const Frames& frames, ImVec2 size) {
    const ImVec2 pixels = ImGui::GetIO().DisplayFramebufferScale;
    const int width = std::max(1, static_cast<int>(size.x * pixels.x));
    const int height = std::max(1, static_cast<int>(size.y * pixels.y));
    const ViewCamera& camera = view.reference->camera();
    if (view.drawn != frames.drawn() || camera.width != width || camera.height != height || view.reference->waiting()) {
        draw_reference(view, frames, width, height);
    }
    trace_after_layout(view);
}

FrameRect
draw_compare(CompareView& view, const FrameTexture& board, const Frames& frames, bool observed, ViewFlight* flight,
             bool look) {
    draw_left_out(view); // above both pictures, so they stay level
    const ImVec2 at = ImGui::GetCursorPos();
    const float gap = ImGui::GetStyle().ItemSpacing.x;
    const ImVec2 whole = ImGui::GetContentRegionAvail();
    const float half = std::max(1.0F, (whole.x - gap) / 2.0F);
    caption("What the board draws");
    const ImVec2 room = {half, std::max(1.0F, ImGui::GetContentRegionAvail().y)};
    const float zoom = fit_zoom(board, room);
    const float top = ImGui::GetCursorPosY();
    const FrameRect rect = draw_frame(board, zoom, room);
    const bool left = over_board(rect.max.x);
    if (flight && (observed || left)) {
        navigate(*flight, ImGui::IsWindowFocused(), look);
    }

    const float right = at.x + half + gap;
    const ImVec2 size = {rect.max.x - rect.min.x, rect.max.y - rect.min.y};
    if (!observed && flight) {
        refresh_reference(view, frames, size);
    }
    ImGui::SetCursorPos({right, at.y});
    caption(std::format("{}, {}", view.name,
                        view.reference->samples() || (view.trace && view.trace->gpu) ? "path traced"
                                                                                     : "under Loupe's own light")
                .c_str());
    ImGui::SetCursorPos(
        {right + std::max(0.0F, (room.x - size.x) / 2.0F), top + std::max(0.0F, (room.y - size.y) / 2.0F)});
    if (observed) {
        ui::hint("The frame is seen from outside its camera. Turn Observe off to see the source beside it.");
        return rect;
    }
    const ImTextureRef picture = view.reference->picture();
    if (!view.reference->samples() && picture.GetTexID() == ImTextureID_Invalid) {
        ui::hint("The graphics card has no room for the picture");
        return rect;
    }
    ImGui::Image(picture, size);
    if (flight && !left) {
        navigate(*flight, ImGui::IsWindowFocused(), look);
    }
    return rect;
}

std::string
left_out_line(const CompareView& view) {
    if (view.left_out.empty()) {
        return {};
    }
    return std::format("Not shown: {}. Loupe cannot read Blender files.",
                       view.left_out.size() == 1 ? utf8(view.left_out.front().filename())
                                                 : std::format("{} source files", view.left_out.size()));
}

void
draw_left_out(const CompareView& view) {
    if (view.left_out.empty()) {
        return;
    }
    ui::hint(left_out_line(view).c_str());
    std::string paths;
    for (const fs::path& each : view.left_out) {
        paths += (paths.empty() ? "" : "\n") + utf8(each);
    }
    ImGui::SetItemTooltip("%s", paths.c_str());
}

void
observe_compare(const CompareView& view, Observed& seen) {
    seen.compare = view.name;
    seen.compare_samples = view.reference->samples();
    seen.compare_parts = static_cast<int>(view.parts.size());
    seen.compare_left_out = left_out_line(view);
    seen.compare_matched = view.alignment ? view.alignment->matched : 0;
}

} // namespace loupe::window
