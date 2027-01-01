#include "window/source_view.hpp"

#include <algorithm>
#include <array>
#include <cmath>
#include <cstddef>
#include <format>
#include <limits>
#include <utility>
#include <vector>

#include "engine/engine_frame.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "ui/flow.hpp"
#include "ui/theme.hpp"
#include "window/outliner.hpp"

namespace loupe::window {

namespace {

using source::SourceMesh;
using source::SourceObject;
using source::SourceRange;
using source::Up;

constexpr const char UP_LABEL[] = "Up";
constexpr const char LOCATE[] = "Locate textures...";
// The vertical field of view, 50 degrees: near a person's of a picture at a desk.
constexpr float VIEW_RADIANS = 50.0F * MATH_TAU / 360.0F;
// The first view looks from in front, to the right and above.
constexpr vec3f_t FIRST_LOOK = {.x = -0.55F, .y = -0.45F, .z = 1.0F};
// How much of the picture the mesh fills in it.
constexpr float FIRST_FILL = 0.95F;
// The near plane, as a share of the box's diagonal: close enough to walk into any room of a town.
constexpr float NEAR_SHARE = 1.0e-5F;

mat4f_t
placement(const SourceView& shown) {
    return mat4f_mul(Z_MIRROR, source::upright(shown.settings.up));
}

// The whole mesh's box where the view stands it.
box3f_t
standing_box(const SourceView& shown) {
    const mat4f_t to_world = placement(shown);
    box3f_t box = box3f_empty();
    for (const SourceObject& object : shown.mesh().objects) {
        if (!box3f_is_empty(object.box)) {
            box = box3f_extend(box3f_extend(box, mat4f_apply(&to_world, object.box.lo)),
                               mat4f_apply(&to_world, object.box.hi));
        }
    }
    return box;
}

// How far `points` reach past a view of slope `slope` from the origin, to one
// side and to the other.
struct Reach {
    float more = -std::numeric_limits<float>::infinity();
    float less = -std::numeric_limits<float>::infinity();

    void
    hold(float across, float ahead, float slope) {
        more = std::max(more, across - (slope * ahead));
        less = std::max(less, -across - (slope * ahead));
    }
};

// The nearest point a camera turned as `rotation` sees every object's box from, in a square picture.
vec3f_t
seeing_all(const SourceView& shown, quatf_t rotation) {
    const mat4f_t to_world = placement(shown);
    const vec3f_t right = quatf_rotate(rotation, {.x = 1.0F, .y = 0.0F, .z = 0.0F});
    const vec3f_t up = quatf_rotate(rotation, {.x = 0.0F, .y = 1.0F, .z = 0.0F});
    const vec3f_t forward = quatf_rotate(rotation, {.x = 0.0F, .y = 0.0F, .z = 1.0F});
    const float slope = std::tan(VIEW_RADIANS / 2.0F) * FIRST_FILL;
    Reach across;
    Reach above;
    for (const SourceObject& object : shown.mesh().objects) {
        const box3f_t& box = object.box;
        if (box3f_is_empty(box)) {
            continue;
        }
        for (int corner = 0; corner < BOX3_CORNERS; corner++) {
            const vec3f_t at = mat4f_apply(&to_world, box3f_corner(box, corner));
            across.hold(vec3f_dot(at, right), vec3f_dot(at, forward), slope);
            above.hold(vec3f_dot(at, up), vec3f_dot(at, forward), slope);
        }
    }
    const float back = std::max(across.more + across.less, above.more + above.less) / 2.0F / slope;
    return vec3f_sub(vec3f_add(vec3f_scale(right, (across.more - across.less) / 2.0F),
                               vec3f_scale(up, (above.more - above.less) / 2.0F)),
                     vec3f_scale(forward, back));
}

// Stands the camera where the first view shows the whole mesh.
void
see_whole(SourceView& shown) {
    const box3f_t box = standing_box(shown);
    transformf_t pose = transformf_identity();
    pose.rotation = quatf_looking(vec3f_normalize(FIRST_LOOK), {.x = 0.0F, .y = 1.0F, .z = 0.0F});
    pose.position = seeing_all(shown, pose.rotation);
    start_camera(shown.flight, pose, box);
    shown.flight.distance = vec3f_length(vec3f_sub(vec3f_scale(vec3f_add(box.lo, box.hi), 0.5F), pose.position));
    shown.flight.changed = true;
    shown.view->drawing().place({{.first_object = 0,
                                  .objects = static_cast<uint32_t>(shown.mesh().objects.size()),
                                  .to_world = placement(shown)}});
}

ViewCamera
camera_of(const ViewFlight& shown, int width, int height) {
    const auto axis = [&shown](vec3f_t unit) { return quatf_rotate(shown.fly.pose.rotation, unit); };
    const float focal = static_cast<float>(height) / 2.0F / std::tan(VIEW_RADIANS / 2.0F);
    return {.eye = shown.fly.pose.position,
            .right = axis({.x = 1.0F, .y = 0.0F, .z = 0.0F}),
            .up = axis({.x = 0.0F, .y = 1.0F, .z = 0.0F}),
            .forward = axis({.x = 0.0F, .y = 0.0F, .z = 1.0F}),
            .fx = focal,
            .fy = focal,
            .cx = static_cast<float>(width) / 2.0F,
            .cy = static_cast<float>(height) / 2.0F,
            .near_z = shown.diagonal * NEAR_SHARE,
            .width = width,
            .height = height};
}

// The object whose rows hold `row`.
std::optional<size_t>
object_of(const SourceMesh& mesh, uint32_t row) {
    const auto found = std::ranges::find_if(mesh.objects, [row](const SourceObject& each) {
        return row >= each.first_row && row < each.first_row + each.rows;
    });
    return found == mesh.objects.end() ? std::nullopt
                                       : std::optional(static_cast<size_t>(found - mesh.objects.begin()));
}

void
select(SourceView& shown, std::optional<size_t> object) {
    shown.selected = object;
    shown.view->drawing().highlight(object ? std::optional(static_cast<uint32_t>(*object)) : std::nullopt);
    shown.flight.changed = true;
}

// The Up menu, and what the file lacks with the button that mends it.
SourceAsk
draw_bar(const SourceView& shown) {
    SourceAsk ask;
    ImGui::SetNextItemWidth(ImGui::CalcTextSize("+Y").x + ImGui::GetFrameHeight() * 2.0F);
    if (ImGui::BeginCombo(UP_LABEL, source::UP_NAMES.at(static_cast<size_t>(shown.settings.up)))) {
        for (size_t i = 0; i < source::UP_NAMES.size(); i++) {
            const auto up = static_cast<Up>(i);
            // manual: data, the axes
            if (ImGui::Selectable(source::UP_NAMES.at(i), up == shown.settings.up)) {
                ask.up = up;
            }
        }
        ImGui::EndCombo();
    }
    if (shown.mesh().images_missing > 0) {
        ui::flow(ui::button_width(LOCATE));
        ask.locate = ImGui::Button(LOCATE);
        ImGui::SetItemTooltip("%d of its %zu images are not where the file says; pick the folder they are in",
                              shown.mesh().images_missing, shown.mesh().images.size());
    }
    const char* const note = "The source, under Loupe's own light: not what the board draws";
    ui::flow(ui::text_width(note));
    ImGui::AlignTextToFramePadding();
    ImGui::TextDisabled("%s", note);
    return ask;
}

} // namespace

SourceRead
read_source_picture(
    const std::filesystem::path& file, // NOLINT(bugprone-easily-swappable-parameters): file, then folder
    const std::filesystem::path& textures, bool unpack, const std::stop_token& stop) {
    SourceRead read;
    std::optional<SourceMesh> mesh = source::read_located(file, textures, &read.why, stop);
    if (!mesh) {
        return read;
    }
    std::vector<std::optional<source::Texels>> images = source::read_images(*mesh, unpack, stop);
    read.picture = draw::SourcePicture{.mesh = std::move(*mesh), .images = std::move(images)};
    return read;
}

std::optional<SourceView>
open_source_view(Gpu& gpu, const std::filesystem::path& file, const source::ViewSettings& settings, SourceRead read,
                 std::string* why) {
    SourceView shown;
    shown.view = MeshView::from_read(gpu, std::move(read), why);
    if (shown.view == nullptr) {
        return std::nullopt;
    }
    shown.file = file;
    shown.settings = settings;
    see_whole(shown);
    return shown;
}

void
turn_source(SourceView& shown, Up up) {
    shown.settings.up = up;
    see_whole(shown);
}

void
frame_box(ViewFlight& flight, box3f_t box) {
    ViewCamera camera = flight.camera;
    if (camera.width == 0) {
        const ImVec2 room = ImGui::GetContentRegionAvail();
        camera = camera_of(flight, std::max(1, static_cast<int>(room.x)), std::max(1, static_cast<int>(room.y)));
    }
    constexpr float FILL = 0.8F;
    const float across = FILL * static_cast<float>(camera.width) / (2 * camera.fx);
    const float above = FILL * static_cast<float>(camera.height) / (2 * camera.fy);
    transformf_t pose = transformf_identity();
    pose.rotation = flight.diagonal > 0 ? flight.fly.pose.rotation
                                        : quatf_looking(vec3f_normalize(FIRST_LOOK), {.x = 0, .y = 1, .z = 0});
    const vec3f_t right = quatf_rotate(pose.rotation, {1, 0, 0});
    const vec3f_t up = quatf_rotate(pose.rotation, {0, 1, 0});
    const vec3f_t forward = quatf_rotate(pose.rotation, {0, 0, 1});
    const vec3f_t centre = vec3f_scale(vec3f_add(box.lo, box.hi), 0.5F);
    float back = 0;
    for (int corner = 0; corner < BOX3_CORNERS; ++corner) {
        const vec3f_t point = vec3f_sub(box3f_corner(box, corner), centre);
        const float extent =
            std::max(std::abs(vec3f_dot(point, right)) / across, std::abs(vec3f_dot(point, up)) / above);
        back = std::max(back, std::max(extent, camera.near_z) - vec3f_dot(point, forward));
    }
    pose.position = vec3f_sub(centre, vec3f_scale(forward, back));
    start_flight(flight, pose, box, back);
}

std::optional<FrameRect>
draw_flight_picture(ViewFlight& shown, MeshView& view, bool look) {
    const ImVec2 room = ImGui::GetContentRegionAvail();
    const ImVec2 pixels = ImGui::GetIO().DisplayFramebufferScale;
    const int width = std::max(1, static_cast<int>(room.x * pixels.x));
    const int height = std::max(1, static_cast<int>(room.y * pixels.y));
    // Drawn again only when something moved: a still view costs the GPU nothing.
    if (shown.changed || view.waiting() || shown.camera.width != width || shown.camera.height != height) {
        shown.camera = camera_of(shown, width, height);
        view.draw(shown.camera);
        shown.changed = false;
    }
    const ImTextureRef picture = view.picture();
    if (!view.samples() && picture.GetTexID() == ImTextureID_Invalid) {
        ui::hint("The graphics card has no room for the picture");
        return std::nullopt;
    }
    ImGui::Image(picture, {static_cast<float>(width) / pixels.x, static_cast<float>(height) / pixels.y});
    navigate(shown, ImGui::IsWindowFocused(), look);
    return FrameRect{.min = ImGui::GetItemRectMin(), .max = ImGui::GetItemRectMax()};
}

std::optional<Pixel>
draw_flight(ViewFlight& shown, MeshView& view) {
    const auto frame = draw_flight_picture(shown, view);
    if (frame && ImGui::IsItemClicked() && !ImGui::GetIO().KeyAlt && !shown.flying) {
        const ImVec2 at = ImGui::GetMousePos(), pixels = ImGui::GetIO().DisplayFramebufferScale;
        return Pixel{.x = static_cast<int>((at.x - frame->min.x) * pixels.x),
                     .y = static_cast<int>((at.y - frame->min.y) * pixels.y)};
    }
    return std::nullopt;
}

SourceAsk
draw_source(SourceView& shown) {
    const SourceAsk ask = draw_bar(shown);
    if (std::exchange(shown.flight.frame_selected, false)) {
        const box3f_t local = shown.selected ? shown.mesh().objects.at(*shown.selected).box : box3f_empty();
        if (box3f_is_empty(local)) {
            frame_box(shown.flight, standing_box(shown));
        } else {
            const mat4f_t world = placement(shown);
            frame_box(shown.flight, box3f_extend(box3f_extend(box3f_empty(), mat4f_apply(&world, local.lo)),
                                                 mat4f_apply(&world, local.hi)));
        }
    }
    if (const auto click = draw_flight(shown.flight, *shown.view)) {
        const std::optional<uint32_t> row = shown.view->drawing().row_at(click->x, click->y);
        select(shown, row ? object_of(shown.mesh(), *row) : std::nullopt);
    }
    if (shown.selected && ui::clear_selection_key()) {
        select(shown, std::nullopt);
    }
    return ask;
}

static void
filter_objects(SourceView& shown, const ImGuiTextFilter& filter) {
    if (!filter.IsActive() || shown.filtered_for == filter.InputBuf) {
        return;
    }
    shown.filtered_for = filter.InputBuf;
    shown.matches.clear();
    const auto& objects = shown.mesh().objects;
    for (size_t i = 0; i < objects.size(); i++) {
        if (mesh_matches(filter, objects[i].name)) {
            shown.matches.push_back(i);
        }
    }
}

void
draw_source_outliner(SourceView& shown, const ImGuiTextFilter& filter) {
    filter_objects(shown, filter);
    const auto& objects = shown.mesh().objects;
    // A file holds thousands of objects: only the rows in sight are drawn.
    ImGuiListClipper rows;
    rows.Begin(static_cast<int>(filter.IsActive() ? shown.matches.size() : objects.size()));
    while (rows.Step()) {
        for (int i = rows.DisplayStart; i < rows.DisplayEnd; i++) {
            const auto index = static_cast<size_t>(i);
            const size_t object = filter.IsActive() ? shown.matches[index] : index;
            ImGui::PushID(static_cast<int>(object)); // two objects may share a name
            if (mesh_row(objects[object].name, shown.selected == object)) {
                select(shown, object);
            }
            ImGui::PopID();
        }
    }
}

void
draw_source_inspector(const SourceView& shown) {
    const SourceMesh& mesh = shown.mesh();
    if (!shown.selected) {
        ImGui::Text("%zu objects", mesh.objects.size());
        ImGui::Text("%zu triangles", mesh.row_of.size());
        ImGui::Text("%zu materials, %zu images", mesh.materials.size(), mesh.images.size());
        ui::hint("Click an object in the Viewport or the Outliner");
        return;
    }
    const size_t index = *shown.selected;
    const SourceObject& object = mesh.objects[index];
    ImGui::TextWrapped("%s", object.name.c_str());
    ImGui::Text("%u triangles", object.rows);
    if (!box3f_is_empty(object.box)) {
        const vec3f_t size = vec3f_sub(object.box.hi, object.box.lo);
        ImGui::Text("%.3g x %.3g x %.3g", static_cast<double>(size.x), static_cast<double>(size.y),
                    static_cast<double>(size.z));
        ImGui::SetItemTooltip("its box along the file's own axes, in the file's units (a .fbx in metres)");
    }
    ImGui::SeparatorText("Materials");
    for (const SourceRange& range : mesh.ranges) {
        if (range.object == index) {
            const source::SourceMaterial& material = mesh.materials[range.material];
            ImGui::Bullet();
            ImGui::TextWrapped("%s, %u triangles%s", material.name.c_str(), range.index_count / 3,
                               material.cut_out ? ", cut-out" : "");
        }
    }
}

void
observe_source(const SourceView& shown, Observed& seen) {
    seen.source_objects = static_cast<int>(shown.mesh().objects.size());
    seen.source_triangles = static_cast<int>(shown.mesh().row_of.size());
    seen.source_images_missing = shown.mesh().images_missing;
    seen.source_up = source::UP_NAMES.at(static_cast<size_t>(shown.settings.up));
    seen.source_selected = shown.selected ? shown.mesh().objects[*shown.selected].name : "";
    seen.eye = shown.flight.fly.pose.position;
    seen.forward = quatf_rotate(shown.flight.fly.pose.rotation, {.x = 0.0F, .y = 0.0F, .z = 1.0F});
    seen.scene_diagonal = static_cast<double>(shown.flight.diagonal);
    seen.fly_speed = static_cast<double>(shown.flight.fly.speed);
}

} // namespace loupe::window
