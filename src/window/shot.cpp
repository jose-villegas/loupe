// Pair the displayed pixels and camera in a PNG, with the last pose available separately.
#include "window/shot.hpp"

#include <SDL3/SDL_clipboard.h>
#include <SDL3/SDL_surface.h>

#include <algorithm>
#include <cmath>
#include <format>
#include <memory>
#include <utility>
#include <vector>

#include "commits.inc"
#include "imgui.h"
#include "nlohmann/json.hpp"
#include "packages/packages.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "update/sha256.hpp"
#include "version.hpp"
#include "window/mesh_view.hpp"

namespace loupe::window {
namespace {

using Bytes = std::vector<uint8_t>;

// Replay builds a world-up basis from forward alone. Check all three axes
// against that reconstruction, including the sign of picture-up.
std::string
pose_text(const ViewCamera& c, const Frames::Raster& raster) {
    const vec3f_t e = c.eye;
    const vec3f_t f = c.forward;
    if (c.width <= 0 || c.height <= 0 || c.fx <= 0 || c.fx != c.fy || c.cx != static_cast<float>(c.width) / 2
        || c.cy != static_cast<float>(c.height) / 2 || !std::isfinite(c.near_z) || c.near_z <= 0 || !std::isfinite(e.x)
        || !std::isfinite(e.y) || !std::isfinite(e.z) || !std::isfinite(vec3f_length(f)) || (f.x == 0 && f.z == 0)) {
        return {};
    }
    const float lens = static_cast<float>(std::min(c.width, c.height)) / (2.0F * c.fx);
    if (!std::isfinite(lens) || lens <= 0 || raster.width <= 0 || raster.height <= 0) {
        return {};
    }
    const quatf_t rotation = quatf_looking(f, vec3f_unit_y());
    const auto matches = [rotation](vec3f_t axis, vec3f_t actual) {
        constexpr float ROUND_OFF = 1e-5F;
        return vec3f_length(vec3f_sub(quatf_rotate(rotation, axis), actual)) <= ROUND_OFF;
    };
    if (!matches(vec3f_unit_x(), c.right) || !matches(vec3f_unit_y(), c.up) || !matches(vec3f_unit_z(), f)) {
        return {};
    }
    return std::format("size {} {}\nlens {:.9g} {:.9g}\npose {:.9g} {:.9g} {:.9g} {:.9g} {:.9g} {:.9g}\n", raster.width,
                       raster.height, lens, c.near_z, e.x, e.y, -e.z, f.x, f.y, -f.z);
}

void
append_word(Bytes& bytes, uint32_t word) {
    for (const int shift : {24, 16, 8, 0}) {
        bytes.push_back(static_cast<uint8_t>(word >> shift));
    }
}

void
append_text(Bytes& bytes, const std::string& key, const std::string& text) {
    append_word(bytes, static_cast<uint32_t>(key.size() + 1 + text.size()));
    const size_t start = bytes.size();
    bytes.insert(bytes.end(), {'t', 'E', 'X', 't'});
    bytes.insert(bytes.end(), key.begin(), key.end());
    bytes.push_back(0);
    bytes.insert(bytes.end(), text.begin(), text.end());
    append_word(bytes, SDL_crc32(0, bytes.data() + start, bytes.size() - start));
}

// SDL owns the encoding. Insert the two ASCII chunks after its fixed-size IHDR.
Bytes
encode(SDL_Surface* surface, const std::string& pose, const std::string& context) {
    const std::unique_ptr<SDL_IOStream, decltype(&SDL_CloseIO)> io(SDL_IOFromDynamicMem(), SDL_CloseIO);
    constexpr size_t HEADER = 8 + 12 + 13;
    if (!io || !SDL_SavePNG_IO(surface, io.get(), false) || SDL_SeekIO(io.get(), 0, SDL_IO_SEEK_SET) < 0) {
        return {};
    }
    const auto size = SDL_GetIOSize(io.get());
    Bytes png(HEADER);
    if (std::cmp_less_equal(size, HEADER) || SDL_ReadIO(io.get(), png.data(), HEADER) != HEADER) {
        return {};
    }
    append_text(png, "AutanaPose", pose);
    append_text(png, "Loupe", context);
    const size_t offset = png.size();
    const size_t rest = static_cast<size_t>(size) - HEADER;
    png.resize(offset + rest);
    if (SDL_ReadIO(io.get(), png.data() + offset, rest) != rest) {
        return {};
    }
    return png;
}

const void* SDLCALL
provide(void* data, const char* /*mime*/, size_t* length) {
    const auto& png = *static_cast<const Bytes*>(data);
    *length = png.size();
    return png.data();
}

void SDLCALL
release(void* data) {
    const std::unique_ptr<Bytes> owned(static_cast<Bytes*>(data));
}

nlohmann::json
known(const std::string& value) {
    return value.empty() || value == "unknown" ? nlohmann::json(nullptr) : nlohmann::json(value);
}

nlohmann::json
versions(const ShotVersions& pack) {
    const BuildId id = build_id({});
    nlohmann::json autana = {{"commit", known(id.autana_commit)}, {"dirty", LOUPE_AUTANA_DIRTY}};
    if (!pack.checkout.empty()) {
        const nlohmann::json checkout = {{"commit", known(pack.checkout)}, {"dirty", pack.dirty}};
        autana = checkout;
        autana["tools"] = checkout;
    }
    return {{"loupe", {{"commit", known(id.commit)}, {"channel", channel_name(id.built_for)}}},
            {"autana", autana},
            {"pack", {{"source", pack.built ? "built" : "apak"}, {"sha256", known(pack.hash)}}}};
}

nlohmann::json
description(const Frames& frames, const ScenePicture* scene, const Frames::Raster& raster, const ViewCamera& camera) {
    const ScenePack& pack = frames.built().pack;
    const int index = scene ? scene->frame : frames.index() - 1;
    nlohmann::json context = {{"scene", pack.id},
                              {"pack", pack.name},
                              {"frame", index},
                              {"time_ms", frames.time_ms(index)},
                              {"orientation", "upright"},
                              {"quarter", raster.quarter},
                              {"render_size", {raster.width, raster.height}},
                              {"png_size", {camera.width, camera.height}},
                              {"view", scene ? "Scene" : "Viewport"}};
    if (scene) {
        context["samples"] = scene->mesh.samples();
        const bool traced = scene->mesh.tracing() || scene->mesh.samples() > 0;
        context["denoised"] = traced;
        context["lighting"] = traced ? "path traced" : "preview";
        if (traced) {
            context["backend"] = scene->mesh.tracing() ? "Vulkan" : "CPU";
        }
    } else {
        context["debug_view"] = frames.view();
    }
    return context;
}

Bytes
upright(const Frame& frame) {
    Bytes pixels(frame.bgr.size());
    for (int y = 0; y < frame.height; ++y) {
        std::copy_n(frame.bgr.data() + (frame.height - y - 1) * frame.stride, frame.stride,
                    pixels.data() + y * frame.stride);
    }
    return pixels;
}

std::string
copy_shot(Shot& last, const Frames& frames, const ScenePicture* scene) {
    const ViewCamera camera = scene ? scene->camera : frames.view_camera().value_or(ViewCamera{});
    // The host checks pose size against the raster before upscaling. The PNG
    // keeps every displayed pixel, even when the two sizes differ.
    const Frames::Raster raster =
        scene ? Frames::Raster{.quarter = 0, .width = camera.width, .height = camera.height} : frames.raster();
    const std::string pose = pose_text(camera, raster);
    if (!scene && frames.can_observe()) {
        return "Cannot replay a second view. Switch to shaded.";
    }
    if (pose.empty()) {
        return "Cannot replay this projection, roll or vertical direction. Try turning with right drag.";
    }
    if (scene && scene->mesh.waiting()) {
        return "Scene is still drawing";
    }
    const Frame frame = scene ? Frame{} : frames.frame();
    Bytes pixels = scene ? scene->mesh.read_picture() : upright(frame);
    const int pitch = scene ? camera.width * Picture::CHANNELS : static_cast<int>(frame.stride);
    if (pixels.size() != static_cast<size_t>(pitch) * camera.height) {
        return "Cannot read the picture";
    }
    const std::unique_ptr<SDL_Surface, decltype(&SDL_DestroySurface)> surface(
        SDL_CreateSurfaceFrom(camera.width, camera.height, scene ? SDL_PIXELFORMAT_RGBA32 : SDL_PIXELFORMAT_BGR24,
                              pixels.data(), pitch),
        SDL_DestroySurface);
    if (!surface) {
        return SDL_GetError();
    }
    auto context = description(frames, scene, raster, camera);
    context["versions"] = versions(last.versions);
    Bytes png = encode(surface.get(), pose, context.dump(-1, ' ', true));
    if (png.empty()) {
        return "Cannot encode PNG";
    }
    // SDL can request bytes after the scene has closed. Its cleanup callback
    // releases this copy when the clipboard is replaced or SDL shuts down.
    constexpr const char* types[] = {"image/png"};
    if (!SDL_SetClipboardData(provide, release, std::make_unique<Bytes>(std::move(png)).release(), types, 1)) {
        return SDL_GetError();
    }
    last.pose = pose + "# " + context["versions"].dump() + "\n";
    return "PNG copied";
}

} // namespace

ShotVersions
shot_versions(const Frames::BuiltPack& pack, bool built, const std::filesystem::path& checkout,
              const std::stop_token& stop) {
    constexpr size_t DIGITS = 16;
    ShotVersions result;
    result.hash = update::sha256_file(pack_file(pack.pack), stop).substr(0, DIGITS);
    result.built = built;
    if (pack.renderer && !packages::is_bundled(checkout)) {
        // Frames::build prepares the renderer and runs the tools from the same checkout.
        const auto& version = renderer_version(pack.renderer);
        result.checkout = version.substr(0, version.find(' '));
        result.dirty = version.ends_with(" (changes)");
    }
    return result;
}

void
draw_shot(Shot& last, const Frames& frames, const ScenePicture* scene) {
    if (ui::tool_button("Copy Shot", ui::icon::SHOT, false, "Copy Shot: copy the rendered PNG with its camera pose")) {
        last.status = copy_shot(last, frames, scene);
    }
    ui::flow(ImGui::GetFrameHeight());
    ImGui::BeginDisabled(last.pose.empty());
    if (ui::tool_button("Copy Pose", ui::icon::POSE, false,
                        "Copy Pose: replace the clipboard with the last shot's pose")) {
        last.status = SDL_SetClipboardText(last.pose.c_str()) ? "Pose copied" : SDL_GetError();
    }
    ImGui::EndDisabled();
    if (!last.status.empty()) {
        ui::flow(ui::text_width(last.status.c_str()));
        ui::hint(last.status.c_str());
    }
}

} // namespace loupe::window
