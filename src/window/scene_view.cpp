#include "window/scene_view.hpp"

#include <algorithm>
#include <utility>

#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "window/scene_marks.hpp"

namespace loupe::window {
namespace {

bool
same_placement(const draw::MeshPart& a, const draw::MeshPart& b) {
    return a.instance_id == b.instance_id && draw::same_geometry(a, b);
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

// Frames the object asked for, or as the tab opens the whole scene, seen from where it last was.
void
frame_asked(SceneView& scene, const CompareView& sources, const Frames& frames, const std::string& selected) {
    if (std::exchange(scene.flight.frame_selected, false)) {
        frame(scene, sources, frames, selected);
    } else if (!scene.frame_object.empty()) {
        frame(scene, sources, frames, std::exchange(scene.frame_object, {}));
    } else if (scene.flight.diagonal == 0) {
        frame(scene, sources, frames, {});
        if (scene.left && scene.flight.diagonal != 0) {
            fly_back(scene.flight, *scene.left);
        }
    }
}

void
draw_picture(SceneView& scene, CompareView& sources, Editor& editor, const Frames& frames, bool editing, bool animate) {
    MeshView& mesh = *sources.reference;
    const auto rect = draw_flight_picture(scene.flight, mesh, editing && editor.handle == Handle::Look);
    if (!rect) {
        return;
    }
    if (!editor.selected.empty()) {
        const auto part = std::ranges::find(sources.parts, editor.selected, &ReferencePart::object);
        if (part != sources.parts.end()) {
            mesh.outline(rect->min, rect->max, {.instance = static_cast<uint32_t>(part - sources.parts.begin() + 1)},
                         animate);
        }
    }
    if (editor.marks.shown || selected_path(editor) != nullptr) {
        mesh.copy_depth();
    }
    const PictureDepth depth = mesh.drawing().depth();
    const auto pick = [&](ImVec2 at) -> std::string {
        const ImVec2 pixels = ImGui::GetIO().DisplayFramebufferScale;
        const auto x = static_cast<int>((at.x - rect->min.x) * pixels.x);
        const auto y = static_cast<int>((at.y - rect->min.y) * pixels.y);
        const uint32_t id = mesh.drawing().instance_at(x, y);
        return id == 0 ? std::string{} : sources.parts.at(id - 1).object;
    };
    draw_handles(editor, frames, {.camera = scene.flight.camera, .frame = *rect, .through = {}, .depth = &depth}, true,
                 pick, editing);
    if (editing) {
        scene.dragging = editor.handle_owner == ImGui::GetID("Handles");
        ImGui::SetCursorScreenPos(rect->min);
        draw_toolbox(editor);
    }
}

void
draw_placed(SceneView& scene, CompareView& sources, Editor& editor, const Frames& frames, bool editing, bool animate) {
    // The texture still holds the previous tick's picture. Navigation may
    // already have moved the flight beyond the camera used to draw it.
    const ScenePicture picture{.mesh = *sources.reference, .camera = scene.flight.camera, .frame = scene.picture_frame};
    draw_shot(scene.shot, frames, &picture);
    draw_marks_buttons(editor.marks);
    if (editing) {
        ui::flow(ImGui::GetFrameHeight());
        draw_axes(editor);
    }
    draw_lighting(sources, frames);
    draw_left_out(sources);
    if (sources.drawn != frames.drawn() || scene.placements != frames.placements()) {
        sources.drawn = frames.drawn();
        scene.placements = frames.placements();
        auto placed = placed_parts(sources.parts, frames, true);
        if (!std::ranges::equal(placed, scene.placed, same_placement)) {
            scene.placed = std::move(placed);
            sources.reference->drawing().place(scene.placed);
            scene.flight.changed = true;
        }
    }
    frame_asked(scene, sources, frames, editor.selected);
    if (scene.flight.diagonal == 0) {
        ui::hint("No source objects to frame");
        return;
    }
    scene.picture_frame = frames.index() - 1;
    draw_picture(scene, sources, editor, frames, editing, animate);
    trace_after_layout(sources);
    scene.left = flown_of(scene.flight);
}

void
prepare_sources(const DockPanels& panels, SceneView& scene, const Editor& editor, Gpu& gpu,
                const std::filesystem::path& config, project::DemoSources& demos) {
    const bool open = panels.is_open(Panel::Scene);
    if (!open && scene.sources) {
        // The last frame may still have the drawing queued until end_frame.
        scene.sources.reset();
        scene.placed.clear();
        scene.flight = {};
    }
    if (panels.coming(Panel::Scene)) {
        scene.why.clear();
    }
    // Drain a cancelled read before starting another: start() waits for a running job.
    if (auto read = scene.job.take(); read && open && !scene.job.cancelled()) {
        scene.sources = open_compare(gpu, std::move(*read), &scene.why);
    }
    if (open && !scene.sources && scene.why.empty() && !scene.job.running()) {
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
draw_scene_view(DockPanels& panels, SceneView& scene, Editor& editor, const Frames& frames, Gpu& gpu,
                const std::filesystem::path& config, const SceneSources& from, bool editing, bool animate) {
    scene.dragging = false;
    if (!editor.frame_object.empty()) {
        scene.focus = true;
        scene.frame_object = std::exchange(editor.frame_object, {});
    }
    if (std::exchange(scene.focus, false)) {
        panels.bring(Panel::Scene);
    }
    prepare_sources(panels, scene, editor, gpu, config, from.demos);
    if (!panels.is_open(Panel::Scene)) {
        return;
    }
    if (panels.begin(Panel::Scene)) {
        if (scene.sources) {
            draw_placed(scene, *scene.sources, editor, frames, editing, animate);
        } else if (scene.job.running()) {
            if (draw_reading(scene.job, "Reading the scene's sources", from.fetching)) {
                // Said until Scene is asked for again, which reads anew.
                scene.why = "The sources were not read. Click Scene to read them.";
            }
        } else {
            ui::hint(scene.why.c_str());
        }
    }
    ImGui::End();
    if (!panels.is_open(Panel::Scene)) {
        scene.job.cancel();
        scene.frame_object.clear();
    }
}

} // namespace loupe::window
