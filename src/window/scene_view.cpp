#include "window/scene_view.hpp"

#include <algorithm>
#include <utility>

#include "window/flow.hpp"
#include "window/icons.hpp"
#include "window/scene_marks.hpp"

namespace loupe::window {
namespace {

bool
same_placement(const draw::MeshPart& a, const draw::MeshPart& b) {
    return a.instance_id == b.instance_id && a.selected == b.selected && draw::same_geometry(a, b);
}

box3f_t
placed_box(const CompareView& sources, const std::vector<draw::MeshPart>& placed, const std::string& object) {
    const auto& objects = sources.reference->drawing().mesh().objects;
    box3f_t box = box3f_empty();
    for (const draw::MeshPart& part : placed) {
        if (!object.empty() && sources.parts.at(part.instance_id - 1).object != object) {
            continue;
        }
        for (uint32_t i = 0; i < part.objects; ++i) {
            const box3f_t local = objects.at(part.first_object + i).box;
            if (!box3f_is_empty(local)) {
                for (int corner = 0; corner < BOX3_CORNERS; ++corner) {
                    box = box3f_extend(box, mat4f_apply(&part.to_world, box3f_corner(local, corner)));
                }
            }
        }
    }
    return box;
}

void
frame(SceneView& scene, const CompareView& sources, const Frames& frames, const std::string& object) {
    box3f_t box = placed_box(sources, scene.placed, object);
    if (box3f_is_empty(box) && !object.empty()) {
        if (const auto world = frames.world(object)) {
            box = box3f_extend(box, mat4f_apply(&*world, {}));
        }
    }
    if (box3f_is_empty(box)) {
        return;
    }
    if (vec3f_length(vec3f_sub(box.hi, box.lo)) == 0) {
        // A camera or light has only an origin. Show a little of the scene around it.
        constexpr float SHARE = 0.05F;
        const box3f_t whole = placed_box(sources, scene.placed, {});
        const float radius = box3f_is_empty(whole) ? 1.0F : SHARE * vec3f_length(vec3f_sub(whole.hi, whole.lo));
        const float extent = radius > 0 ? radius : 1.0F;
        const vec3f_t half{extent, extent, extent};
        box.lo = vec3f_sub(box.lo, half);
        box.hi = vec3f_add(box.hi, half);
    }
    frame_box(scene.flight, box);
}

void
draw_placed(SceneView& scene, CompareView& sources, Editor& editor, const Frames& frames) {
    // The texture still holds the previous tick's picture. Navigation may
    // already have moved the flight beyond the camera used to draw it.
    const ScenePicture picture{.mesh = *sources.reference, .camera = scene.flight.camera, .frame = scene.picture_frame};
    draw_shot(scene.shot, frames, &picture);
    draw_marks_button(editor.marks);
    draw_lighting(sources, frames);
    if (sources.drawn != frames.drawn() || scene.selection != editor.selected) {
        sources.drawn = frames.drawn();
        scene.selection = editor.selected;
        auto placed = placed_parts(sources.parts, frames, &editor.selected);
        if (!std::ranges::equal(placed, scene.placed, same_placement)) {
            scene.placed = std::move(placed);
            sources.reference->drawing().place(scene.placed);
            scene.flight.changed = true;
        }
    }
    if (std::exchange(scene.flight.frame_selected, false)) {
        frame(scene, sources, frames, editor.selected);
    } else if (scene.flight.diagonal == 0 || !scene.frame_object.empty()) {
        frame(scene, sources, frames, std::exchange(scene.frame_object, {}));
    }
    if (scene.flight.diagonal == 0) {
        hint("No source objects to frame");
        return;
    }
    scene.picture_frame = frames.index() - 1;
    MeshView& mesh = *sources.reference;
    if (editor.marks.shown && !mesh.waiting() && scene.depth_of != mesh.revision()) {
        scene.depth = mesh.drawing().read_depth();
        scene.depth_of = mesh.revision();
    }
    const auto click = draw_flight(scene.flight, mesh);
    const FrameRect rect{.min = ImGui::GetItemRectMin(), .max = ImGui::GetItemRectMax()};
    const std::string icon = draw_marks(
        editor, frames, {.camera = scene.flight.camera, .frame = rect, .through = {}, .depth = &scene.depth});
    if (click) {
        const uint32_t id = icon.empty() ? mesh.drawing().instance_at(click->x, click->y) : 0;
        editor.selected = id == 0 ? icon : sources.parts.at(id - 1).object;
        editor.path.key.reset();
    }
    trace_after_layout(sources);
}

void
prepare_sources(SceneView& scene, const Editor& editor, Gpu& gpu, const std::filesystem::path& config,
                project::DemoSources& demos) {
    if (!scene.open && scene.sources) {
        // The last frame may still have the drawing queued until end_frame.
        scene.sources.reset();
        scene.placed.clear();
        scene.flight = {};
        scene.depth = {};
        scene.depth_of = 0;
    }
    if (scene.focus) {
        scene.open = true;
        scene.why.clear();
    }
    // Drain a cancelled read before starting another: start() waits for a running job.
    if (auto read = scene.job.take(); read && scene.open && !scene.job.cancelled()) {
        scene.sources = open_compare(gpu, std::move(*read), &scene.why);
    }
    if (scene.open && !scene.sources && scene.why.empty() && !scene.job.running()) {
        scene.job.start(
            [ask = ReferenceAsk{.scene = editor.work.docs.scene.toml,
                                .other = {},
                                .config = config,
                                .unpack = !gpu.device().block_textures,
                                .demos = &demos}](const std::stop_token& stop) { return read_reference(ask, stop); });
    }
}

} // namespace

void
draw_scene_view(SceneView& scene, Editor& editor, const Frames& frames, Gpu& gpu, const std::filesystem::path& config,
                const SceneSources& from) {
    if (!editor.frame_object.empty()) {
        scene.focus = true;
        scene.frame_object = std::exchange(editor.frame_object, {});
    }
    prepare_sources(scene, editor, gpu, config, from.demos);
    if (!scene.open) {
        return;
    }
    if (std::exchange(scene.focus, false)) {
        ImGui::SetNextWindowFocus();
    }
    ImGui::SetNextWindowDockID(scene.dock, ImGuiCond_FirstUseEver);
    if (ImGui::Begin(SCENE.title.data(), &scene.open)) {
        if (scene.sources) {
            draw_placed(scene, *scene.sources, editor, frames);
        } else if (scene.job.running()) {
            if (draw_reading(scene.job, "Reading the scene's sources", from.fetching)) {
                // Said until Scene is asked for again, which reads anew.
                scene.why = "The sources were not read. Click Scene to read them.";
            }
        } else {
            hint(scene.why.c_str());
        }
    }
    ImGui::End();
    if (!scene.open) {
        scene.job.cancel();
        scene.frame_object.clear();
    }
}

} // namespace loupe::window
