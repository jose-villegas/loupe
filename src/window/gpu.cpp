// After imgui's examples/example_sdl3_vulkan: one instance, device and queue,
// the swapchain kept by imgui's ImGui_ImplVulkanH_* helpers.
#include "window/gpu.hpp"

#include <SDL3/SDL.h>
#include <SDL3/SDL_vulkan.h>
#include <volk.h>

#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <format>
#include <optional>
#include <string>
#include <string_view>
#include <utility>
#include <vector>

#include "draw/gpu_memory.hpp"
#include "imgui.h"
#include "imgui_impl_sdl3.h"
#include "imgui_impl_vulkan.h"
#include "imgui_internal.h"
#include "implot.h"
#include "log/log.hpp"
#include "paths.hpp"
#include "ui/fonts.hpp"
#include "ui/theme.hpp"

namespace loupe::window {

namespace {

using draw::GpuBuffer;
using draw::GpuDevice;
using draw::image_barrier;

// Keep the Vulkan 1.1 raster path on older devices. Software Vulkan is useful
// for validating the shaders but should not replace native CPU tracing by default.
struct RayFeatures {
    VkPhysicalDeviceVulkan12Features core{};
    VkPhysicalDeviceAccelerationStructureFeaturesKHR structures{};
    VkPhysicalDeviceRayQueryFeaturesKHR queries{};

    bool enable(VkPhysicalDevice physical, uint32_t family, std::vector<const char*>& extensions);
};

bool
RayFeatures::enable(VkPhysicalDevice physical, uint32_t family, std::vector<const char*>& extensions) {
    VkPhysicalDeviceProperties properties{};
    vkGetPhysicalDeviceProperties(physical, &properties);
    const char* override_mode = SDL_getenv("LOUPE_RAY_QUERY");
    const bool requested =
        override_mode ? std::string_view(override_mode) == "1" : properties.deviceType != VK_PHYSICAL_DEVICE_TYPE_CPU;
    if (!requested || properties.apiVersion < VK_API_VERSION_1_2 || volkGetInstanceVersion() < VK_API_VERSION_1_2) {
        return false;
    }
    uint32_t count = 0;
    vkGetPhysicalDeviceQueueFamilyProperties(physical, &count, nullptr);
    std::vector<VkQueueFamilyProperties> families(count);
    vkGetPhysicalDeviceQueueFamilyProperties(physical, &count, families.data());
    if ((families.at(family).queueFlags & VK_QUEUE_COMPUTE_BIT) == 0) {
        return false;
    }
    constexpr std::array required{VK_KHR_DEFERRED_HOST_OPERATIONS_EXTENSION_NAME,
                                  VK_KHR_ACCELERATION_STRUCTURE_EXTENSION_NAME, VK_KHR_RAY_QUERY_EXTENSION_NAME};
    vkEnumerateDeviceExtensionProperties(physical, nullptr, &count, nullptr);
    std::vector<VkExtensionProperties> available(count);
    vkEnumerateDeviceExtensionProperties(physical, nullptr, &count, available.data());
    for (const std::string_view name : required) {
        if (std::ranges::none_of(available, [name](const auto& entry) { return entry.extensionName == name; })) {
            return false;
        }
    }
    core.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_2_FEATURES;
    core.pNext = &structures;
    structures.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_ACCELERATION_STRUCTURE_FEATURES_KHR;
    structures.pNext = &queries;
    queries.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_RAY_QUERY_FEATURES_KHR;
    VkPhysicalDeviceFeatures2 features{};
    features.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_FEATURES_2;
    features.pNext = &core;
    vkGetPhysicalDeviceFeatures2(physical, &features);
    if (!queries.rayQuery || !structures.accelerationStructure || !core.bufferDeviceAddress
        || !core.runtimeDescriptorArray || !core.shaderSampledImageArrayNonUniformIndexing) {
        return false;
    }
    core = {};
    core.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_2_FEATURES;
    core.pNext = &structures;
    core.runtimeDescriptorArray = core.shaderSampledImageArrayNonUniformIndexing = core.bufferDeviceAddress = VK_TRUE;
    structures = {};
    structures.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_ACCELERATION_STRUCTURE_FEATURES_KHR;
    structures.pNext = &queries;
    structures.accelerationStructure = VK_TRUE;
    extensions.insert(extensions.end(), required.begin(), required.end());
    return true;
}

constexpr int WINDOW_WIDTH = 1280;
constexpr int WINDOW_HEIGHT = 800;
// Double-buffered: FIFO presents at the display's refresh.
constexpr uint32_t MIN_IMAGE_COUNT = 2;
// Sampled images: ImGui's atlas, the engine's frame and the app logo.
constexpr uint32_t DESCRIPTOR_POOL_SIZE = IMGUI_IMPL_VULKAN_MINIMUM_SAMPLED_IMAGE_POOL_SIZE + 2;
// How long a minimized window sleeps between looks at its events.
constexpr int MINIMIZED_WAIT_MS = 10;
// The app logo, assets/loupe.png, as CMake built it in.
constexpr unsigned char ICON_PNG[] = {
#include "window/icon_png.inc"
};

// Every screen's area, without the taskbar.
std::vector<Area>
screens() {
    std::vector<Area> found;
    int count = 0;
    SDL_DisplayID* displays = SDL_GetDisplays(&count);
    for (int i = 0; i < count; i++) {
        SDL_Rect usable = {};
        if (SDL_GetDisplayUsableBounds(displays[i], &usable)) {
            found.push_back({.x = usable.x, .y = usable.y, .width = usable.w, .height = usable.h});
        }
    }
    SDL_free(displays);
    return found;
}

// What the window is made with: at `place` when that is on a screen. The caller destroys them.
SDL_PropertiesID
window_properties(const char* title, bool hidden, const std::optional<WindowPlace>& place) {
    const SDL_PropertiesID props = SDL_CreateProperties();
    SDL_SetStringProperty(props, SDL_PROP_WINDOW_CREATE_TITLE_STRING, title);
    SDL_SetNumberProperty(props, SDL_PROP_WINDOW_CREATE_WIDTH_NUMBER, WINDOW_WIDTH);
    SDL_SetNumberProperty(props, SDL_PROP_WINDOW_CREATE_HEIGHT_NUMBER, WINDOW_HEIGHT);
    SDL_SetBooleanProperty(props, SDL_PROP_WINDOW_CREATE_VULKAN_BOOLEAN, true);
    SDL_SetBooleanProperty(props, SDL_PROP_WINDOW_CREATE_RESIZABLE_BOOLEAN, true);
    SDL_SetBooleanProperty(props, SDL_PROP_WINDOW_CREATE_HIGH_PIXEL_DENSITY_BOOLEAN, true);
    SDL_SetBooleanProperty(props, SDL_PROP_WINDOW_CREATE_HIDDEN_BOOLEAN, hidden);
    if (place && on_screen(place->area, screens())) {
        SDL_SetNumberProperty(props, SDL_PROP_WINDOW_CREATE_X_NUMBER, place->area.x);
        SDL_SetNumberProperty(props, SDL_PROP_WINDOW_CREATE_Y_NUMBER, place->area.y);
        SDL_SetNumberProperty(props, SDL_PROP_WINDOW_CREATE_WIDTH_NUMBER, place->area.width);
        SDL_SetNumberProperty(props, SDL_PROP_WINDOW_CREATE_HEIGHT_NUMBER, place->area.height);
        SDL_SetBooleanProperty(props, SDL_PROP_WINDOW_CREATE_MAXIMIZED_BOOLEAN, place->maximised);
    }
    return props;
}

// Past setup, a Vulkan error leaves no window to go on with.
void
check(VkResult result) {
    if (result < 0) {
        log::error(std::format("Vulkan error {}", static_cast<int>(result)));
        std::abort();
    }
}

} // namespace

struct Gpu::State {
    SDL_Window* window = nullptr;
    WindowPlace place;
    VkInstance instance = VK_NULL_HANDLE;
    GpuDevice gpu;
    VkSurfaceKHR surface = VK_NULL_HANDLE;
    ImGui_ImplVulkanH_Window swapchain;
    // TRANSFER_SRC where the surface allows it, so a presented picture can be read back.
    VkImageUsageFlags image_usage = 0;
    bool rebuild = false;
    // The drop under way: its files so far, and where it is held; then the last one done.
    std::vector<std::filesystem::path> dropping;
    std::optional<Place> held_over;
    std::optional<Dropped> dropped;

    void take_drop(const SDL_Event& event);
    // Notes where the window stands; maximised, it keeps the area it goes back to.
    void take_place();
    // What before_panels() was given this tick.
    std::vector<std::function<void(VkCommandBuffer)>> ahead;
    // The read-back: asked of the frame being drawn, recorded into its
    // commands, and the host-visible buffer the swapchain image is copied into.
    bool read_asked = false;
    bool read_recorded = false;
    GpuBuffer read;
    // What of ImGui is up, for ~Gpu to take down.
    bool imgui_context = false;
    bool imgui_sdl = false;
    bool imgui_vulkan = false;
    // Freed after ImGui's Vulkan backend has freed their images.
    std::vector<std::unique_ptr<ImTextureData>> textures;
    ImTextureData* app_icon = nullptr;

    bool open_instance(std::string* why);
    bool open_device(std::string* why);
    bool open_swapchain(std::string* why);
    bool open_imgui(std::optional<float> content_scale, std::string* why);
    // A read buffer of `size` bytes; false when none can be made.
    bool keep_read_buffer(VkDeviceSize size);
    // Copies `image`, about to be presented, into the read buffer after the frame's drawing.
    void record_read_back(VkCommandBuffer commands, VkImage image);

    // The semaphores of the frame being drawn.
    const ImGui_ImplVulkanH_FrameSemaphores&
    semaphores() const {
        return swapchain.FrameSemaphores[static_cast<int>(swapchain.SemaphoreIndex)];
    }

    void render(ImDrawData* draw_data);
    void present();
};

bool
Gpu::State::open_instance(std::string* why) {
    const SDL_FunctionPointer loader = SDL_Vulkan_GetVkGetInstanceProcAddr();
    uint32_t count = 0;
    const char* const* extensions = SDL_Vulkan_GetInstanceExtensions(&count);
    if (loader == nullptr || extensions == nullptr) {
        *why = std::format("no Vulkan loader: {}", SDL_GetError());
        return false;
    }
    volkInitializeCustom(reinterpret_cast<PFN_vkGetInstanceProcAddr>(loader));
    VkApplicationInfo app = {};
    app.sType = VK_STRUCTURE_TYPE_APPLICATION_INFO;
    app.pApplicationName = "loupe";
    app.apiVersion = volkGetInstanceVersion() >= VK_API_VERSION_1_2 ? VK_API_VERSION_1_2 : VK_API_VERSION_1_1;
    VkInstanceCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_INSTANCE_CREATE_INFO;
    info.pApplicationInfo = &app;
    info.enabledExtensionCount = count;
    info.ppEnabledExtensionNames = extensions;
    const VkResult result = vkCreateInstance(&info, nullptr, &instance);
    if (result != VK_SUCCESS) {
        *why = std::format("no Vulkan instance (VkResult {})", static_cast<int>(result));
        return false;
    }
    volkLoadInstance(instance);
    return true;
}

bool
Gpu::State::open_device(std::string* why) {
    const VkPhysicalDevice physical = ImGui_ImplVulkanH_SelectPhysicalDevice(instance);
    if (physical == VK_NULL_HANDLE) {
        *why = "no Vulkan device";
        return false;
    }
    const uint32_t family = ImGui_ImplVulkanH_SelectQueueFamilyIndex(physical);
    const float priority = 1.0F;
    VkDeviceQueueCreateInfo queue_info = {};
    queue_info.sType = VK_STRUCTURE_TYPE_DEVICE_QUEUE_CREATE_INFO;
    queue_info.queueFamilyIndex = family;
    queue_info.queueCount = 1;
    queue_info.pQueuePriorities = &priority;
    std::vector<const char*> extensions = {VK_KHR_SWAPCHAIN_EXTENSION_NAME};
    RayFeatures rays;
    bool enabled = rays.enable(physical, family, extensions);
    VkPhysicalDeviceFeatures has = {};
    vkGetPhysicalDeviceFeatures(physical, &has);
    VkPhysicalDeviceFeatures wanted = {};
    wanted.geometryShader = has.geometryShader;
    wanted.textureCompressionBC = has.textureCompressionBC;
    wanted.samplerAnisotropy = has.samplerAnisotropy;
    VkDeviceCreateInfo info = {};
    info.sType = VK_STRUCTURE_TYPE_DEVICE_CREATE_INFO;
    info.queueCreateInfoCount = 1;
    info.pQueueCreateInfos = &queue_info;
    info.enabledExtensionCount = static_cast<uint32_t>(extensions.size());
    info.ppEnabledExtensionNames = extensions.data();
    info.pEnabledFeatures = &wanted;
    VkDevice device = VK_NULL_HANDLE;
    info.pNext = enabled ? &rays.core : nullptr;
    VkResult result = vkCreateDevice(physical, &info, nullptr, &device);
    if (enabled && result != VK_SUCCESS) {
        info.pNext = nullptr;
        info.enabledExtensionCount = 1;
        enabled = false;
        result = vkCreateDevice(physical, &info, nullptr, &device);
    }
    if (result != VK_SUCCESS) {
        *why = std::format("no Vulkan device with a swapchain (VkResult {})", static_cast<int>(result));
        return false;
    }
    volkLoadDevice(device);
    VkQueue queue = VK_NULL_HANDLE;
    vkGetDeviceQueue(device, family, 0, &queue);
    gpu = draw::describe(physical, device, queue, family, wanted);
    gpu.ray_query = enabled;
    return true;
}

bool
Gpu::State::open_swapchain(std::string* why) {
    if (!SDL_Vulkan_CreateSurface(window, instance, nullptr, &surface)) {
        *why = std::format("no Vulkan surface: {}", SDL_GetError());
        return false;
    }
    VkBool32 presents = VK_FALSE;
    vkGetPhysicalDeviceSurfaceSupportKHR(gpu.physical, gpu.queue_family, surface, &presents);
    if (presents != VK_TRUE) {
        *why = "the Vulkan device cannot present to the window";
        return false;
    }
    const std::array<VkFormat, 2> formats = {VK_FORMAT_B8G8R8A8_UNORM, VK_FORMAT_R8G8B8A8_UNORM};
    const VkPresentModeKHR fifo = VK_PRESENT_MODE_FIFO_KHR;
    swapchain.Surface = surface;
    swapchain.SurfaceFormat = ImGui_ImplVulkanH_SelectSurfaceFormat(
        gpu.physical, surface, formats.data(), static_cast<int>(formats.size()), VK_COLORSPACE_SRGB_NONLINEAR_KHR);
    swapchain.PresentMode = ImGui_ImplVulkanH_SelectPresentMode(gpu.physical, surface, &fifo, 1);
    VkSurfaceCapabilitiesKHR capabilities = {};
    vkGetPhysicalDeviceSurfaceCapabilitiesKHR(gpu.physical, surface, &capabilities);
    image_usage = capabilities.supportedUsageFlags & VK_IMAGE_USAGE_TRANSFER_SRC_BIT;
    int width = 0;
    int height = 0;
    SDL_GetWindowSizeInPixels(window, &width, &height);
    ImGui_ImplVulkanH_CreateOrResizeWindow(instance, gpu.physical, gpu.device, &swapchain, gpu.queue_family, nullptr,
                                           width, height, MIN_IMAGE_COUNT, image_usage);
    // Before ImGui's Vulkan backend is up, its helpers say nothing of a failure.
    if (swapchain.Swapchain == VK_NULL_HANDLE || swapchain.RenderPass == VK_NULL_HANDLE) {
        *why = "no Vulkan swapchain for the window";
        return false;
    }
    return true;
}

bool
Gpu::State::open_imgui(std::optional<float> content_scale, std::string* why) {
    IMGUI_CHECKVERSION();
    ImGui::CreateContext();
    ImPlot::CreateContext(); // the Timeline's speed match
    imgui_context = true;
    // No imgui.ini beside wherever Loupe was started.
    ImGui::GetIO().IniFilename = nullptr;
    // The scene's panels dock into one window (run_window.cpp lays them out).
    ImGui::GetIO().ConfigFlags |= ImGuiConfigFlags_DockingEnable;
    ui::load_fonts();
    const float scale = content_scale.value_or(SDL_GetDisplayContentScale(SDL_GetPrimaryDisplay()));
    ui::apply_theme(scale);
    imgui_sdl = ImGui_ImplSDL3_InitForVulkan(window);
    if (!imgui_sdl) {
        *why = "ImGui's SDL3 backend did not start";
        return false;
    }
    ImGui_ImplVulkan_InitInfo info = {};
    info.ApiVersion = VK_API_VERSION_1_1;
    info.Instance = instance;
    info.PhysicalDevice = gpu.physical;
    info.Device = gpu.device;
    info.QueueFamily = gpu.queue_family;
    info.Queue = gpu.queue;
    info.DescriptorPoolSize = DESCRIPTOR_POOL_SIZE;
    info.MinImageCount = MIN_IMAGE_COUNT;
    info.ImageCount = swapchain.ImageCount;
    info.PipelineInfoMain.RenderPass = swapchain.RenderPass;
    info.PipelineInfoMain.MSAASamples = VK_SAMPLE_COUNT_1_BIT;
    info.CheckVkResultFn = check;
    imgui_vulkan = ImGui_ImplVulkan_Init(&info);
    if (!imgui_vulkan) {
        *why = "ImGui's Vulkan backend did not start";
    }
    return imgui_vulkan;
}

void
Gpu::State::render(ImDrawData* draw_data) {
    const VkSemaphore acquired = semaphores().ImageAcquiredSemaphore;
    const VkSemaphore rendered = semaphores().RenderCompleteSemaphore;
    const VkResult result = vkAcquireNextImageKHR(gpu.device, swapchain.Swapchain, UINT64_MAX, acquired, VK_NULL_HANDLE,
                                                  &swapchain.FrameIndex);
    rebuild |= result == VK_ERROR_OUT_OF_DATE_KHR || result == VK_SUBOPTIMAL_KHR;
    if (result == VK_ERROR_OUT_OF_DATE_KHR) {
        return;
    }
    check(result);
    const ImGui_ImplVulkanH_Frame& frame = swapchain.Frames[static_cast<int>(swapchain.FrameIndex)];
    check(vkWaitForFences(gpu.device, 1, &frame.Fence, VK_TRUE, UINT64_MAX));
    check(vkResetFences(gpu.device, 1, &frame.Fence));
    check(vkResetCommandPool(gpu.device, frame.CommandPool, 0));
    VkCommandBufferBeginInfo begin = {};
    begin.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_BEGIN_INFO;
    begin.flags = VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT;
    check(vkBeginCommandBuffer(frame.CommandBuffer, &begin));
    VkRenderPassBeginInfo pass = {};
    pass.sType = VK_STRUCTURE_TYPE_RENDER_PASS_BEGIN_INFO;
    pass.renderPass = swapchain.RenderPass;
    pass.framebuffer = frame.Framebuffer;
    pass.renderArea.extent.width = static_cast<uint32_t>(swapchain.Width);
    pass.renderArea.extent.height = static_cast<uint32_t>(swapchain.Height);
    pass.clearValueCount = 1;
    pass.pClearValues = &swapchain.ClearValue;
    for (const std::function<void(VkCommandBuffer)>& draw : ahead) {
        draw(frame.CommandBuffer);
    }
    vkCmdBeginRenderPass(frame.CommandBuffer, &pass, VK_SUBPASS_CONTENTS_INLINE);
    ImGui_ImplVulkan_RenderDrawData(draw_data, frame.CommandBuffer);
    vkCmdEndRenderPass(frame.CommandBuffer);
    if (read_asked) {
        record_read_back(frame.CommandBuffer, frame.Backbuffer);
    }
    check(vkEndCommandBuffer(frame.CommandBuffer));
    const VkPipelineStageFlags stage = VK_PIPELINE_STAGE_COLOR_ATTACHMENT_OUTPUT_BIT;
    VkSubmitInfo submit = {};
    submit.sType = VK_STRUCTURE_TYPE_SUBMIT_INFO;
    submit.waitSemaphoreCount = 1;
    submit.pWaitSemaphores = &acquired;
    submit.pWaitDstStageMask = &stage;
    submit.commandBufferCount = 1;
    submit.pCommandBuffers = &frame.CommandBuffer;
    submit.signalSemaphoreCount = 1;
    submit.pSignalSemaphores = &rendered;
    check(vkQueueSubmit(gpu.queue, 1, &submit, frame.Fence));
}

bool
Gpu::State::keep_read_buffer(VkDeviceSize size) {
    if (read.handle == VK_NULL_HANDLE || read.bytes != size) {
        read = GpuBuffer(gpu, size, VK_BUFFER_USAGE_TRANSFER_DST_BIT,
                         VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    }
    return read.handle != VK_NULL_HANDLE;
}

void
Gpu::State::record_read_back(VkCommandBuffer commands, VkImage image) {
    const auto width = static_cast<uint32_t>(swapchain.Width);
    const auto height = static_cast<uint32_t>(swapchain.Height);
    if ((image_usage & VK_IMAGE_USAGE_TRANSFER_SRC_BIT) == 0
        || !keep_read_buffer(VkDeviceSize{width} * height * Picture::CHANNELS)) {
        return;
    }
    // The render pass leaves the image ready to present; the copy reads it, then hands it back.
    image_barrier(commands, image,
                  {.layout = {VK_IMAGE_LAYOUT_PRESENT_SRC_KHR, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL},
                   .access = {VK_ACCESS_COLOR_ATTACHMENT_WRITE_BIT, VK_ACCESS_TRANSFER_READ_BIT},
                   // All commands: the render pass's own move to PRESENT_SRC is ordered only by its
                   // implicit dependency to BOTTOM_OF_PIPE, which COLOR_ATTACHMENT_OUTPUT alone misses.
                   .stage = {VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_TRANSFER_BIT}});
    VkBufferImageCopy copy = {};
    copy.imageSubresource = {
        .aspectMask = VK_IMAGE_ASPECT_COLOR_BIT, .mipLevel = 0, .baseArrayLayer = 0, .layerCount = 1};
    copy.imageExtent = {.width = width, .height = height, .depth = 1};
    vkCmdCopyImageToBuffer(commands, image, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, read.handle, 1, &copy);
    image_barrier(commands, image,
                  {.layout = {VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, VK_IMAGE_LAYOUT_PRESENT_SRC_KHR},
                   .access = {VK_ACCESS_TRANSFER_READ_BIT, 0},
                   .stage = {VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_BOTTOM_OF_PIPE_BIT}});
    VkBufferMemoryBarrier to_host = {};
    to_host.sType = VK_STRUCTURE_TYPE_BUFFER_MEMORY_BARRIER;
    to_host.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    to_host.dstAccessMask = VK_ACCESS_HOST_READ_BIT;
    to_host.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    to_host.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    to_host.buffer = read.handle;
    to_host.size = VK_WHOLE_SIZE;
    vkCmdPipelineBarrier(commands, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_HOST_BIT, 0, 0, nullptr, 1,
                         &to_host, 0, nullptr);
    read_recorded = true;
}

void
Gpu::State::present() {
    if (rebuild) {
        return;
    }
    const VkSemaphore rendered = semaphores().RenderCompleteSemaphore;
    VkPresentInfoKHR info = {};
    info.sType = VK_STRUCTURE_TYPE_PRESENT_INFO_KHR;
    info.waitSemaphoreCount = 1;
    info.pWaitSemaphores = &rendered;
    info.swapchainCount = 1;
    info.pSwapchains = &swapchain.Swapchain;
    info.pImageIndices = &swapchain.FrameIndex;
    const VkResult result = vkQueuePresentKHR(gpu.queue, &info);
    rebuild |= result == VK_ERROR_OUT_OF_DATE_KHR || result == VK_SUBOPTIMAL_KHR;
    if (result == VK_ERROR_OUT_OF_DATE_KHR) {
        return;
    }
    check(result);
    swapchain.SemaphoreIndex = (swapchain.SemaphoreIndex + 1) % swapchain.SemaphoreCount;
}

std::unique_ptr<Gpu>
Gpu::open(const char* title, std::string* why, std::optional<float> content_scale, bool hidden,
          const std::optional<WindowPlace>& place) {
    if (!SDL_Init(SDL_INIT_VIDEO)) {
        *why = std::format("no video: {}", SDL_GetError());
        return nullptr;
    }
    auto state = std::make_unique<State>();
    std::unique_ptr<Gpu> gpu(new Gpu(std::move(state)));
    State& s = *gpu->state_;
    const SDL_PropertiesID props = window_properties(title, hidden, place);
    s.window = SDL_CreateWindowWithProperties(props);
    SDL_DestroyProperties(props);
    if (s.window == nullptr) {
        *why = std::format("no window: {}", SDL_GetError());
        return nullptr;
    }
    s.place = place.value_or(WindowPlace{});
    s.take_place();
    if (!s.open_instance(why) || !s.open_device(why) || !s.open_swapchain(why) || !s.open_imgui(content_scale, why)) {
        return nullptr;
    }
    const std::unique_ptr<SDL_Surface, decltype(&SDL_DestroySurface)> icon(
        SDL_LoadPNG_IO(SDL_IOFromConstMem(ICON_PNG, sizeof ICON_PNG), true), SDL_DestroySurface);
    if (!icon || !SDL_SetWindowIcon(s.window, icon.get())) {
        log::warn(std::format("no window icon: {}", SDL_GetError()));
    }
    if (icon) {
        const std::unique_ptr<SDL_Surface, decltype(&SDL_DestroySurface)> rgba(
            SDL_ConvertSurface(icon.get(), SDL_PIXELFORMAT_RGBA32), SDL_DestroySurface);
        if (rgba) {
            ImTextureData& texture = gpu->add_texture(rgba->w, rgba->h);
            const auto* pixels = static_cast<const uint8_t*>(rgba->pixels);
            for (int y = 0; y < rgba->h; ++y, pixels += rgba->pitch) {
                std::memcpy(texture.GetPixelsAt(0, y), pixels, texture.GetPitch());
            }
            s.app_icon = &texture;
        }
    }
    return gpu;
}

Gpu::Gpu(std::unique_ptr<State> state) : state_(std::move(state)) {}

Gpu::~Gpu() {
    State& s = *state_;
    if (s.gpu.device != VK_NULL_HANDLE) {
        check(vkDeviceWaitIdle(s.gpu.device));
    }
    if (s.imgui_vulkan) {
        ImGui_ImplVulkan_Shutdown();
    }
    if (s.imgui_sdl) {
        ImGui_ImplSDL3_Shutdown();
    }
    if (s.imgui_context) {
        ImPlot::DestroyContext();
        ImGui::DestroyContext();
    }
    s.read = {};
    s.textures.clear();
    if (s.swapchain.Swapchain != VK_NULL_HANDLE) {
        ImGui_ImplVulkanH_DestroyWindow(s.instance, s.gpu.device, &s.swapchain, nullptr);
    }
    if (s.surface != VK_NULL_HANDLE) {
        vkDestroySurfaceKHR(s.instance, s.surface, nullptr);
    }
    if (s.gpu.device != VK_NULL_HANDLE) {
        vkDestroyDevice(s.gpu.device, nullptr);
    }
    if (s.instance != VK_NULL_HANDLE) {
        vkDestroyInstance(s.instance, nullptr);
    }
    if (s.window != nullptr) {
        SDL_DestroyWindow(s.window);
    }
    SDL_Quit();
}

bool
Gpu::begin_frame() {
    State& s = *state_;
    for (;;) {
        SDL_Event event;
        while (SDL_PollEvent(&event)) {
            ImGui_ImplSDL3_ProcessEvent(&event);
            s.take_drop(event);
            if (event.type == SDL_EVENT_QUIT || event.type == SDL_EVENT_WINDOW_CLOSE_REQUESTED) {
                return false;
            }
        }
        if ((SDL_GetWindowFlags(s.window) & SDL_WINDOW_MINIMIZED) == 0) {
            break;
        }
        SDL_WaitEventTimeout(nullptr, MINIMIZED_WAIT_MS);
    }
    s.take_place();
    int width = 0;
    int height = 0;
    SDL_GetWindowSizeInPixels(s.window, &width, &height);
    if (width > 0 && height > 0 && (s.rebuild || s.swapchain.Width != width || s.swapchain.Height != height)) {
        ImGui_ImplVulkan_SetMinImageCount(MIN_IMAGE_COUNT);
        ImGui_ImplVulkanH_CreateOrResizeWindow(s.instance, s.gpu.physical, s.gpu.device, &s.swapchain,
                                               s.gpu.queue_family, nullptr, width, height, MIN_IMAGE_COUNT,
                                               s.image_usage);
        s.swapchain.FrameIndex = 0;
        s.rebuild = false;
    }
    ImGui_ImplVulkan_NewFrame();
    ImGui_ImplSDL3_NewFrame();
    ImGui::NewFrame();
    return true;
}

void
Gpu::end_frame() {
    ui::panel_frames();
    ImGui::Render();
    ImDrawData* draw_data = ImGui::GetDrawData();
    if (draw_data->DisplaySize.x > 0 && draw_data->DisplaySize.y > 0) {
        state_->render(draw_data);
        state_->present();
    }
    state_->ahead.clear();
    // A dropped texture the backend has destroyed leaves ImGui, both its user
    // list and the backend's, before the Gpu frees it.
    std::erase_if(state_->textures, [](const std::unique_ptr<ImTextureData>& texture) {
        const bool gone = texture->Status == ImTextureStatus_Destroyed && texture->WantDestroyNextFrame;
        if (gone) {
            ImGui::UnregisterUserTexture(texture.get());
            ImGui::GetPlatformIO().Textures.find_erase(texture.get());
        }
        return gone;
    });
}

std::optional<Picture>
Gpu::end_frame_read_back(std::string* why) {
    State& s = *state_;
    // Four 8-bit channels in one of the two orders open_swapchain asks for; a
    // surface that offered neither gave another format, read as nothing.
    const VkFormat format = s.swapchain.SurfaceFormat.format;
    const bool readable = (s.image_usage & VK_IMAGE_USAGE_TRANSFER_SRC_BIT) != 0
                          && (format == VK_FORMAT_B8G8R8A8_UNORM || format == VK_FORMAT_R8G8B8A8_UNORM);
    s.read_asked = readable;
    s.read_recorded = false;
    end_frame();
    s.read_asked = false;
    if (!readable) {
        *why = std::format("the window's swapchain (format {}) cannot be read back", static_cast<int>(format));
        return std::nullopt;
    }
    if (!s.read_recorded) {
        *why = "the frame was not drawn, or no buffer could hold it";
        return std::nullopt;
    }
    check(vkDeviceWaitIdle(s.gpu.device));
    void* mapped = nullptr; // NOLINT(misc-const-correctness): vkMapMemory writes through a void**
    check(vkMapMemory(s.gpu.device, s.read.memory, 0, s.read.bytes, 0, &mapped));
    Picture picture{.width = s.swapchain.Width, .height = s.swapchain.Height, .rgba = {}};
    const auto* bytes = static_cast<const uint8_t*>(mapped);
    picture.rgba.assign(bytes, bytes + s.read.bytes);
    vkUnmapMemory(s.gpu.device, s.read.memory);
    // The swapchain is BGRA or RGBA (open_swapchain); the window has no alpha to keep.
    const bool bgra = format == VK_FORMAT_B8G8R8A8_UNORM;
    for (size_t at = 0; at < picture.rgba.size(); at += Picture::CHANNELS) {
        if (bgra) {
            std::swap(picture.rgba[at], picture.rgba[at + 2]);
        }
        picture.rgba[at + 3] = UINT8_MAX;
    }
    return picture;
}

ImTextureData&
Gpu::add_texture(int width, int height) {
    auto& texture = state_->textures.emplace_back(std::make_unique<ImTextureData>());
    texture->Create(ImTextureFormat_RGBA32, width, height);
    // The backend creates it at the next frame's end and frees it at shutdown.
    ImGui::RegisterUserTexture(texture.get());
    return *texture;
}

ImTextureData*
Gpu::app_icon() const {
    return state_->app_icon;
}

void
Gpu::drop_texture(ImTextureData& texture) {
    // ImGui asks the backend to destroy it next frame, once no frame in flight draws it.
    texture.WantDestroyNextFrame = true;
}

const GpuDevice&
Gpu::device() const {
    return state_->gpu;
}

void
Gpu::before_panels(std::function<void(VkCommandBuffer)> draw) {
    state_->ahead.push_back(std::move(draw));
}

void
Gpu::State::take_place() {
    place.maximised = (SDL_GetWindowFlags(window) & SDL_WINDOW_MAXIMIZED) != 0;
    if (!place.maximised) {
        SDL_GetWindowPosition(window, &place.area.x, &place.area.y);
        SDL_GetWindowSize(window, &place.area.width, &place.area.height);
    }
}

// SDL says where it is held, then each file, then that it is done; a drag that leaves is done with no file.
void
Gpu::State::take_drop(const SDL_Event& event) {
    const SDL_DropEvent& drop = event.drop; // read only for an event of a drop
    switch (event.type) {
        case SDL_EVENT_DROP_BEGIN: dropping.clear(); break;
        case SDL_EVENT_DROP_POSITION: held_over = Place{.x = drop.x, .y = drop.y}; break;
        case SDL_EVENT_DROP_FILE: dropping.push_back(from_utf8(drop.data)); break;
        case SDL_EVENT_DROP_COMPLETE:
            held_over.reset();
            if (!dropping.empty()) {
                dropped = Dropped{.files = std::exchange(dropping, {}), .x = drop.x, .y = drop.y};
            }
            break;
        default: break;
    }
}

std::optional<Dropped>
Gpu::take_dropped() {
    return std::exchange(state_->dropped, std::nullopt);
}

std::optional<Place>
Gpu::held_over() const {
    return state_->held_over;
}

void
Gpu::set_title(const std::string& title) {
    SDL_SetWindowTitle(state_->window, title.c_str());
}

void
Gpu::restore() {
    if ((SDL_GetWindowFlags(state_->window) & SDL_WINDOW_MINIMIZED) != 0) { // it would make a maximized one smaller
        SDL_RestoreWindow(state_->window);
    }
}

const WindowPlace&
Gpu::place() const {
    return state_->place;
}

SDL_Window*
Gpu::sdl_window() const {
    return state_->window;
}

} // namespace loupe::window
