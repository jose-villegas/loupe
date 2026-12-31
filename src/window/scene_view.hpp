// The Scene tab belongs to one open scene. Its camera never drives the engine.
#pragma once

#include "window/background_job.hpp"
#include "window/compare_view.hpp"
#include "window/editor.hpp"
#include "window/shot.hpp"
#include "window/view_flight.hpp"

namespace loupe::window {

struct SceneView {
    bool open = false, focus = false;
    ImGuiID dock = 0;
    BackgroundJob<ReferenceRead> job;
    std::optional<CompareView> sources;
    std::string why;
    std::string frame_object;
    ViewFlight flight;
    Shot shot;
    int picture_frame = -1;
    std::vector<draw::MeshPart> placed;
    std::string selection;
    draw::PictureDepth depth; // the picture's, for the marks
    uint64_t depth_of = 0;    // the MeshView::revision() it was read from
};

// What fetches a demo scene's sources before they are read, and how that goes this tick.
struct SceneSources {
    project::DemoSources& demos;
    const SourceProgress& fetching;
};

void draw_scene_view(SceneView& scene, Editor& editor, const Frames& frames, Gpu& gpu,
                     const std::filesystem::path& config, const SceneSources& from);

} // namespace loupe::window
