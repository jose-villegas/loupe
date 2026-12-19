// Optional Vulkan ray queries over a MeshDrawing's own buffers and textures.
#pragma once

#include "draw/gpu_memory.hpp"
#include "draw/mesh_drawing.hpp"

namespace loupe::draw {

struct RaySource {
    const source::SourceMesh& mesh;
    const GpuBuffer& vertices;
    const GpuBuffer& indices;
    std::span<const GpuImage> images;
    VkImageView white = VK_NULL_HANDLE;
    VkSampler sampler = VK_NULL_HANDLE;
};

class RayDrawing {
  public:
    static std::unique_ptr<RayDrawing> make(const GpuDevice& gpu, const RaySource& source);
    ~RayDrawing();
    RayDrawing(const RayDrawing&) = delete;
    RayDrawing& operator=(const RayDrawing&) = delete;
    RayDrawing(RayDrawing&&) = delete;
    RayDrawing& operator=(RayDrawing&&) = delete;

    bool prepare(std::span<const MeshPart> parts, const GpuImage& target);
    void drop_target();
    void record(VkCommandBuffer commands, const ViewCamera& camera, const project::Lighting& rig, int sample,
                bool moving) const;
    static constexpr size_t MAX_LIGHTS = 1024;

  private:
    struct State;
    explicit RayDrawing(std::unique_ptr<State> state);
    std::unique_ptr<State> state_;
};

} // namespace loupe::draw
