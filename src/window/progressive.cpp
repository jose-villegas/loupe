// Vulkan traces each moving frame. CPU fallback workers only trace a settled view.
#include "window/compare_view.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include <SDL3/SDL_stdinc.h>

#include "ui/flow.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"

namespace loupe::window {
namespace {

constexpr int DEFAULT_TARGET = 64;
constexpr double SETTLE_SECONDS = 0.12;

// The samples a still view stops at. LOUPE_TRACE_SAMPLES lowers it for the docs' pictures, traced on CI's CPU.
int
target() {
    static const int SAMPLES = [] {
        const char* given = SDL_getenv("LOUPE_TRACE_SAMPLES");
        const int samples = given ? SDL_atoi(given) : 0;
        return samples > 0 ? samples : DEFAULT_TARGET;
    }();
    return SAMPLES;
}

// GPU upload drops the CPU geometry. Only load a CPU copy when tracing is requested.
void
load(CompareView& view) {
    view.trace->job.start([ask = view.ask, signature = view.signature](const std::stop_token& stop) {
        ReferenceRead read = read_reference(ask, stop);
        Progressive::Pass result;
        if (!read.picture) {
            result.why = std::move(read.why);
            return result;
        }
        if (read.signature != signature) {
            result.why = "The source changed. Reopen the reference.";
            return result;
        }
        for (auto& image : read.picture->images) {
            if (stop.stop_requested()) {
                return result;
            }
            if (image && image->format != source::TexelFormat::Rgba) {
                image = source::unpacked(*image);
            }
        }
        result.tracer = std::make_shared<draw::PathTrace>(std::move(*read.picture));
        return result;
    });
}

bool
place_lights(project::Lighting& rig, const Frames& frames) {
    bool changed = false;
    for (auto& light : rig.lights) {
        if (light.object.empty()) {
            continue;
        }
        const auto matrix = frames.world(light.object);
        changed |= matrix.has_value() != light.placed;
        light.placed = matrix.has_value();
        if (matrix) {
            const vec3f_t position = mat4f_apply(&*matrix, {});
            const vec3f_t toward = vec3f_normalize({matrix->m[0][1], matrix->m[1][1], matrix->m[2][1]});
            changed |= !vec3f_equal(position, light.position) || !vec3f_equal(toward, light.toward);
            light.position = position;
            light.toward = toward;
        }
    }
    return changed;
}

void
start(Progressive& trace, const MeshView& mesh, const project::Lighting& rig) {
    const auto parts = mesh.drawing().parts();
    const bool reset = std::exchange(trace.restart, false);
    trace.job.start([tracer = std::move(trace.ready.tracer), camera = mesh.camera(), rig, reset,
                     placed = std::vector<draw::MeshPart>(parts.begin(), parts.end())](const std::stop_token& stop) {
        Progressive::Pass pass;
        pass.tracer = tracer;
        if (reset) {
            pass.tracer->reset(placed, stop);
        }
        if (!stop.stop_requested()) {
            pass.pixels = pass.tracer->sample(camera, rig, stop);
        }
        return pass;
    });
}

void
advance(CompareView& view, const Frames& frames) {
    Progressive& trace = *view.trace;
    MeshView& mesh = *view.reference;
    const bool lights = trace.frame != frames.drawn() && place_lights(view.lighting, frames);
    trace.frame = frames.drawn();
    if (lights) {
        mesh.clear_refinement();
    }
    if (lights || trace.revision != mesh.revision()) {
        trace.started = ImGui::GetTime();
    }
    if (trace.gpu) {
        return;
    }
    if (trace.revision != mesh.revision() || lights) {
        trace.revision = mesh.revision();
        trace.changed = ImGui::GetTime();
        trace.restart = true;
        // Keep a pending source read across motion. Cancel only work for an old camera.
        if (!trace.loading) {
            trace.job.cancel();
        }
    }
    if (auto pass = trace.job.take()) {
        trace.loading = false;
        trace.ready = std::move(*pass);
        if (!trace.restart && !trace.ready.pixels.empty()) {
            mesh.refine(trace.ready.pixels, trace.ready.tracer->samples());
        }
        trace.ready.pixels = {};
    }
    if (trace.ready.tracer && !mesh.waiting() && mesh.camera().width > 0 && mesh.samples() < target()
        && ImGui::GetTime() - trace.changed >= SETTLE_SECONDS) {
        start(trace, mesh, view.lighting);
    }
}

void
draw_trace_wait(CompareView& view) {
    auto& trace = *view.trace;
    const auto& mesh = *view.reference;
    const auto label =
        std::format("Tracing {} {}", trace.gpu ? "GPU" : "CPU", view.lighting.fallback ? "Studio" : "Scene");
    const float width = std::min(ImGui::GetContentRegionAvail().x,
                                 ui::text_width("Tracing GPU Studio  100%  999 s") + ImGui::GetFrameHeight());
    ui::flow(width);
    // The following controls must wrap the same way while loading, tracing
    // and finished: resizing the picture would restart the trace.
    ImGui::BeginGroup();
    const auto start = ImGui::GetCursorScreenPos();
    ImGui::Dummy(ImVec2(width, ImGui::GetFrameHeight()));
    ImGui::SetCursorScreenPos(start);
    ImGui::AlignTextToFramePadding();
    if (mesh.samples() >= target()) {
        ImGui::TextDisabled("%s %d/%d", label.c_str(), target(), target());
    } else {
        const double elapsed = ImGui::GetTime() - trace.started;
        const auto notice =
            !trace.gpu && trace.loading
                ? ui::wait_notice("Preparing trace", elapsed)
                : ui::wait_notice(label, elapsed, static_cast<float>(mesh.samples()) / static_cast<float>(target()));
        ui::draw_wait_notice(notice, false, width);
    }
    ImGui::EndGroup();
}

void
disable(CompareView& view) {
    if (view.trace->gpu) {
        view.reference->stop_tracing();
    }
    view.reference->clear_refinement();
    view.trace->enabled = false;
    view.trace->job.cancel();
    if (!view.trace->job.running() || view.trace->job.take()) {
        view.trace.reset();
    }
}

} // namespace

void
draw_lighting(CompareView& view, const Frames& frames) {
    ui::flow(ui::check_width("Path trace"));
    bool enabled = view.trace && view.trace->enabled;
    ImGui::BeginDisabled(view.trace && !enabled);
    ui::checkbox("Path trace", &enabled);
    ImGui::EndDisabled();
    ImGui::SetItemTooltip("Trace soft shadows and diffuse bounces with Vulkan, or on the CPU when stationary");
    if (!enabled) {
        if (view.trace) {
            disable(view);
        }
        return;
    }
    if (!view.trace) {
        view.trace = std::make_unique<Progressive>();
        view.trace->gpu = view.reference->supports_rays();
        if (!view.trace->gpu) {
            load(view);
        }
    }
    advance(view, frames);
    const std::string& why = view.trace->ready.why;
    if (!why.empty()) {
        ui::hint(why.c_str());
        return;
    }
    draw_trace_wait(view);
}

void
trace_after_layout(CompareView& view) {
    if (view.trace && view.trace->enabled && view.trace->ready.why.empty()) {
        MeshView& mesh = *view.reference;
        auto& trace = *view.trace;
        if (trace.gpu && mesh.samples() < target()) {
            const bool moving = std::exchange(trace.revision, mesh.revision()) != mesh.revision();
            if (!mesh.trace(view.lighting, moving)) {
                mesh.stop_tracing();
                trace.gpu = false;
                trace.changed = ImGui::GetTime();
                load(view);
            }
        }
    }
}

} // namespace loupe::window
