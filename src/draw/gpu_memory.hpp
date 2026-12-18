// Buffers and images on a Vulkan device, each with its own memory,
// freed as they go out of scope. The caller waits until no frame draws them.
#pragma once

#include <volk.h>

#include <cstddef>
#include <functional>
#include <optional>
#include <span>
#include <utility>

#include "draw/gpu_device.hpp"

namespace loupe::draw {

// A memory type of `bits` with every flag of `wanted`; none when the device has none.
std::optional<uint32_t> memory_type(VkPhysicalDevice physical, uint32_t bits, VkMemoryPropertyFlags wanted);

// Device memory, freed with it: what a buffer or an image stands in. Only
// they make or move one, so none frees memory a buffer or image still uses.
struct GpuMemory {
    VkDevice device = VK_NULL_HANDLE;
    VkDeviceMemory memory = VK_NULL_HANDLE;
    VkDeviceSize bytes = 0;

  protected:
    GpuMemory() = default;

    GpuMemory(VkDevice owner, VkDeviceSize size) : device(owner), bytes(size) {}

    ~GpuMemory();
    GpuMemory(GpuMemory&& other) noexcept;
    GpuMemory& operator=(GpuMemory&& other) noexcept;
    GpuMemory(const GpuMemory&) = delete;
    GpuMemory& operator=(const GpuMemory&) = delete;
    // Trades what each holds: a move of a buffer or an image trades the rest too.
    void swap(GpuMemory& other) noexcept;
};

// Empty (`handle` null) when the device could not make it.
struct GpuBuffer : GpuMemory {
    VkBuffer handle = VK_NULL_HANDLE;

    GpuBuffer() = default;
    GpuBuffer(const GpuDevice& gpu, VkDeviceSize size, VkBufferUsageFlags usage, VkMemoryPropertyFlags where);
    ~GpuBuffer();
    GpuBuffer(GpuBuffer&& other) noexcept;
    GpuBuffer& operator=(GpuBuffer&& other) noexcept;
    GpuBuffer(const GpuBuffer&) = delete;
    GpuBuffer& operator=(const GpuBuffer&) = delete;
};

struct ImageShape {
    VkFormat format = VK_FORMAT_UNDEFINED;
    uint32_t width = 0, height = 0, mips = 1;
    VkImageUsageFlags usage = 0;
};

// An image in device memory and a view of all of it; empty when the device could not make it.
struct GpuImage : GpuMemory {
    VkImage handle = VK_NULL_HANDLE;
    VkImageView view = VK_NULL_HANDLE;
    ImageShape shape;

    GpuImage() = default;
    GpuImage(const GpuDevice& gpu, const ImageShape& wanted);
    ~GpuImage();
    GpuImage(GpuImage&& other) noexcept;
    GpuImage& operator=(GpuImage&& other) noexcept;
    GpuImage(const GpuImage&) = delete;
    GpuImage& operator=(const GpuImage&) = delete;
};

// One step of an image's layout, each pair from before to after: the layouts,
// the work's access and its stages; and its mips, the first and how many.
struct LayoutStep {
    std::pair<VkImageLayout, VkImageLayout> layout;
    std::pair<VkAccessFlags, VkAccessFlags> access;
    std::pair<VkPipelineStageFlags, VkPipelineStageFlags> stage;
    std::pair<uint32_t, uint32_t> mips = {0, 1};
};

void image_barrier(VkCommandBuffer commands, VkImage image, const LayoutStep& step);

// Records with `record`, submits it and waits for it; false when the device
// refused. What it wrote, the host and all later work can read.
bool run_once(const GpuDevice& gpu, const std::function<void(VkCommandBuffer)>& record);

// A device-local buffer holding `bytes`, copied through a staging buffer; empty when there is no room.
GpuBuffer upload(const GpuDevice& gpu, std::span<const std::byte> bytes, VkBufferUsageFlags usage);

} // namespace loupe::draw
