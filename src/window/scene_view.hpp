// The Scene tab belongs to one open scene. Its camera never drives the engine.
#pragma once

#include "window/background_job.hpp"
#include "window/compare_view.hpp"
#include "window/dock_panels.hpp"
#include "window/editor.hpp"
#include "window/left.hpp"
#include "window/shot.hpp"
#include "window/view_flight.hpp"

namespace loupe::window {

struct SceneView {
    bool focus = false; // the Viewport's Scene was clicked
    BackgroundJob<ReferenceRead> job;
    std::optional<CompareView> sources;
    std::string why;
    std::string frame_object;
    ViewFlight flight;
    std::optional<Flown> left; // where the view was when last shown, for it to start from
    Shot shot;
    int picture_frame = -1;
    uint64_t placements = 0;
    bool dragging = false;
    std::vector<draw::MeshPart> placed;
    std::string selection;
};

// What fetches a demo scene's sources before they are read, and how that goes this tick.
struct SceneSources {
    project::DemoSources& demos;
    const SourceProgress& fetching;
};

void draw_scene_view(DockPanels& panels, SceneView& scene, Editor& editor, const Frames& frames, Gpu& gpu,
                     const std::filesystem::path& config, const SceneSources& from, bool editing);

} // namespace loupe::window
