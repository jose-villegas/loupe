#include "draw/gpu_memory.hpp"

#include <cstring>
#include <utility>

namespace loupe::draw {

namespace {

// `needs` bytes of a type with `where`; null when there is none.
VkDeviceMemory
allocate(const GpuDevice& gpu, const VkMemoryRequirements& needs, VkMemoryPropertyFlags where, bool address = false) {
    const std::optional<uint32_t> type = memory_type(gpu.physical, needs.memoryTypeBits, where);
    if (!type) {
        return VK_NULL_HANDLE;
    }
    VkMemoryAllocateInfo info = {};
    VkMemoryAllocateFlagsInfo flags = {};
    flags.sType = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_FLAGS_INFO;
    flags.flags = VK_MEMORY_ALLOCATE_DEVICE_ADDRESS_BIT;
    info.pNext = address ? &flags : nullptr;
    info.sType = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO;
    info.allocationSize = needs.size;
    info.memoryTypeIndex = *type;
    VkDeviceMemory memory = VK_NULL_HANDLE;
    return vkAllocateMemory(gpu.device, &info, nullptr, &memory) == VK_SUCCESS ? memory : VK_NULL_HANDLE;
}

} // namespace

std::optional<uint32_t>
memory_type(VkPhysicalDevice physical, uint32_t bits, VkMemoryPropertyFlags wanted) {
    VkPhysicalDeviceMemoryProperties properties = {};
    vkGetPhysicalDeviceMemoryProperties(physical, &properties);
    for (uint32_t type = 0; type < properties.memoryTypeCount; type++) {
        if ((bits & (1U << type)) != 0 && (properties.memoryTypes[type].propertyFlags & wanted) == wanted) {
            return type;
        }
    }
    return std::nullopt;
}

GpuBuffer::GpuBuffer(const GpuDevice& gpu,
                     VkDeviceSize size, // NOLINT(bugprone-easily-swappable-parameters): Vulkan's types, in its order
                     VkBufferUsageFlags usage, VkMemoryPropertyFlags where)
    : GpuMemory(gpu.device, size) {
    VkBufferCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_BUFFER_CREATE_INFO;
    info.size = size;
    info.usage = usage;
    info.sharingMode = VK_SHARING_MODE_EXCLUSIVE;
    if (vkCreateBuffer(device, &info, nullptr, &handle) != VK_SUCCESS) {
        handle = VK_NULL_HANDLE;
        return;
    }
    VkMemoryRequirements needs = {};
    vkGetBufferMemoryRequirements(device, handle, &needs);
    memory = allocate(gpu, needs, where, (usage & VK_BUFFER_USAGE_SHADER_DEVICE_ADDRESS_BIT) != 0);
    if (memory == VK_NULL_HANDLE || vkBindBufferMemory(device, handle, memory, 0) != VK_SUCCESS) {
        vkDestroyBuffer(device, handle, nullptr);
        handle = VK_NULL_HANDLE;
    }
}

GpuMemory::~GpuMemory() {
    if (memory != VK_NULL_HANDLE) {
        vkFreeMemory(device, memory, nullptr);
    }
}

GpuMemory::GpuMemory(GpuMemory&& other) noexcept { *this = std::move(other); }

GpuMemory&
GpuMemory::operator=(GpuMemory&& other) noexcept {
    swap(other);
    return *this;
}

void
GpuMemory::swap(GpuMemory& other) noexcept {
    std::swap(device, other.device);
    std::swap(memory, other.memory);
    std::swap(bytes, other.bytes);
}

// What it stands in is freed after it: GpuMemory's destructor runs last.
GpuBuffer::~GpuBuffer() {
    if (handle != VK_NULL_HANDLE) {
        vkDestroyBuffer(device, handle, nullptr);
    }
}

GpuBuffer::GpuBuffer(GpuBuffer&& other) noexcept { *this = std::move(other); }

GpuBuffer&
GpuBuffer::operator=(GpuBuffer&& other) noexcept {
    GpuMemory::swap(other);
    std::swap(handle, other.handle);
    return *this;
}

GpuImage::GpuImage(const GpuDevice& gpu, const ImageShape& wanted) : GpuMemory(gpu.device, 0), shape(wanted) {
    VkImageCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_IMAGE_CREATE_INFO;
    info.imageType = VK_IMAGE_TYPE_2D;
    info.format = wanted.format;
    info.extent = {.width = wanted.width, .height = wanted.height, .depth = 1};
    info.mipLevels = wanted.mips;
    info.arrayLayers = 1;
    info.samples = VK_SAMPLE_COUNT_1_BIT;
    info.tiling = VK_IMAGE_TILING_OPTIMAL;
    info.usage = wanted.usage;
    info.sharingMode = VK_SHARING_MODE_EXCLUSIVE;
    info.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;
    if (vkCreateImage(device, &info, nullptr, &handle) != VK_SUCCESS) {
        handle = VK_NULL_HANDLE;
        return;
    }
    VkMemoryRequirements needs = {};
    vkGetImageMemoryRequirements(device, handle, &needs);
    bytes = needs.size;
    memory = allocate(gpu, needs, VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT);
    VkImageViewCreateInfo all = {};
    all.sType = VK_STRUCTURE_TYPE_IMAGE_VIEW_CREATE_INFO;
    all.image = handle;
    all.viewType = VK_IMAGE_VIEW_TYPE_2D;
    all.format = wanted.format;
    const bool depth = (wanted.usage & VK_IMAGE_USAGE_DEPTH_STENCIL_ATTACHMENT_BIT) != 0;
    all.subresourceRange = {
        .aspectMask = static_cast<VkImageAspectFlags>(depth ? VK_IMAGE_ASPECT_DEPTH_BIT : VK_IMAGE_ASPECT_COLOR_BIT),
        .baseMipLevel = 0,
        .levelCount = wanted.mips,
        .baseArrayLayer = 0,
        .layerCount = 1};
    if (memory == VK_NULL_HANDLE || vkBindImageMemory(device, handle, memory, 0) != VK_SUCCESS
        || vkCreateImageView(device, &all, nullptr, &view) != VK_SUCCESS) {
        view = VK_NULL_HANDLE;
        vkDestroyImage(device, handle, nullptr);
        handle = VK_NULL_HANDLE;
    }
}

GpuImage::~GpuImage() {
    if (view != VK_NULL_HANDLE) {
        vkDestroyImageView(device, view, nullptr);
    }
    if (handle != VK_NULL_HANDLE) {
        vkDestroyImage(device, handle, nullptr);
    }
}

GpuImage::GpuImage(GpuImage&& other) noexcept { *this = std::move(other); }

GpuImage&
GpuImage::operator=(GpuImage&& other) noexcept {
    GpuMemory::swap(other);
    std::swap(handle, other.handle);
    std::swap(view, other.view);
    std::swap(shape, other.shape);
    return *this;
}

void
image_barrier(VkCommandBuffer commands, VkImage image, const LayoutStep& step) {
    VkImageMemoryBarrier barrier = {};
    barrier.sType = VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER;
    barrier.srcAccessMask = step.access.first;
    barrier.dstAccessMask = step.access.second;
    barrier.oldLayout = step.layout.first;
    barrier.newLayout = step.layout.second;
    barrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    barrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    barrier.image = image;
    barrier.subresourceRange = {.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT,
                                .baseMipLevel = step.mips.first,
                                .levelCount = step.mips.second,
                                .baseArrayLayer = 0,
                                .layerCount = 1};
    vkCmdPipelineBarrier(commands, step.stage.first, step.stage.second, 0, 0, nullptr, 0, nullptr, 1, &barrier);
}

bool
run_once(const GpuDevice& gpu, const std::function<void(VkCommandBuffer)>& record) {
    VkCommandPoolCreateInfo pool_info = {};
    pool_info.sType = VK_STRUCTURE_TYPE_COMMAND_POOL_CREATE_INFO;
    pool_info.flags = VK_COMMAND_POOL_CREATE_TRANSIENT_BIT;
    pool_info.queueFamilyIndex = gpu.queue_family;
    VkCommandPool pool = VK_NULL_HANDLE;
    if (vkCreateCommandPool(gpu.device, &pool_info, nullptr, &pool) != VK_SUCCESS) {
        return false;
    }
    VkCommandBufferAllocateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_ALLOCATE_INFO;
    info.commandPool = pool;
    info.level = VK_COMMAND_BUFFER_LEVEL_PRIMARY;
    info.commandBufferCount = 1;
    VkCommandBuffer commands = VK_NULL_HANDLE;
    bool ok = vkAllocateCommandBuffers(gpu.device, &info, &commands) == VK_SUCCESS;
    if (ok) {
        VkCommandBufferBeginInfo begin = {};
        begin.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_BEGIN_INFO;
        begin.flags = VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT;
        ok = vkBeginCommandBuffer(commands, &begin) == VK_SUCCESS;
    }
    if (ok) {
        record(commands);
        VkMemoryBarrier written = {};
        written.sType = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
        written.srcAccessMask = VK_ACCESS_MEMORY_WRITE_BIT;
        written.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT | VK_ACCESS_HOST_READ_BIT;
        vkCmdPipelineBarrier(commands, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT,
                             VK_PIPELINE_STAGE_ALL_COMMANDS_BIT | VK_PIPELINE_STAGE_HOST_BIT, 0, 1, &written, 0,
                             nullptr, 0, nullptr);
        VkSubmitInfo submit = {};
        submit.sType = VK_STRUCTURE_TYPE_SUBMIT_INFO;
        submit.commandBufferCount = 1;
        submit.pCommandBuffers = &commands;
        ok = vkEndCommandBuffer(commands) == VK_SUCCESS
             && vkQueueSubmit(gpu.queue, 1, &submit, VK_NULL_HANDLE) == VK_SUCCESS
             && vkQueueWaitIdle(gpu.queue) == VK_SUCCESS;
    }
    vkDestroyCommandPool(gpu.device, pool, nullptr);
    return ok;
}

GpuBuffer
upload(const GpuDevice& gpu, std::span<const std::byte> bytes, VkBufferUsageFlags usage) {
    const GpuBuffer staging(gpu, bytes.size(), VK_BUFFER_USAGE_TRANSFER_SRC_BIT,
                            VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    GpuBuffer made(gpu, bytes.size(), usage | VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT);
    void* mapped = nullptr; // NOLINT(misc-const-correctness): vkMapMemory writes through a void**
    if (staging.handle == VK_NULL_HANDLE || made.handle == VK_NULL_HANDLE
        || vkMapMemory(gpu.device, staging.memory, 0, VK_WHOLE_SIZE, 0, &mapped) != VK_SUCCESS) {
        return {};
    }
    std::memcpy(mapped, bytes.data(), bytes.size());
    vkUnmapMemory(gpu.device, staging.memory);
    const bool copied = run_once(gpu, [&](VkCommandBuffer commands) {
        const VkBufferCopy copy = {.srcOffset = 0, .dstOffset = 0, .size = bytes.size()};
        vkCmdCopyBuffer(commands, staging.handle, made.handle, 1, &copy);
    });
    return copied ? std::move(made) : GpuBuffer{};
}

} // namespace loupe::draw
