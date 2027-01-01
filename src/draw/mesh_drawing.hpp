// A source mesh on the GPU, drawn through a camera into an image. It needs a
// Vulkan device and nothing of the window: window/mesh_view.hpp shows the image.
#pragma once

#include <cstdint>
#include <memory>
#include <optional>
#include <span>
#include <string>
#include <vector>

#include <volk.h>

#include "draw/gpu_device.hpp"
#include "engine/picture_depth.hpp"
#include "engine/pose.hpp"
#include "project/lighting.hpp"
#include "source/source_mesh.hpp"
#include "source/texels.hpp"

namespace loupe::draw {

using loupe::PictureDepth;

// A mesh and its images, as read off the window's thread.
struct SourcePicture {
    source::SourceMesh mesh;
    std::vector<std::optional<source::Texels>> images; // one a mesh image; none draws as plain colour
};

// A run of a mesh's objects, and where it stands in the camera's world: a
// turn, a mirror, one scale and a shift.
struct MeshPart {
    uint32_t first_object = 0;
    uint32_t objects = 0;
    mat4f_t to_world = mat4f_identity();
    uint32_t instance_id = 0; // nonzero for picking placements instead of source rows
};

bool same_geometry(const MeshPart& a, const MeshPart& b);

class MeshDrawing {
  public:
    // Null, with `why` set, when the GPU cannot hold or draw it.
    static std::unique_ptr<MeshDrawing> make(const GpuDevice& gpu, SourcePicture source, std::string* why);
    ~MeshDrawing();
    MeshDrawing(const MeshDrawing&) = delete;
    MeshDrawing& operator=(const MeshDrawing&) = delete;
    MeshDrawing(MeshDrawing&&) = delete;
    MeshDrawing& operator=(MeshDrawing&&) = delete;

    // Where the mesh stands: each part drawn, an object named in two of them twice, one in none not at all.
    // Until placed it stands whole, as its file has it.
    void place(std::vector<MeshPart> parts);
    std::span<const MeshPart> parts() const;
    // One sRGB RGBA8 colour a row of the file; empty for the source's own surfaces.
    void tint(std::span<const uint32_t> row_colours);
    // Makes the picture width x height, dropping the one before once the device
    // is done with it; false, with no picture, when the GPU has no room.
    bool resize(int width, int height);
    // Records a draw through `camera`, which is as large as the picture.
    void record(VkCommandBuffer commands, const ViewCamera& camera);
    bool prepare_rays();
    void trace(VkCommandBuffer commands, const ViewCamera& camera, const project::Lighting& rig, int sample,
               bool moving);
    void drop_rays();
    // The picture: sRGB RGBA8, left for a shader to read; null when there is none.
    VkImageView picture() const;
    // Top-down RGBA8 from the last draw, empty on failure.
    std::vector<uint8_t> read_picture() const;
    // Records copying the last draw's depth, if that is still to do and no copy is under way: ask every frame.
    void copy_depth(VkCommandBuffer commands);
    // The last depth copied, a frame or two behind the picture; empty before the first.
    PictureDepth depth();

    struct VisibleIds {
        std::span<const uint32_t> pixels;
        uint64_t revision = 0;
    };

    void copy_ids(VkCommandBuffer commands);
    VisibleIds visible_ids();
    uint64_t raster_revision() const;
    // The file's row of the triangle under a pixel of the last picture drawn; none over the background.
    std::optional<uint32_t> row_at(int x, int y);
    // For a drawing placed with instance ids: the visible placement, zero over the background.
    uint32_t instance_at(int x, int y);
    // The mesh's objects, rows and materials; its vertices, indices and image bytes are on the GPU only.
    const source::SourceMesh& mesh() const;
    // What the mesh, its images and the picture take of the GPU's memory.
    size_t memory_bytes() const;

  private:
    struct State;
    explicit MeshDrawing(std::unique_ptr<State> state);
    std::unique_ptr<State> state_;
};

} // namespace loupe::draw
