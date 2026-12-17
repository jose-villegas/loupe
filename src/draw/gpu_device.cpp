#include "draw/gpu_device.hpp"

namespace loupe::draw {

GpuDevice
describe(VkPhysicalDevice physical, VkDevice device, VkQueue queue, uint32_t queue_family,
         const VkPhysicalDeviceFeatures& enabled) {
    VkPhysicalDeviceProperties is = {};
    vkGetPhysicalDeviceProperties(physical, &is);
    return {.physical = physical,
            .device = device,
            .queue = queue,
            .queue_family = queue_family,
            .image_side = is.limits.maxImageDimension2D,
            .anisotropy = enabled.samplerAnisotropy == VK_TRUE ? is.limits.maxSamplerAnisotropy : 1.0F,
            .triangle_ids = enabled.geometryShader == VK_TRUE,
            .block_textures = enabled.textureCompressionBC == VK_TRUE};
}

} // namespace loupe::draw
