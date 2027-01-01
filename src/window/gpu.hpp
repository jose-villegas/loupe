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

#include "draw/gpu_device.hpp"
#include "window/window_place.hpp"

struct ImTextureData;
struct SDL_Window;

namespace loupe::window {

// A picture of the window: RGBA rows top-down, width * CHANNELS bytes each.
struct Picture {
    static constexpr int CHANNELS = 4;
    int width = 0, height = 0;
    std::vector<uint8_t> rgba;
};

// Files and folders dropped on the window together, and where, in ImGui's coordinates.
struct Dropped {
    std::vector<std::filesystem::path> files;
    float x = 0.0F, y = 0.0F;
};

// A place in the window, in ImGui's coordinates.
struct Place {
    float x = 0.0F, y = 0.0F;
};

class Gpu {
  public:
    // A window titled `title`, its panels drawn at `content_scale`, or at the
    // display's when none; null with `why` set when SDL or Vulkan cannot open one.
    // A `hidden` window never shows on the desktop: a run a test drives.
    // It opens at `place` when that is on a screen, else where the system puts it.
    static std::unique_ptr<Gpu> open(const char* title, std::string* why,
                                     std::optional<float> content_scale = std::nullopt, bool hidden = false,
                                     const std::optional<WindowPlace>& place = std::nullopt);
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
    ImTextureData* app_icon() const;
    // Frees a texture add_texture() made, once ImGui's Vulkan backend has let it go.
    void drop_texture(ImTextureData& texture);
    // The device the window draws with, for what draws beside ImGui.
    const draw::GpuDevice& device() const;
    // Records `draw` into this tick's commands ahead of ImGui's pass, once; what it draws, ImGui can show.
    void before_panels(std::function<void(VkCommandBuffer)> draw);
    // What was dropped on the window since last asked: the last drop, given once.
    std::optional<Dropped> take_dropped();
    // Where files are held over the window, about to be dropped; none when none are.
    std::optional<Place> held_over() const;
    void set_title(const std::string& title);
    // Brings the window back from the taskbar, where begin_frame() waits.
    void restore();
    // Where it stood when the last frame began.
    const WindowPlace& place() const;
    SDL_Window* sdl_window() const;

  private:
    struct State;
    explicit Gpu(std::unique_ptr<State> state);
    std::unique_ptr<State> state_;
};

} // namespace loupe::window
