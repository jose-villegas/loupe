// A drawn picture's depth on the host. It is copied with the frame's own
// commands and read once they are done, so nothing waits for the GPU.
#pragma once

#include <span>
#include <utility>

#include <volk.h>

#include "draw/gpu_device.hpp"
#include "draw/gpu_memory.hpp"
#include "engine/pose.hpp"

namespace loupe::draw {

// How deep a picture is, top row first: its camera's near plane over the
// distance ahead, zero over the background.
struct PictureDepth {
    ViewCamera camera;
    std::span<const float> values;
    // Whether the picture shows something nearer in front of `point`.
    bool hides(vec3f_t point) const;
};

class DepthCopy {
  public:
    explicit DepthCopy(const GpuDevice& gpu);
    // The caller waits until no frame uses it.
    ~DepthCopy();
    DepthCopy(const DepthCopy&) = delete;
    DepthCopy& operator=(const DepthCopy&) = delete;
    DepthCopy(DepthCopy&&) = delete;
    DepthCopy& operator=(DepthCopy&&) = delete;

    // Records copying `depth`, a picture through `camera` left as TRANSFER_SRC;
    // false, recording nothing, while the copy before is under way.
    bool record(VkCommandBuffer commands, const GpuImage& depth, const ViewCamera& camera);
    // The last copy done, empty before the first; good until the next call here.
    PictureDepth latest();
    size_t memory_bytes() const;

  private:
    struct Slot {
        GpuBuffer buffer;
        PictureDepth depth; // its values are the buffer's, mapped
    };

    bool make_room(size_t count);
    void collect();

    GpuDevice gpu_;
    VkEvent done_ = VK_NULL_HANDLE; // set by the copy under way
    bool under_way_ = false;
    Slot shown_, next_;
};

} // namespace loupe::draw
