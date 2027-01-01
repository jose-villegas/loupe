// A drawn image on the host. It is copied with the frame's own
// commands and read once they are done, so nothing waits for the GPU.
#pragma once

#include <cstddef>
#include <cstdint>

#include <volk.h>

#include "draw/gpu_device.hpp"
#include "draw/gpu_memory.hpp"
#include "engine/pose.hpp"

namespace loupe::draw {

class ImageCopy {
  public:
    struct Read {
        const void* pixels = nullptr;
        size_t count = 0;
        ViewCamera camera;
        uint64_t revision = 0;
    };

    explicit ImageCopy(const GpuDevice& gpu);
    // The caller waits until no frame uses it.
    ~ImageCopy();
    ImageCopy(const ImageCopy&) = delete;
    ImageCopy& operator=(const ImageCopy&) = delete;
    ImageCopy(ImageCopy&&) = delete;
    ImageCopy& operator=(ImageCopy&&) = delete;

    // Copies 32-bit pixels from an image left as TRANSFER_SRC;
    // false, recording nothing, while the copy before is under way.
    bool record(VkCommandBuffer commands, const GpuImage& image, VkImageAspectFlags aspect, const ViewCamera& camera,
                uint64_t revision = 0);
    // The last copy done, empty before the first; good until the next call here.
    Read latest();
    size_t memory_bytes() const;

  private:
    struct Slot {
        GpuBuffer buffer;
        Read read;
    };

    bool make_room(size_t count);
    void collect();

    GpuDevice gpu_;
    VkEvent done_ = VK_NULL_HANDLE; // set by the copy under way
    bool under_way_ = false;
    Slot shown_, next_;
};

} // namespace loupe::draw
