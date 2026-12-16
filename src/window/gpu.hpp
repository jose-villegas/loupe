// The window: an SDL3 window drawn through Vulkan, with Dear ImGui on it.
#pragma once

#include <volk.h>

#include <cstdint>
#include <filesystem>
#include <functional>
#include <memory>
#include <optional>
#include <string>
#include <vector>

struct ImTextureData;
struct SDL_Window;

namespace loupe::window {

// A picture of the window: RGBA rows top-down, width * CHANNELS bytes each.
struct Picture {
    static constexpr int CHANNELS = 4;
    int width = 0, height = 0;
    std::vector<uint8_t> rgba;
};

// The Vulkan device the window draws with, for what draws beside ImGui, and
// what it can do beyond Vulkan 1.1.
struct GpuDevice {
    VkPhysicalDevice physical = VK_NULL_HANDLE;
    VkDevice device = VK_NULL_HANDLE;
    VkQueue queue = VK_NULL_HANDLE;
    uint32_t queue_family = 0;
    bool triangle_ids = false;   // a fragment knows its triangle (geometryShader)
    bool block_textures = false; // samples DirectX's block formats
    bool anisotropy = false;
    bool ray_query = false; // traces rays from a shader, its extensions on
};

class Gpu {
  public:
    // A window titled `title`, its panels drawn at `content_scale`, or at the
    // display's when none; null with `why` set when SDL or Vulkan cannot open one.
    // A `hidden` window never shows on the desktop: a run a test drives.
    static std::unique_ptr<Gpu> open(const char* title, std::string* why,
                                     std::optional<float> content_scale = std::nullopt, bool hidden = false);
    ~Gpu();
    Gpu(const Gpu&) = delete;
    Gpu& operator=(const Gpu&) = delete;
    Gpu(Gpu&&) = delete;
    Gpu& operator=(Gpu&&) = delete;

    // Takes the window's events and starts an ImGui frame; false once the window is closed.
    bool begin_frame();
    // Draws the ImGui frame and presents it.
    void end_frame();
    // end_frame(), and the picture it presented; none, with `why` set, when the
    // frame was not drawn or the swapchain cannot be read.
    std::optional<Picture> end_frame_read_back(std::string* why);
    // A width x height RGBA texture ImGui can draw, uploaded by ImGui's Vulkan
    // backend and freed with the Gpu; ImTextureDataQueueUpload() sends changes.
    ImTextureData& add_texture(int width, int height);
    // Frees a texture add_texture() made, once ImGui's Vulkan backend has let it go.
    void drop_texture(ImTextureData& texture);
    const GpuDevice& device() const;
    // Records `draw` into this tick's commands ahead of ImGui's pass, once; what it draws, ImGui can show.
    void before_panels(std::function<void(VkCommandBuffer)> draw);
    // A file dropped on the window since last asked: the last of them, given once.
    std::optional<std::filesystem::path> take_dropped();
    void set_title(const std::string& title);
    SDL_Window* sdl_window() const;

  private:
    struct State;
    explicit Gpu(std::unique_ptr<State> state);
    std::unique_ptr<State> state_;
};

} // namespace loupe::window
