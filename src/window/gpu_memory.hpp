// Buffers and images on the window's Vulkan device, each with its own memory,
// freed as they go out of scope. The caller waits until no frame draws them.
#pragma once

#include <volk.h>

#include <cstddef>
#include <functional>
#include <optional>
#include <span>

#include "window/gpu.hpp"

namespace loupe::window {

// A memory type of `bits` with every flag of `wanted`; none when the device has none.
std::optional<uint32_t> memory_type(VkPhysicalDevice physical, uint32_t bits, VkMemoryPropertyFlags wanted);

// Empty (`handle` null) when the device could not make it.
struct GpuBuffer {
    VkDevice device = VK_NULL_HANDLE;
    VkBuffer handle = VK_NULL_HANDLE;
    VkDeviceMemory memory = VK_NULL_HANDLE;
    VkDeviceSize bytes = 0;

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
struct GpuImage {
    VkDevice device = VK_NULL_HANDLE;
    VkImage handle = VK_NULL_HANDLE;
    VkDeviceMemory memory = VK_NULL_HANDLE;
    VkImageView view = VK_NULL_HANDLE;
    VkDeviceSize bytes = 0;
    ImageShape shape;

    GpuImage() = default;
    GpuImage(const GpuDevice& gpu, const ImageShape& wanted);
    ~GpuImage();
    GpuImage(GpuImage&& other) noexcept;
    GpuImage& operator=(GpuImage&& other) noexcept;
    GpuImage(const GpuImage&) = delete;
    GpuImage& operator=(const GpuImage&) = delete;
};

// Records with `record`, submits it and waits for it; false when the device refused.
bool run_once(const GpuDevice& gpu, const std::function<void(VkCommandBuffer)>& record);

// A device-local buffer holding `bytes`, copied through a staging buffer; empty when there is no room.
GpuBuffer upload(const GpuDevice& gpu, std::span<const std::byte> bytes, VkBufferUsageFlags usage);

} // namespace loupe::window
