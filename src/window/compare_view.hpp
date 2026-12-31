// The shown scene beside its reference: its meshes' own sources, or another
// version of one such as the author's original, drawn by Loupe through the
// camera the frame was drawn through.
#pragma once

#include <cstdint>
#include <filesystem>
#include <memory>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "engine/frames.hpp"
#include "project/demo_source.hpp"
#include "project/lighting.hpp"
#include "source/align.hpp"
#include "window/background_job.hpp"
#include "window/mesh_view.hpp"
#include "window/observed.hpp"
#include "window/panels.hpp"
#include "window/progressive.hpp"
#include "window/source_fetch.hpp"
#include "window/view_flight.hpp"

namespace loupe::window {

// What to draw beside `scene`, a .scene.toml: `other`, or the sources its
// imports name when empty.
struct ReferenceAsk {
    std::filesystem::path scene;
    std::filesystem::path other;
    std::filesystem::path config;          // where the folders a source's images are in are kept
    bool unpack = false;                   // the GPU has no block formats
    project::DemoSources* demos = nullptr; // what fetches a demo's sources first; none reads what is there
};

// A scene object's share of the reference: the objects it draws, and what
// takes their file's axes to the scene object's own.
struct ReferencePart {
    std::string object;
    uint32_t first_object = 0;
    uint32_t objects = 0;
    mat4f_t to_object = mat4f_identity();
};

// The reference as its job read it, or why it did not.
struct ReferenceRead : SourceRead {
    size_t signature = 0;
    ReferenceAsk ask;
    project::Lighting lighting;
    std::string name; // the file's, or how many sources
    std::vector<ReferencePart> parts;
    std::vector<std::filesystem::path> left_out; // the scene's own sources of a type Loupe does not read
    std::optional<source::Alignment> alignment;  // none for the scene's own sources, placed exactly
};

// Off the window's thread. A demo's source that is not kept yet is waited for,
// or fetched. A source of a type Loupe does not read is left out, and a scene of
// nothing else refused. Another version is laid over the source whose
// objects it shares the most names with, and refused when it lines up with none.
ReferenceRead read_reference(const ReferenceAsk& ask, const std::stop_token& stop);

// Place the reference in the live scene. For Scene, tag each placement for picking and mark the selection.
std::vector<draw::MeshPart> placed_parts(const std::vector<ReferencePart>& parts, const Frames& frames,
                                         const std::string* selected = nullptr);

struct CompareView {
    size_t signature = 0;
    ReferenceAsk ask;
    project::Lighting lighting;
    std::unique_ptr<Progressive> trace;
    std::string name;
    std::unique_ptr<MeshView> reference;
    std::vector<ReferencePart> parts;
    std::vector<std::filesystem::path> left_out;
    std::optional<source::Alignment> alignment;
    int64_t drawn = -1; // Frames::drawn() when the reference last checked its placements
};

// The optional lighting control shared by Scene and the Compare reference.
void draw_lighting(CompareView& view, const Frames& frames);
void trace_after_layout(CompareView& view);

// `read` on the GPU; none, with `why` set, when the GPU cannot hold it.
std::optional<CompareView> open_compare(Gpu& gpu, ReferenceRead read, std::string* why);
// Draws the reference `width` by `height` through `frames`' camera, its parts where the scene's objects stand now.
void draw_reference(CompareView& view, const Frames& frames, int width, int height);

// What the Compare menu asked this tick.
enum class CompareAsk : uint8_t { None, Sources, Other, Stop, StopFetch };
// A running read's bar, `label` in it, or the fetch it waits for, beside the
// last item where it fits. Its Cancel asks the read to end: true then.
bool draw_reading(BackgroundJob<ReferenceRead>& job, std::string_view label, const SourceProgress& fetching);
// The Viewport bar's Compare button and its menu, a background fetch's bar
// beside it, or `reading`'s bar while a reference is read.
CompareAsk draw_compare_menu(bool comparing, BackgroundJob<ReferenceRead>& reading, const SourceProgress& fetching);
// The frame and the reference side by side, as large as each other; where the
// frame went. `observed`: the frame is seen from outside its camera, which the reference does not follow.
FrameRect draw_compare(CompareView& view, const FrameTexture& board, const Frames& frames, bool observed,
                       ViewFlight* flight, bool look);

// What `view` leaves out and why; empty with nothing left out.
std::string left_out_line(const CompareView& view);
// That line as a hint, the whole paths in its tooltip.
void draw_left_out(const CompareView& view);

void observe_compare(const CompareView& view, Observed& seen);

} // namespace loupe::window
