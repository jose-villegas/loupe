#include "window/mesh_view.hpp"

#include <algorithm>
#include <array>
#include <bit>
#include <cstddef>
#include <cstring>
#include <format>
#include <utility>
#include <vector>

#include "imgui_impl_vulkan.h"
#include "window/gpu_memory.hpp"

namespace loupe::window {

namespace {

using source::SourceMaterial;
using source::SourceRange;
using source::SourceVertex;
using source::TexelFormat;
using source::Texels;

// The shaders beside this file, as tools/shaders/compile.py compiled them.
constexpr uint32_t VERTEX_SPV[] = {
#include "window/shaders/mesh.vert.inc"
};
constexpr uint32_t FRAGMENT_SPV[] = {
#include "window/shaders/mesh.frag.inc"
};

constexpr VkFormat PICTURE_FORMAT = VK_FORMAT_R8G8B8A8_UNORM; // the shader writes sRGB, as ImGui draws it
constexpr VkFormat TRIANGLE_FORMAT = VK_FORMAT_R32_UINT;
constexpr VkFormat DEPTH_FORMAT = VK_FORMAT_D32_SFLOAT;
// The viewport's grey behind the mesh, sRGB.
constexpr float BACKGROUND = 0.16F;
// The one light, down from the viewer's upper left in the mesh's +Y-up world.
constexpr vec3f_t TO_LIGHT = {.x = 0.4F, .y = 0.8F, .z = 0.45F};
// The sharpest a slanted texture is sampled; 16 is every desktop GPU's most.
constexpr float ANISOTROPY = 16.0F;

constexpr uint32_t CUT_OUT = 1;
constexpr uint32_t TINTED = 2;
constexpr uint32_t MARKED = 4;

// mesh.vert's and mesh.frag's push constants.
struct Draw {
    std::array<float, 16> to_clip; // by column
    std::array<float, 4> to_light;
    std::array<float, 4> colour;
    uint32_t first_triangle;
    uint32_t flags;
};

// The least every Vulkan device takes.
constexpr size_t PUSH_LIMIT = 128;
static_assert(sizeof(Draw) <= PUSH_LIMIT);

VkFormat
vulkan_format(TexelFormat format, bool colour) {
    switch (format) {
        case TexelFormat::Rgba: return colour ? VK_FORMAT_R8G8B8A8_SRGB : VK_FORMAT_R8G8B8A8_UNORM;
        case TexelFormat::Bc1: return colour ? VK_FORMAT_BC1_RGBA_SRGB_BLOCK : VK_FORMAT_BC1_RGBA_UNORM_BLOCK;
        case TexelFormat::Bc2: return colour ? VK_FORMAT_BC2_SRGB_BLOCK : VK_FORMAT_BC2_UNORM_BLOCK;
        case TexelFormat::Bc3: return colour ? VK_FORMAT_BC3_SRGB_BLOCK : VK_FORMAT_BC3_UNORM_BLOCK;
        case TexelFormat::Bc4: return VK_FORMAT_BC4_UNORM_BLOCK;
        case TexelFormat::Bc5: return VK_FORMAT_BC5_UNORM_BLOCK;
        case TexelFormat::Bc7: return colour ? VK_FORMAT_BC7_SRGB_BLOCK : VK_FORMAT_BC7_UNORM_BLOCK;
    }
    return VK_FORMAT_UNDEFINED;
}

// Moves mips [first, first + count) of `image` from one layout to another, all work before it done.
void
move_layout(VkCommandBuffer commands, VkImage image, std::pair<uint32_t, uint32_t> mips,
            std::pair<VkImageLayout, VkImageLayout> layout) {
    VkImageMemoryBarrier barrier = {};
    barrier.sType = VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER;
    barrier.srcAccessMask = VK_ACCESS_MEMORY_WRITE_BIT;
    barrier.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    barrier.oldLayout = layout.first;
    barrier.newLayout = layout.second;
    barrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    barrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    barrier.image = image;
    barrier.subresourceRange = {.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT,
                                .baseMipLevel = mips.first,
                                .levelCount = mips.second,
                                .baseArrayLayer = 0,
                                .layerCount = 1};
    vkCmdPipelineBarrier(commands, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, 0, 0,
                         nullptr, 0, nullptr, 1, &barrier);
}

VkExtent3D
mip_extent(uint32_t width, uint32_t height, uint32_t mip) {
    return {.width = std::max(width >> mip, 1U), .height = std::max(height >> mip, 1U), .depth = 1};
}

// Each mip of `image` from the one before, halved; every mip is TRANSFER_DST going in and SHADER_READ_ONLY coming out.
void
halve_mips(VkCommandBuffer commands, const GpuImage& image) {
    const auto corner = [&](uint32_t mip) {
        const VkExtent3D size = mip_extent(image.shape.width, image.shape.height, mip);
        return VkOffset3D{.x = static_cast<int32_t>(size.width), .y = static_cast<int32_t>(size.height), .z = 1};
    };
    for (uint32_t mip = 1; mip < image.shape.mips; mip++) {
        move_layout(commands, image.handle, {mip - 1, 1},
                    {VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL});
        VkImageBlit blit = {};
        blit.srcSubresource = {
            .aspectMask = VK_IMAGE_ASPECT_COLOR_BIT, .mipLevel = mip - 1, .baseArrayLayer = 0, .layerCount = 1};
        blit.srcOffsets[1] = corner(mip - 1);
        blit.dstSubresource = blit.srcSubresource;
        blit.dstSubresource.mipLevel = mip;
        blit.dstOffsets[1] = corner(mip);
        vkCmdBlitImage(commands, image.handle, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, image.handle,
                       VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, 1, &blit, VK_FILTER_LINEAR);
    }
    const uint32_t last = image.shape.mips - 1;
    if (last > 0) {
        move_layout(commands, image.handle, {0, last},
                    {VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL});
    }
    move_layout(commands, image.handle, {last, 1},
                {VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL});
}

// `texels` on the GPU, its missing mips made when it is plain RGBA; empty when there is no room.
GpuImage
upload_image(const GpuDevice& gpu, const Texels& texels, bool colour) {
    const bool halve = texels.format == TexelFormat::Rgba && texels.mips == 1;
    const uint32_t mips =
        halve ? static_cast<uint32_t>(std::bit_width(std::max(texels.width, texels.height))) : texels.mips;
    GpuImage image(gpu, {.format = vulkan_format(texels.format, colour),
                         .width = texels.width,
                         .height = texels.height,
                         .mips = mips,
                         .usage = VK_IMAGE_USAGE_SAMPLED_BIT | VK_IMAGE_USAGE_TRANSFER_DST_BIT
                                  | (halve ? VkImageUsageFlags{VK_IMAGE_USAGE_TRANSFER_SRC_BIT} : 0U)});
    const GpuBuffer staging(gpu, texels.bytes.size(), VK_BUFFER_USAGE_TRANSFER_SRC_BIT,
                            VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    void* mapped = nullptr; // NOLINT(misc-const-correctness): vkMapMemory writes through a void**
    if (image.handle == VK_NULL_HANDLE || staging.handle == VK_NULL_HANDLE
        || vkMapMemory(gpu.device, staging.memory, 0, VK_WHOLE_SIZE, 0, &mapped) != VK_SUCCESS) {
        return {};
    }
    std::memcpy(mapped, texels.bytes.data(), texels.bytes.size());
    vkUnmapMemory(gpu.device, staging.memory);
    std::vector<VkBufferImageCopy> copies;
    VkDeviceSize at = 0;
    for (uint32_t mip = 0; mip < texels.mips; mip++) {
        VkBufferImageCopy copy = {};
        copy.bufferOffset = at;
        copy.imageSubresource = {
            .aspectMask = VK_IMAGE_ASPECT_COLOR_BIT, .mipLevel = mip, .baseArrayLayer = 0, .layerCount = 1};
        copy.imageExtent = mip_extent(texels.width, texels.height, mip);
        copies.push_back(copy);
        at += source::mip_bytes(texels.format, copy.imageExtent.width, copy.imageExtent.height);
    }
    const bool copied = run_once(gpu, [&](VkCommandBuffer commands) {
        move_layout(commands, image.handle, {0, mips},
                    {VK_IMAGE_LAYOUT_UNDEFINED, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL});
        vkCmdCopyBufferToImage(commands, staging.handle, image.handle, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL,
                               static_cast<uint32_t>(copies.size()), copies.data());
        if (halve) {
            halve_mips(commands, image);
        } else {
            move_layout(commands, image.handle, {0, mips},
                        {VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL});
        }
    });
    return copied ? std::move(image) : GpuImage{};
}

// World to clip through `camera`'s lens: its pixels are the engine's, depth is near / distance, 1 at the near plane.
mat4f_t
world_to_clip(const ViewCamera& camera) {
    const auto wide = static_cast<float>(camera.width);
    const auto high = static_cast<float>(camera.height);
    const auto row = [&camera](vec3f_t axis) {
        return std::array<float, 4>{axis.x, axis.y, axis.z, -vec3f_dot(axis, camera.eye)};
    };
    const std::array<float, 4> right = row(camera.right);
    const std::array<float, 4> up = row(camera.up);
    const std::array<float, 4> ahead = row(camera.forward);
    mat4f_t clip = {};
    for (size_t i = 0; i < ahead.size(); i++) {
        clip.m[0][i] = (2.0F * camera.fx / wide * right.at(i)) + (((2.0F * camera.cx / wide) - 1.0F) * ahead.at(i));
        clip.m[1][i] = (-2.0F * camera.fy / high * up.at(i)) + (((2.0F * camera.cy / high) - 1.0F) * ahead.at(i));
        clip.m[2][i] = i == 3 ? camera.near_z : 0.0F;
        clip.m[3][i] = ahead.at(i);
    }
    return clip;
}

// `bytes` of `values`, for an upload.
template <class T>
std::span<const std::byte>
bytes_of(const std::vector<T>& values) {
    return std::as_bytes(std::span(values));
}

} // namespace

struct MeshView::State {
    Gpu& gpu;
    GpuDevice device;
    std::vector<SourceRange> ranges;
    std::vector<uint32_t> row_of;
    std::vector<SourceMaterial> materials;

    GpuBuffer vertices, indices;
    GpuBuffer tints; // one colour a drawn triangle; one word, unread, with no tint
    std::vector<GpuImage> images;
    GpuImage white; // for a material without an image, or whose image does not read

    VkSampler sampler = VK_NULL_HANDLE;
    VkDescriptorSetLayout surface_layout = VK_NULL_HANDLE, tint_layout = VK_NULL_HANDLE;
    VkDescriptorPool pool = VK_NULL_HANDLE;
    std::vector<VkDescriptorSet> surfaces; // one a material
    VkDescriptorSet tint_set = VK_NULL_HANDLE;
    VkRenderPass pass = VK_NULL_HANDLE;
    VkPipelineLayout layout = VK_NULL_HANDLE;
    VkPipeline pipeline = VK_NULL_HANDLE;

    // What a draw writes, all `picture.shape` large.
    GpuImage picture, triangles, depth;
    VkFramebuffer framebuffer = VK_NULL_HANDLE;
    VkDescriptorSet shown = VK_NULL_HANDLE; // `picture`, as ImGui draws it
    bool drawn = false;                     // `triangles` holds a picture's
    bool waiting = false;                   // a draw asked for that no frame has held yet

    mat4f_t to_world = mat4f_identity();
    bool tinted = false;
    std::optional<uint32_t> marked; // the object highlight() named

    State(Gpu& window, const SourcePicture& source)
        : gpu(window), device(window.device()), ranges(source.mesh.ranges), row_of(source.mesh.row_of),
          materials(source.mesh.materials) {}

    ~State();
    State(const State&) = delete;
    State& operator=(const State&) = delete;
    State(State&&) = delete;
    State& operator=(State&&) = delete;

    bool load(const SourcePicture& source, std::string* why);
    bool load_images(const SourcePicture& source);
    bool make_sets();
    bool make_pass();
    bool make_pipeline();
    bool resize(uint32_t width, uint32_t height);
    void drop_targets();
    void write_tint_set() const;
    void record(VkCommandBuffer commands, const ViewCamera& camera) const;
};

MeshView::State::~State() {
    (void)vkDeviceWaitIdle(device.device);
    drop_targets();
    vkDestroyPipeline(device.device, pipeline, nullptr);
    vkDestroyPipelineLayout(device.device, layout, nullptr);
    vkDestroyRenderPass(device.device, pass, nullptr);
    vkDestroyDescriptorPool(device.device, pool, nullptr);
    vkDestroyDescriptorSetLayout(device.device, surface_layout, nullptr);
    vkDestroyDescriptorSetLayout(device.device, tint_layout, nullptr);
    vkDestroySampler(device.device, sampler, nullptr);
}

void
MeshView::State::drop_targets() {
    if (shown != VK_NULL_HANDLE) {
        ImGui_ImplVulkan_RemoveTexture(shown);
        shown = VK_NULL_HANDLE;
    }
    vkDestroyFramebuffer(device.device, framebuffer, nullptr);
    framebuffer = VK_NULL_HANDLE;
    picture = {};
    triangles = {};
    depth = {};
    drawn = false;
}

bool
MeshView::State::load(const SourcePicture& source, std::string* why) {
    // Read in place by a ray tracer, where the device has one.
    const VkBufferUsageFlags traced = device.ray_query
                                          ? VK_BUFFER_USAGE_SHADER_DEVICE_ADDRESS_BIT
                                                | VK_BUFFER_USAGE_ACCELERATION_STRUCTURE_BUILD_INPUT_READ_ONLY_BIT_KHR
                                          : 0U;
    vertices = upload(device, bytes_of(source.mesh.vertices), VK_BUFFER_USAGE_VERTEX_BUFFER_BIT | traced);
    indices = upload(device, bytes_of(source.mesh.indices), VK_BUFFER_USAGE_INDEX_BUFFER_BIT | traced);
    tints = upload(device, bytes_of(std::vector<uint32_t>{0}), VK_BUFFER_USAGE_STORAGE_BUFFER_BIT);
    if (vertices.handle == VK_NULL_HANDLE || indices.handle == VK_NULL_HANDLE || tints.handle == VK_NULL_HANDLE
        || !load_images(source)) {
        *why = "the graphics card has no room for the mesh and its textures";
        return false;
    }
    if (!make_sets() || !make_pass() || !make_pipeline()) {
        *why = "the graphics card's driver refused the source view's drawing";
        return false;
    }
    return true;
}

bool
MeshView::State::load_images(const SourcePicture& source) {
    const std::vector<std::byte> opaque(4, std::byte{0xFF});
    white =
        upload_image(device, {.format = TexelFormat::Rgba, .width = 1, .height = 1, .mips = 1, .bytes = opaque}, false);
    if (white.handle == VK_NULL_HANDLE) {
        return false;
    }
    // An opacity map is read as it is; any other image holds colours, sRGB.
    std::vector<bool> colour(source.images.size(), true);
    for (const SourceMaterial& material : materials) {
        if (material.opacity != SourceMaterial::NO_IMAGE && material.opacity != material.base_colour) {
            colour.at(static_cast<size_t>(material.opacity)) = false;
        }
    }
    for (size_t i = 0; i < source.images.size(); i++) {
        const std::optional<Texels>& texels = source.images[i];
        images.push_back(texels ? upload_image(device, *texels, colour[i]) : GpuImage{});
        if (texels && images.back().handle == VK_NULL_HANDLE) {
            return false;
        }
    }
    return true;
}

bool
MeshView::State::make_sets() {
    VkSamplerCreateInfo sampling = {};
    sampling.sType = VK_STRUCTURE_TYPE_SAMPLER_CREATE_INFO;
    sampling.magFilter = VK_FILTER_LINEAR;
    sampling.minFilter = VK_FILTER_LINEAR;
    sampling.mipmapMode = VK_SAMPLER_MIPMAP_MODE_LINEAR;
    sampling.addressModeU = VK_SAMPLER_ADDRESS_MODE_REPEAT;
    sampling.addressModeV = VK_SAMPLER_ADDRESS_MODE_REPEAT;
    sampling.addressModeW = VK_SAMPLER_ADDRESS_MODE_REPEAT;
    sampling.anisotropyEnable = device.anisotropy ? VK_TRUE : VK_FALSE;
    sampling.maxAnisotropy = ANISOTROPY;
    sampling.maxLod = VK_LOD_CLAMP_NONE;

    const auto binding = [](uint32_t at, VkDescriptorType type) {
        return VkDescriptorSetLayoutBinding{.binding = at,
                                            .descriptorType = type,
                                            .descriptorCount = 1,
                                            .stageFlags = VK_SHADER_STAGE_FRAGMENT_BIT,
                                            .pImmutableSamplers = nullptr};
    };
    const std::array<VkDescriptorSetLayoutBinding, 2> maps = {binding(0, VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER),
                                                              binding(1, VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER)};
    const VkDescriptorSetLayoutBinding tint = binding(0, VK_DESCRIPTOR_TYPE_STORAGE_BUFFER);
    VkDescriptorSetLayoutCreateInfo surface = {};
    surface.sType = VK_STRUCTURE_TYPE_DESCRIPTOR_SET_LAYOUT_CREATE_INFO;
    surface.bindingCount = static_cast<uint32_t>(maps.size());
    surface.pBindings = maps.data();
    VkDescriptorSetLayoutCreateInfo colours = surface;
    colours.bindingCount = 1;
    colours.pBindings = &tint;

    const auto count = static_cast<uint32_t>(materials.size());
    const std::array<VkDescriptorPoolSize, 2> sizes = {
        VkDescriptorPoolSize{.type = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER,
                             .descriptorCount = count * static_cast<uint32_t>(maps.size())},
        VkDescriptorPoolSize{.type = VK_DESCRIPTOR_TYPE_STORAGE_BUFFER, .descriptorCount = 1}};
    VkDescriptorPoolCreateInfo room = {};
    room.sType = VK_STRUCTURE_TYPE_DESCRIPTOR_POOL_CREATE_INFO;
    room.maxSets = count + 1;
    room.poolSizeCount = static_cast<uint32_t>(sizes.size());
    room.pPoolSizes = sizes.data();
    if (vkCreateSampler(device.device, &sampling, nullptr, &sampler) != VK_SUCCESS
        || vkCreateDescriptorSetLayout(device.device, &surface, nullptr, &surface_layout) != VK_SUCCESS
        || vkCreateDescriptorSetLayout(device.device, &colours, nullptr, &tint_layout) != VK_SUCCESS
        || vkCreateDescriptorPool(device.device, &room, nullptr, &pool) != VK_SUCCESS) {
        return false;
    }

    std::vector<VkDescriptorSetLayout> layouts(count, surface_layout);
    layouts.push_back(tint_layout);
    std::vector<VkDescriptorSet> sets(layouts.size());
    VkDescriptorSetAllocateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_DESCRIPTOR_SET_ALLOCATE_INFO;
    info.descriptorPool = pool;
    info.descriptorSetCount = static_cast<uint32_t>(layouts.size());
    info.pSetLayouts = layouts.data();
    if (vkAllocateDescriptorSets(device.device, &info, sets.data()) != VK_SUCCESS) {
        return false;
    }
    tint_set = sets.back();
    sets.pop_back();
    surfaces = std::move(sets);
    write_tint_set();

    const auto view_of = [this](int image) {
        const bool has = image != SourceMaterial::NO_IMAGE && images.at(static_cast<size_t>(image)).view != nullptr;
        return has ? images.at(static_cast<size_t>(image)).view : white.view;
    };
    for (size_t i = 0; i < materials.size(); i++) {
        const std::array<VkDescriptorImageInfo, 2> shown_maps = {
            VkDescriptorImageInfo{.sampler = sampler,
                                  .imageView = view_of(materials[i].base_colour),
                                  .imageLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL},
            VkDescriptorImageInfo{.sampler = sampler,
                                  .imageView = view_of(materials[i].opacity),
                                  .imageLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL}};
        VkWriteDescriptorSet write = {};
        write.sType = VK_STRUCTURE_TYPE_WRITE_DESCRIPTOR_SET;
        write.dstSet = surfaces[i];
        write.descriptorCount = static_cast<uint32_t>(shown_maps.size());
        write.descriptorType = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        write.pImageInfo = shown_maps.data();
        vkUpdateDescriptorSets(device.device, 1, &write, 0, nullptr);
    }
    return true;
}

void
MeshView::State::write_tint_set() const {
    const VkDescriptorBufferInfo buffer = {.buffer = tints.handle, .offset = 0, .range = VK_WHOLE_SIZE};
    VkWriteDescriptorSet write = {};
    write.sType = VK_STRUCTURE_TYPE_WRITE_DESCRIPTOR_SET;
    write.dstSet = tint_set;
    write.descriptorCount = 1;
    write.descriptorType = VK_DESCRIPTOR_TYPE_STORAGE_BUFFER;
    write.pBufferInfo = &buffer;
    vkUpdateDescriptorSets(device.device, 1, &write, 0, nullptr);
}

bool
MeshView::State::make_pass() {
    const auto target = [](VkFormat format, VkAttachmentStoreOp store, VkImageLayout after) {
        VkAttachmentDescription made = {};
        made.format = format;
        made.samples = VK_SAMPLE_COUNT_1_BIT;
        made.loadOp = VK_ATTACHMENT_LOAD_OP_CLEAR;
        made.storeOp = store;
        made.stencilLoadOp = VK_ATTACHMENT_LOAD_OP_DONT_CARE;
        made.stencilStoreOp = VK_ATTACHMENT_STORE_OP_DONT_CARE;
        made.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;
        made.finalLayout = after;
        return made;
    };
    const std::array<VkAttachmentDescription, 3> targets = {
        target(PICTURE_FORMAT, VK_ATTACHMENT_STORE_OP_STORE, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL),
        target(TRIANGLE_FORMAT, VK_ATTACHMENT_STORE_OP_STORE, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL),
        target(DEPTH_FORMAT, VK_ATTACHMENT_STORE_OP_DONT_CARE, VK_IMAGE_LAYOUT_DEPTH_STENCIL_ATTACHMENT_OPTIMAL)};
    const std::array<VkAttachmentReference, 2> colours = {
        VkAttachmentReference{.attachment = 0, .layout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL},
        VkAttachmentReference{.attachment = 1, .layout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL}};
    const VkAttachmentReference nearest = {.attachment = 2, .layout = VK_IMAGE_LAYOUT_DEPTH_STENCIL_ATTACHMENT_OPTIMAL};
    VkSubpassDescription subpass = {};
    subpass.pipelineBindPoint = VK_PIPELINE_BIND_POINT_GRAPHICS;
    subpass.colorAttachmentCount = static_cast<uint32_t>(colours.size());
    subpass.pColorAttachments = colours.data();
    subpass.pDepthStencilAttachment = &nearest;
    // One set of targets for every frame in flight: each draw waits for the
    // frame before to have read them, and ImGui and row_at() for the draw.
    VkSubpassDependency before = {};
    before.srcSubpass = VK_SUBPASS_EXTERNAL;
    before.srcStageMask = VK_PIPELINE_STAGE_ALL_COMMANDS_BIT;
    before.dstStageMask = VK_PIPELINE_STAGE_ALL_GRAPHICS_BIT;
    before.srcAccessMask = VK_ACCESS_MEMORY_WRITE_BIT;
    before.dstAccessMask = VK_ACCESS_COLOR_ATTACHMENT_WRITE_BIT | VK_ACCESS_DEPTH_STENCIL_ATTACHMENT_READ_BIT
                           | VK_ACCESS_DEPTH_STENCIL_ATTACHMENT_WRITE_BIT;
    VkSubpassDependency after = {};
    after.dstSubpass = VK_SUBPASS_EXTERNAL;
    after.srcStageMask = VK_PIPELINE_STAGE_COLOR_ATTACHMENT_OUTPUT_BIT;
    after.dstStageMask = VK_PIPELINE_STAGE_FRAGMENT_SHADER_BIT | VK_PIPELINE_STAGE_TRANSFER_BIT;
    after.srcAccessMask = VK_ACCESS_COLOR_ATTACHMENT_WRITE_BIT;
    after.dstAccessMask = VK_ACCESS_SHADER_READ_BIT | VK_ACCESS_TRANSFER_READ_BIT;
    const std::array<VkSubpassDependency, 2> order = {before, after};
    VkRenderPassCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_RENDER_PASS_CREATE_INFO;
    info.attachmentCount = static_cast<uint32_t>(targets.size());
    info.pAttachments = targets.data();
    info.subpassCount = 1;
    info.pSubpasses = &subpass;
    info.dependencyCount = static_cast<uint32_t>(order.size());
    info.pDependencies = order.data();
    return vkCreateRenderPass(device.device, &info, nullptr, &pass) == VK_SUCCESS;
}

bool
MeshView::State::make_pipeline() {
    const std::array<VkDescriptorSetLayout, 2> sets = {surface_layout, tint_layout};
    const VkPushConstantRange push = {
        .stageFlags = VK_SHADER_STAGE_VERTEX_BIT | VK_SHADER_STAGE_FRAGMENT_BIT, .offset = 0, .size = sizeof(Draw)};
    VkPipelineLayoutCreateInfo takes = {};
    takes.sType = VK_STRUCTURE_TYPE_PIPELINE_LAYOUT_CREATE_INFO;
    takes.setLayoutCount = static_cast<uint32_t>(sets.size());
    takes.pSetLayouts = sets.data();
    takes.pushConstantRangeCount = 1;
    takes.pPushConstantRanges = &push;
    if (vkCreatePipelineLayout(device.device, &takes, nullptr, &layout) != VK_SUCCESS) {
        return false;
    }
    const auto module = [this](std::span<const uint32_t> words) {
        VkShaderModuleCreateInfo info = {};
        info.sType = VK_STRUCTURE_TYPE_SHADER_MODULE_CREATE_INFO;
        info.codeSize = words.size_bytes();
        info.pCode = words.data();
        VkShaderModule made = VK_NULL_HANDLE;
        (void)vkCreateShaderModule(device.device, &info, nullptr, &made);
        return made;
    };
    const VkShaderModule vertex = module(VERTEX_SPV);
    const VkShaderModule fragment = module(FRAGMENT_SPV);
    const auto stage = [](VkShaderStageFlagBits at, VkShaderModule code) {
        VkPipelineShaderStageCreateInfo info = {};
        info.sType = VK_STRUCTURE_TYPE_PIPELINE_SHADER_STAGE_CREATE_INFO;
        info.stage = at;
        info.module = code;
        info.pName = "main";
        return info;
    };
    const std::array<VkPipelineShaderStageCreateInfo, 2> stages = {stage(VK_SHADER_STAGE_VERTEX_BIT, vertex),
                                                                   stage(VK_SHADER_STAGE_FRAGMENT_BIT, fragment)};

    const VkVertexInputBindingDescription corner = {
        .binding = 0, .stride = sizeof(SourceVertex), .inputRate = VK_VERTEX_INPUT_RATE_VERTEX};
    const auto field = [](uint32_t location, VkFormat format, size_t offset) {
        return VkVertexInputAttributeDescription{
            .location = location, .binding = 0, .format = format, .offset = static_cast<uint32_t>(offset)};
    };
    const std::array<VkVertexInputAttributeDescription, 4> fields = {
        field(0, VK_FORMAT_R32G32B32_SFLOAT, offsetof(SourceVertex, position)),
        field(1, VK_FORMAT_R32G32B32_SFLOAT, offsetof(SourceVertex, normal)),
        field(2, VK_FORMAT_R32G32_SFLOAT, offsetof(SourceVertex, u)),
        field(3, VK_FORMAT_R8G8B8A8_UNORM, offsetof(SourceVertex, colour))};
    VkPipelineVertexInputStateCreateInfo input = {};
    input.sType = VK_STRUCTURE_TYPE_PIPELINE_VERTEX_INPUT_STATE_CREATE_INFO;
    input.vertexBindingDescriptionCount = 1;
    input.pVertexBindingDescriptions = &corner;
    input.vertexAttributeDescriptionCount = static_cast<uint32_t>(fields.size());
    input.pVertexAttributeDescriptions = fields.data();

    VkPipelineInputAssemblyStateCreateInfo assembly = {};
    assembly.sType = VK_STRUCTURE_TYPE_PIPELINE_INPUT_ASSEMBLY_STATE_CREATE_INFO;
    assembly.topology = VK_PRIMITIVE_TOPOLOGY_TRIANGLE_LIST;
    VkPipelineViewportStateCreateInfo viewport = {};
    viewport.sType = VK_STRUCTURE_TYPE_PIPELINE_VIEWPORT_STATE_CREATE_INFO;
    viewport.viewportCount = 1;
    viewport.scissorCount = 1;
    VkPipelineRasterizationStateCreateInfo raster = {};
    raster.sType = VK_STRUCTURE_TYPE_PIPELINE_RASTERIZATION_STATE_CREATE_INFO;
    raster.polygonMode = VK_POLYGON_MODE_FILL;
    raster.cullMode = VK_CULL_MODE_NONE; // a leaf has one side in the file and two to the eye
    raster.lineWidth = 1.0F;
    VkPipelineMultisampleStateCreateInfo samples = {};
    samples.sType = VK_STRUCTURE_TYPE_PIPELINE_MULTISAMPLE_STATE_CREATE_INFO;
    samples.rasterizationSamples = VK_SAMPLE_COUNT_1_BIT;
    VkPipelineDepthStencilStateCreateInfo nearest = {};
    nearest.sType = VK_STRUCTURE_TYPE_PIPELINE_DEPTH_STENCIL_STATE_CREATE_INFO;
    nearest.depthTestEnable = VK_TRUE;
    nearest.depthWriteEnable = VK_TRUE;
    nearest.depthCompareOp = VK_COMPARE_OP_GREATER;
    VkPipelineColorBlendAttachmentState every = {};
    every.colorWriteMask =
        VK_COLOR_COMPONENT_R_BIT | VK_COLOR_COMPONENT_G_BIT | VK_COLOR_COMPONENT_B_BIT | VK_COLOR_COMPONENT_A_BIT;
    const std::array<VkPipelineColorBlendAttachmentState, 2> written = {every, every};
    VkPipelineColorBlendStateCreateInfo blend = {};
    blend.sType = VK_STRUCTURE_TYPE_PIPELINE_COLOR_BLEND_STATE_CREATE_INFO;
    blend.attachmentCount = static_cast<uint32_t>(written.size());
    blend.pAttachments = written.data();
    const std::array<VkDynamicState, 2> sized = {VK_DYNAMIC_STATE_VIEWPORT, VK_DYNAMIC_STATE_SCISSOR};
    VkPipelineDynamicStateCreateInfo dynamic = {};
    dynamic.sType = VK_STRUCTURE_TYPE_PIPELINE_DYNAMIC_STATE_CREATE_INFO;
    dynamic.dynamicStateCount = static_cast<uint32_t>(sized.size());
    dynamic.pDynamicStates = sized.data();

    VkGraphicsPipelineCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_GRAPHICS_PIPELINE_CREATE_INFO;
    info.stageCount = static_cast<uint32_t>(stages.size());
    info.pStages = stages.data();
    info.pVertexInputState = &input;
    info.pInputAssemblyState = &assembly;
    info.pViewportState = &viewport;
    info.pRasterizationState = &raster;
    info.pMultisampleState = &samples;
    info.pDepthStencilState = &nearest;
    info.pColorBlendState = &blend;
    info.pDynamicState = &dynamic;
    info.layout = layout;
    info.renderPass = pass;
    const bool made =
        vertex != VK_NULL_HANDLE && fragment != VK_NULL_HANDLE
        && vkCreateGraphicsPipelines(device.device, VK_NULL_HANDLE, 1, &info, nullptr, &pipeline) == VK_SUCCESS;
    vkDestroyShaderModule(device.device, vertex, nullptr);
    vkDestroyShaderModule(device.device, fragment, nullptr);
    return made;
}

bool
MeshView::State::resize(uint32_t width, uint32_t height) {
    if (framebuffer != VK_NULL_HANDLE && picture.shape.width == width && picture.shape.height == height) {
        return true;
    }
    (void)vkDeviceWaitIdle(device.device);
    drop_targets();
    const auto target = [&](VkFormat format, VkImageUsageFlags usage) {
        return GpuImage(device, {.format = format, .width = width, .height = height, .mips = 1, .usage = usage});
    };
    picture = target(PICTURE_FORMAT, VK_IMAGE_USAGE_COLOR_ATTACHMENT_BIT | VK_IMAGE_USAGE_SAMPLED_BIT);
    triangles = target(TRIANGLE_FORMAT, VK_IMAGE_USAGE_COLOR_ATTACHMENT_BIT | VK_IMAGE_USAGE_TRANSFER_SRC_BIT);
    depth = target(DEPTH_FORMAT, VK_IMAGE_USAGE_DEPTH_STENCIL_ATTACHMENT_BIT);
    const std::array<VkImageView, 3> views = {picture.view, triangles.view, depth.view};
    VkFramebufferCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_FRAMEBUFFER_CREATE_INFO;
    info.renderPass = pass;
    info.attachmentCount = static_cast<uint32_t>(views.size());
    info.pAttachments = views.data();
    info.width = width;
    info.height = height;
    info.layers = 1;
    if (std::ranges::find(views, VkImageView{VK_NULL_HANDLE}) != views.end()
        || vkCreateFramebuffer(device.device, &info, nullptr, &framebuffer) != VK_SUCCESS) {
        framebuffer = VK_NULL_HANDLE;
        drop_targets();
        return false;
    }
    shown = ImGui_ImplVulkan_AddTexture(picture.view, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL);
    return true;
}

void
MeshView::State::record(VkCommandBuffer commands, const ViewCamera& camera) const {
    const VkExtent2D size = {.width = picture.shape.width, .height = picture.shape.height};
    std::array<VkClearValue, 3> clear = {};
    clear[0].color = {.float32 = {BACKGROUND, BACKGROUND, BACKGROUND, 1.0F}};
    clear[1].color = {.uint32 = {0, 0, 0, 0}};
    clear[2].depthStencil = {.depth = 0.0F, .stencil = 0};
    VkRenderPassBeginInfo begin = {};
    begin.sType = VK_STRUCTURE_TYPE_RENDER_PASS_BEGIN_INFO;
    begin.renderPass = pass;
    begin.framebuffer = framebuffer;
    begin.renderArea.extent = size;
    begin.clearValueCount = static_cast<uint32_t>(clear.size());
    begin.pClearValues = clear.data();
    vkCmdBeginRenderPass(commands, &begin, VK_SUBPASS_CONTENTS_INLINE);
    vkCmdBindPipeline(commands, VK_PIPELINE_BIND_POINT_GRAPHICS, pipeline);
    const VkViewport whole = {.x = 0.0F,
                              .y = 0.0F,
                              .width = static_cast<float>(size.width),
                              .height = static_cast<float>(size.height),
                              .minDepth = 0.0F,
                              .maxDepth = 1.0F};
    const VkRect2D scissor = {.offset = {}, .extent = size};
    vkCmdSetViewport(commands, 0, 1, &whole);
    vkCmdSetScissor(commands, 0, 1, &scissor);
    const VkDeviceSize start = 0;
    vkCmdBindVertexBuffers(commands, 0, 1, &vertices.handle, &start);
    vkCmdBindIndexBuffer(commands, indices.handle, 0, VK_INDEX_TYPE_UINT32);
    vkCmdBindDescriptorSets(commands, VK_PIPELINE_BIND_POINT_GRAPHICS, layout, 1, 1, &tint_set, 0, nullptr);

    Draw draw = {};
    const mat4f_t to_clip = mat4f_mul(world_to_clip(camera), to_world);
    for (size_t row = 0; row < 4; row++) {
        for (size_t column = 0; column < 4; column++) {
            draw.to_clip.at((column * 4) + row) = to_clip.m[row][column];
        }
    }
    // The light in the mesh's space: the placement's turn and mirror undone, its one scale divided out.
    const auto along = [this](int column) {
        return vec3f_t{to_world.m[0][column], to_world.m[1][column], to_world.m[2][column]};
    };
    const vec3f_t light = vec3f_normalize(
        {.x = vec3f_dot(along(0), TO_LIGHT), .y = vec3f_dot(along(1), TO_LIGHT), .z = vec3f_dot(along(2), TO_LIGHT)});
    draw.to_light = {light.x, light.y, light.z, 0.0F};
    constexpr VkShaderStageFlags BOTH = VK_SHADER_STAGE_VERTEX_BIT | VK_SHADER_STAGE_FRAGMENT_BIT;
    for (const SourceRange& range : ranges) {
        const SourceMaterial& material = materials.at(range.material);
        draw.colour = material.colour;
        draw.first_triangle = range.first_index / 3;
        draw.flags =
            (material.cut_out ? CUT_OUT : 0U) | (tinted ? TINTED : 0U) | (range.object == marked ? MARKED : 0U);
        vkCmdPushConstants(commands, layout, BOTH, 0, sizeof draw, &draw);
        vkCmdBindDescriptorSets(commands, VK_PIPELINE_BIND_POINT_GRAPHICS, layout, 0, 1, &surfaces.at(range.material),
                                0, nullptr);
        vkCmdDrawIndexed(commands, range.index_count, 1, range.first_index, 0, 0);
    }
    vkCmdEndRenderPass(commands);
}

std::unique_ptr<MeshView>
MeshView::make(Gpu& gpu, const SourcePicture& source, std::string* why) {
    if (!gpu.device().triangle_ids) {
        *why = "the graphics card cannot name a pixel's triangle (Vulkan's geometryShader feature)";
        return nullptr;
    }
    auto state = std::make_unique<State>(gpu, source);
    if (!state->load(source, why)) {
        return nullptr;
    }
    return std::unique_ptr<MeshView>(new MeshView(std::move(state)));
}

MeshView::MeshView(std::unique_ptr<State> state) : state_(std::move(state)) {}

MeshView::~MeshView() = default;

void
MeshView::place(const mat4f_t& to_world) {
    state_->to_world = to_world;
}

void
MeshView::tint(std::span<const uint32_t> row_colours) {
    State& s = *state_;
    s.tinted = !row_colours.empty();
    if (!s.tinted) {
        return;
    }
    std::vector<uint32_t> drawn(s.row_of.size());
    std::ranges::transform(s.row_of, drawn.begin(), [&](uint32_t row) { return row_colours[row]; });
    GpuBuffer made = upload(s.device, bytes_of(drawn), VK_BUFFER_USAGE_STORAGE_BUFFER_BIT);
    if (made.handle == VK_NULL_HANDLE) {
        s.tinted = false;
        return;
    }
    (void)vkDeviceWaitIdle(s.device.device);
    s.tints = std::move(made);
    s.write_tint_set();
}

void
MeshView::highlight(std::optional<uint32_t> object) {
    state_->marked = object;
}

void
MeshView::draw(const ViewCamera& camera) {
    State& s = *state_;
    if (camera.width <= 0 || camera.height <= 0
        || !s.resize(static_cast<uint32_t>(camera.width), static_cast<uint32_t>(camera.height))) {
        return;
    }
    s.waiting = true;
    s.gpu.before_panels([&s, camera](VkCommandBuffer commands) {
        s.record(commands, camera);
        s.drawn = true;
        s.waiting = false;
    });
}

bool
MeshView::waiting() const {
    return state_->waiting;
}

ImTextureRef
MeshView::picture() const {
    return {std::bit_cast<ImTextureID>(state_->shown)};
}

std::optional<uint32_t>
MeshView::row_at(int x, int y) {
    const State& s = *state_;
    if (!s.drawn || x < 0 || y < 0 || std::cmp_greater_equal(x, s.picture.shape.width)
        || std::cmp_greater_equal(y, s.picture.shape.height)) {
        return std::nullopt;
    }
    const GpuBuffer pixel(s.device, sizeof(uint32_t), VK_BUFFER_USAGE_TRANSFER_DST_BIT,
                          VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    const bool copied =
        pixel.handle != VK_NULL_HANDLE && run_once(s.device, [&](VkCommandBuffer commands) {
            VkBufferImageCopy copy = {};
            copy.imageSubresource = {
                .aspectMask = VK_IMAGE_ASPECT_COLOR_BIT, .mipLevel = 0, .baseArrayLayer = 0, .layerCount = 1};
            copy.imageOffset = {.x = x, .y = y, .z = 0};
            copy.imageExtent = {.width = 1, .height = 1, .depth = 1};
            vkCmdCopyImageToBuffer(commands, s.triangles.handle, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, pixel.handle, 1,
                                   &copy);
        });
    void* mapped = nullptr; // NOLINT(misc-const-correctness): vkMapMemory writes through a void**
    if (!copied || vkMapMemory(s.device.device, pixel.memory, 0, VK_WHOLE_SIZE, 0, &mapped) != VK_SUCCESS) {
        return std::nullopt;
    }
    uint32_t triangle = 0;
    std::memcpy(&triangle, mapped, sizeof triangle);
    vkUnmapMemory(s.device.device, pixel.memory);
    return triangle == 0 ? std::nullopt : std::optional(s.row_of.at(triangle - 1));
}

size_t
MeshView::memory_bytes() const {
    const State& s = *state_;
    size_t bytes = s.vertices.bytes + s.indices.bytes + s.tints.bytes + s.white.bytes + s.picture.bytes
                   + s.triangles.bytes + s.depth.bytes;
    for (const GpuImage& image : s.images) {
        bytes += image.bytes;
    }
    return bytes;
}

} // namespace loupe::window
