// The Vulkan device what is here draws with, and what it can do beyond Vulkan
// 1.1. Whoever owns the device fills it in: Loupe's window does (window/gpu.hpp).
#pragma once

#include <volk.h>

#include <cstdint>

namespace loupe::draw {

struct GpuDevice {
    VkPhysicalDevice physical = VK_NULL_HANDLE;
    VkDevice device = VK_NULL_HANDLE;
    VkQueue queue = VK_NULL_HANDLE;
    uint32_t queue_family = 0;
    uint32_t image_side = 0;     // the most texels an image may have along a side
    float anisotropy = 1.0F;     // the sharpest a slanted texture is sampled; 1 when it cannot
    bool triangle_ids = false;   // a fragment knows its triangle (geometryShader)
    bool block_textures = false; // samples DirectX's block formats
    bool ray_query = false;      // traces rays from a shader, its extensions on
};

} // namespace loupe::draw
