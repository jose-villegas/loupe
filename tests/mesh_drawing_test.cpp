// The mesh drawing on a Vulkan device of its own, with no window: every
// triangle given to it is drawn, by the GPU's own count, more than 16-bit
// indices could name, and images go up whether they share a staging batch or
// one is too large for any. A drawing's depth tells what it hides. It links the drawing library alone, so the
// drawing needs nothing of the window to build or run.
#include <volk.h>

#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <format>
#include <memory>
#include <optional>
#include <string>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "draw/gpu_device.hpp"
#include "draw/gpu_memory.hpp"
#include "draw/mesh_drawing.hpp"
#include "mesh_squares.hpp"
#include "source/mesh_builder.hpp"
#include "source/texels.hpp"

using namespace loupe::source;
using namespace loupe::test;
using loupe::draw::GpuDevice;
using loupe::draw::MeshDrawing;
using loupe::draw::SourcePicture;

namespace {

Tally check{.test = "mesh drawing"};

// A Vulkan 1.1 device with one graphics queue that names a pixel's triangle and counts what it draws.
class Device {
  public:
    // Empty, with `why` set, when this machine has no such device.
    static std::unique_ptr<Device>
    open(std::string* why) {
        auto made = std::unique_ptr<Device>(new Device);
        return made->start(why) ? std::move(made) : nullptr;
    }

    ~Device() {
        if (gpu.device != VK_NULL_HANDLE) {
            vkDestroyDevice(gpu.device, nullptr);
        }
        if (instance_ != VK_NULL_HANDLE) {
            vkDestroyInstance(instance_, nullptr);
        }
    }

    Device(const Device&) = delete;
    Device& operator=(const Device&) = delete;
    Device(Device&&) = delete;
    Device& operator=(Device&&) = delete;

    GpuDevice gpu;

  private:
    Device() = default;

    bool
    start(std::string* why) {
        if (volkInitialize() != VK_SUCCESS) {
            *why = "no Vulkan loader";
            return false;
        }
        VkApplicationInfo app = {};
        app.sType = VK_STRUCTURE_TYPE_APPLICATION_INFO;
        app.apiVersion = VK_API_VERSION_1_1;
        VkInstanceCreateInfo info = {};
        info.sType = VK_STRUCTURE_TYPE_INSTANCE_CREATE_INFO;
        info.pApplicationInfo = &app;
        if (vkCreateInstance(&info, nullptr, &instance_) != VK_SUCCESS) {
            *why = "no Vulkan instance";
            return false;
        }
        volkLoadInstance(instance_);
        uint32_t count = 0;
        vkEnumeratePhysicalDevices(instance_, &count, nullptr);
        std::vector<VkPhysicalDevice> physicals(count);
        vkEnumeratePhysicalDevices(instance_, &count, physicals.data());
        for (VkPhysicalDevice physical : physicals) {
            if (const std::optional<uint32_t> family = graphics_family(physical); family && take(physical, *family)) {
                return true;
            }
        }
        *why = "no Vulkan device with geometry shaders and pipeline statistics";
        return false;
    }

    static std::optional<uint32_t>
    graphics_family(VkPhysicalDevice physical) {
        uint32_t count = 0;
        vkGetPhysicalDeviceQueueFamilyProperties(physical, &count, nullptr);
        std::vector<VkQueueFamilyProperties> families(count);
        vkGetPhysicalDeviceQueueFamilyProperties(physical, &count, families.data());
        for (uint32_t family = 0; family < count; family++) {
            if ((families[family].queueFlags & VK_QUEUE_GRAPHICS_BIT) != 0) {
                return family;
            }
        }
        return std::nullopt;
    }

    bool
    take(VkPhysicalDevice physical, uint32_t family) {
        VkPhysicalDeviceFeatures has = {};
        vkGetPhysicalDeviceFeatures(physical, &has);
        if (has.geometryShader != VK_TRUE || has.pipelineStatisticsQuery != VK_TRUE) {
            return false;
        }
        const float priority = 1.0F;
        VkDeviceQueueCreateInfo queue = {};
        queue.sType = VK_STRUCTURE_TYPE_DEVICE_QUEUE_CREATE_INFO;
        queue.queueFamilyIndex = family;
        queue.queueCount = 1;
        queue.pQueuePriorities = &priority;
        VkPhysicalDeviceFeatures wanted = {};
        wanted.geometryShader = VK_TRUE;
        wanted.pipelineStatisticsQuery = VK_TRUE;
        wanted.textureCompressionBC = has.textureCompressionBC;
        VkDeviceCreateInfo info = {};
        info.sType = VK_STRUCTURE_TYPE_DEVICE_CREATE_INFO;
        info.queueCreateInfoCount = 1;
        info.pQueueCreateInfos = &queue;
        info.pEnabledFeatures = &wanted;
        VkDevice device = VK_NULL_HANDLE;
        if (vkCreateDevice(physical, &info, nullptr, &device) != VK_SUCCESS) {
            return false;
        }
        volkLoadDevice(device);
        VkQueue made = VK_NULL_HANDLE;
        vkGetDeviceQueue(device, family, 0, &made);
        gpu = loupe::draw::describe(physical, device, made, family, wanted);
        return true;
    }

    VkInstance instance_ = VK_NULL_HANDLE;
};

// OBJECTS strips of TRIANGLES each, more than 16-bit indices could name in all, counted by the GPU.
void
every_triangle(const GpuDevice& gpu) {
    constexpr uint32_t OBJECTS = 48;
    constexpr uint32_t TRIANGLES = 45'000;
    SourcePicture source;
    source.mesh.materials = {{.name = "plain"}};
    for (uint32_t object = 0; object < OBJECTS; object++) {
        const auto first = static_cast<uint32_t>(source.mesh.vertices.size());
        const auto row = static_cast<uint32_t>(source.mesh.row_of.size());
        for (uint32_t i = 0; i < TRIANGLES + 2; i++) {
            const vec3f_t at = {.x = -2.0F + (4.0F * static_cast<float>(i) / static_cast<float>(TRIANGLES)),
                                .y = -1.0F + (static_cast<float>(object + (i % 2)) / 24.0F),
                                .z = 2.0F};
            source.mesh.vertices.push_back(
                {.position = at, .normal = {.x = 0, .y = 0, .z = -1}, .u = 0, .v = 0, .colour = WHITE});
        }
        source.mesh.ranges.push_back({.first_index = static_cast<uint32_t>(source.mesh.indices.size()),
                                      .index_count = TRIANGLES * 3,
                                      .object = object,
                                      .material = 0});
        for (uint32_t i = 0; i < TRIANGLES; i++) {
            source.mesh.indices.insert(source.mesh.indices.end(), {first + i, first + i + 1, first + i + 2});
            source.mesh.row_of.push_back(row + i);
        }
        source.mesh.objects.push_back({.name = "strip", .first_row = row, .rows = TRIANGLES});
    }
    std::string why;
    const std::unique_ptr<MeshDrawing> drawing = MeshDrawing::make(gpu, std::move(source), &why);
    check(drawing != nullptr, "2.16 million triangles fit the GPU: " + why);
    VkQueryPoolCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_QUERY_POOL_CREATE_INFO;
    info.queryType = VK_QUERY_TYPE_PIPELINE_STATISTICS;
    info.queryCount = 1;
    info.pipelineStatistics = VK_QUERY_PIPELINE_STATISTIC_INPUT_ASSEMBLY_PRIMITIVES_BIT;
    VkQueryPool counts = VK_NULL_HANDLE;
    if (drawing == nullptr || !drawing->resize(SIDE, SIDE)
        || vkCreateQueryPool(gpu.device, &info, nullptr, &counts) != VK_SUCCESS) {
        check(false, "the GPU draws and counts what it draws");
        return;
    }
    check(loupe::draw::run_once(gpu,
                                [&](VkCommandBuffer commands) {
                                    vkCmdResetQueryPool(commands, counts, 0, 1);
                                    vkCmdBeginQuery(commands, counts, 0, 0);
                                    drawing->record(commands, CAMERA);
                                    vkCmdEndQuery(commands, counts, 0);
                                }),
          "the draw is submitted");
    uint64_t drawn = 0;
    check(vkGetQueryPoolResults(gpu.device, counts, 0, 1, sizeof drawn, &drawn, sizeof drawn,
                                VK_QUERY_RESULT_64_BIT | VK_QUERY_RESULT_WAIT_BIT)
              == VK_SUCCESS,
          "the count is read");
    vkDestroyQueryPool(gpu.device, counts, nullptr);
    check(drawn == uint64_t{OBJECTS} * TRIANGLES, std::format("the GPU was given {} triangles", drawn));
    std::printf("mesh drawing: %llu triangles in %zu MB\n", static_cast<unsigned long long>(drawn),
                drawing->memory_bytes() >> 20U);
}

// A plain RGBA image of one grey, its mips left to the GPU.
Texels
grey(uint32_t width, uint32_t height) {
    return {.format = TexelFormat::Rgba,
            .width = width,
            .height = height,
            .mips = 1,
            .bytes = std::vector<std::byte>(size_t{width} * height * 4, std::byte{0x80})};
}

// A BC1 image with every mip down to one block, each mip its own bytes.
Texels
blocks(uint32_t side) {
    Texels texels{.format = TexelFormat::Bc1, .width = side, .height = side, .mips = 0, .bytes = {}};
    for (uint32_t mip = side; mip >= 1; mip /= 2) {
        texels.bytes.resize(texels.bytes.size() + mip_bytes(TexelFormat::Bc1, mip, mip), std::byte{0x55});
        texels.mips++;
    }
    return texels;
}

// Two images that share a staging batch, one larger than any batch, and a
// block image with its mips after them: each reaches the GPU and is drawn.
void
batches(const GpuDevice& gpu) {
    constexpr uint32_t WIDE = 4096, HALF = 2048, TALL = 4224, BLOCKS = 64;
    SourcePicture source;
    source.images = {grey(WIDE, HALF), grey(WIDE, HALF), grey(WIDE, TALL),
                     gpu.block_textures ? blocks(BLOCKS) : unpacked(blocks(BLOCKS))};
    for (uint32_t i = 0; i < source.images.size(); i++) {
        source.mesh.images.push_back({.file = std::format("image{}.png", i), .bytes = {}});
        source.mesh.materials.push_back({.name = "painted", .base_colour = static_cast<int>(i)});
        const float x0 = -1.0F + (0.5F * static_cast<float>(i));
        add(source.mesh, {.x0 = x0, .y0 = -0.2F, .x1 = x0 + 0.4F, .y1 = 0.2F, .z = 2.0F, .material = i});
    }
    size_t texels = 0;
    for (const std::optional<Texels>& image : source.images) {
        texels += image ? image->bytes.size() : 0;
    }
    std::string why;
    const std::unique_ptr<MeshDrawing> drawing = MeshDrawing::make(gpu, std::move(source), &why);
    check(drawing != nullptr, "images of 32, 32, 69 MB and a block image go up: " + why);
    if (drawing == nullptr) {
        return;
    }
    check(drawing->memory_bytes() > texels,
          std::format("the GPU holds them all: {} MB", drawing->memory_bytes() >> 20U));
    check(drawing->resize(SIDE, SIDE)
              && loupe::draw::run_once(gpu, [&](VkCommandBuffer commands) { drawing->record(commands, CAMERA); }),
          "they are drawn");
    check(drawing->row_at(SIDE / 2 + 1, SIDE / 2).has_value(), "a painted square is under the middle");
}

// The depth copied with a draw's own commands tells what a square hides; a
// draw whose copy finds one under way has its own when asked again.
void
depth(const GpuDevice& gpu) {
    SourcePicture source;
    source.mesh.materials = {{.name = "plain"}};
    add(source.mesh, {.x0 = -0.2F, .y0 = -0.2F, .x1 = 0.2F, .y1 = 0.2F, .z = 2.0F, .material = 0});
    std::string why;
    const std::unique_ptr<MeshDrawing> drawing = MeshDrawing::make(gpu, std::move(source), &why);
    if (drawing == nullptr || !drawing->resize(SIDE, SIDE)) {
        check(false, "a square is drawn: " + why);
        return;
    }
    check(!drawing->depth().hides({.x = 0, .y = 0, .z = 3.0F}), "nothing hides before a depth is copied");
    loupe::ViewCamera back = CAMERA;
    back.eye.z -= 1.0F;
    check(loupe::draw::run_once(gpu,
                                [&](VkCommandBuffer commands) {
                                    drawing->record(commands, CAMERA);
                                    drawing->copy_depth(commands);
                                    drawing->record(commands, back);
                                    drawing->copy_depth(commands);
                                }),
          "two draws and a copy are submitted");
    const loupe::draw::PictureDepth first = drawing->depth();
    check(first.camera.eye.z == CAMERA.eye.z, "the copy is the first draw's");
    check(first.hides({.x = 0, .y = 0, .z = 3.0F}), "a point behind the square is hidden");
    check(!first.hides({.x = 0, .y = 0, .z = 2.0F}), "one on it is not");
    check(!first.hides({.x = 0, .y = 0, .z = 1.0F}), "nor one before it");
    check(!first.hides({.x = 0.5F, .y = 0, .z = 3.0F}), "nor one beside it");
    check(!first.hides({.x = 0, .y = 0, .z = -3.0F}), "nor one behind the eye");
    check(loupe::draw::run_once(gpu, [&](VkCommandBuffer commands) { drawing->copy_depth(commands); }),
          "the copy is asked for again");
    const loupe::draw::PictureDepth second = drawing->depth();
    check(second.camera.eye.z == back.eye.z && second.hides({.x = 0, .y = 0, .z = 3.0F}),
          "the second draw's depth follows");
}

} // namespace

int
main() {
    std::string why;
    const std::unique_ptr<Device> device = Device::open(&why);
    if (device == nullptr) {
        std::printf("SKIP: %s\n", why.c_str());
        return EXIT_SUCCESS;
    }
    every_triangle(device->gpu);
    batches(device->gpu);
    depth(device->gpu);
    return check.passed ? EXIT_SUCCESS : EXIT_FAILURE;
}
