#include "draw/depth_copy.hpp"

#include <cstddef>

namespace loupe::draw {

bool
PictureDepth::hides(vec3f_t point) const {
    // What stands on a surface is not behind it.
    constexpr float SLACK = 1.01F;
    const vec3f_t to = vec3f_sub(point, camera.eye);
    const float ahead = vec3f_dot(to, camera.forward);
    if (values.empty() || ahead <= camera.near_z) {
        return false;
    }
    const float x = camera.cx + (camera.fx * vec3f_dot(to, camera.right) / ahead);
    const float y = camera.cy - (camera.fy * vec3f_dot(to, camera.up) / ahead);
    if (x < 0 || y < 0 || x >= static_cast<float>(camera.width) || y >= static_cast<float>(camera.height)) {
        return false;
    }
    const size_t at = (static_cast<size_t>(y) * static_cast<size_t>(camera.width)) + static_cast<size_t>(x);
    return values[at] > camera.near_z / ahead * SLACK;
}

DepthCopy::DepthCopy(const GpuDevice& gpu) : gpu_(gpu) {
    VkEventCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_EVENT_CREATE_INFO;
    if (vkCreateEvent(gpu_.device, &info, nullptr, &done_) != VK_SUCCESS) {
        done_ = VK_NULL_HANDLE;
    }
}

DepthCopy::~DepthCopy() { vkDestroyEvent(gpu_.device, done_, nullptr); }

bool
DepthCopy::make_room(size_t count) {
    if (next_.buffer.handle != VK_NULL_HANDLE && next_.depth.values.size() == count) {
        return true;
    }
    constexpr VkMemoryPropertyFlags SEEN = VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT;
    next_ = {};
    // Uncached memory is slow to read.
    for (const VkMemoryPropertyFlags where : {SEEN | VK_MEMORY_PROPERTY_HOST_CACHED_BIT, SEEN}) {
        next_.buffer = GpuBuffer(gpu_, count * sizeof(float), VK_BUFFER_USAGE_TRANSFER_DST_BIT, where);
        if (next_.buffer.handle != VK_NULL_HANDLE) {
            break;
        }
    }
    void* mapped = nullptr; // NOLINT(misc-const-correctness): vkMapMemory writes through a void**
    if (next_.buffer.handle == VK_NULL_HANDLE
        || vkMapMemory(gpu_.device, next_.buffer.memory, 0, VK_WHOLE_SIZE, 0, &mapped) != VK_SUCCESS) {
        next_ = {};
        return false;
    }
    next_.depth.values = {static_cast<const float*>(mapped), count};
    return true;
}

void
DepthCopy::collect() {
    if (under_way_ && vkGetEventStatus(gpu_.device, done_) == VK_EVENT_SET) {
        std::swap(shown_, next_);
        under_way_ = false;
    }
}

bool
DepthCopy::record(VkCommandBuffer commands, const GpuImage& depth, const ViewCamera& camera) {
    collect();
    const ImageShape& shape = depth.shape;
    if (under_way_ || done_ == VK_NULL_HANDLE || !make_room(static_cast<size_t>(shape.width) * shape.height)
        || vkResetEvent(gpu_.device, done_) != VK_SUCCESS) {
        return false;
    }
    VkBufferImageCopy copy = {};
    copy.imageSubresource.aspectMask = VK_IMAGE_ASPECT_DEPTH_BIT;
    copy.imageSubresource.layerCount = 1;
    copy.imageExtent = {.width = shape.width, .height = shape.height, .depth = 1};
    vkCmdCopyImageToBuffer(commands, depth.handle, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, next_.buffer.handle, 1, &copy);
    VkMemoryBarrier written = {};
    written.sType = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    written.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    written.dstAccessMask = VK_ACCESS_HOST_READ_BIT;
    vkCmdPipelineBarrier(commands, VK_PIPELINE_STAGE_TRANSFER_BIT,
                         VK_PIPELINE_STAGE_HOST_BIT | VK_PIPELINE_STAGE_TRANSFER_BIT, 0, 1, &written, 0, nullptr, 0,
                         nullptr);
    vkCmdSetEvent(commands, done_, VK_PIPELINE_STAGE_TRANSFER_BIT);
    next_.depth.camera = camera;
    under_way_ = true;
    return true;
}

PictureDepth
DepthCopy::latest() {
    collect();
    return shown_.depth;
}

size_t
DepthCopy::memory_bytes() const {
    return shown_.buffer.bytes + next_.buffer.bytes;
}

} // namespace loupe::draw
