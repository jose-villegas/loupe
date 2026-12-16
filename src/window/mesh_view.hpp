// A source mesh drawn on the window's GPU and shown by ImGui: the reference
// beside what the board draws, never a stand-in for it. draw/mesh_drawing.hpp
// draws; here are its turn in the window's frame and its texture.
#pragma once

#include <memory>
#include <string>

#include "draw/mesh_drawing.hpp"
#include "imgui.h"
#include "window/gpu.hpp"

namespace loupe::window {

class MeshView {
  public:
    // Null, with `why` set, when the GPU cannot hold or draw it.
    static std::unique_ptr<MeshView> make(Gpu& gpu, const draw::SourcePicture& source, std::string* why);
    ~MeshView();
    MeshView(const MeshView&) = delete;
    MeshView& operator=(const MeshView&) = delete;
    MeshView(MeshView&&) = delete;
    MeshView& operator=(MeshView&&) = delete;

    // What it draws: where it stands, its colours, the object marked.
    draw::MeshDrawing& drawing() const;
    // Draws through `camera`, at its size, with the window's next frame.
    void draw(const ViewCamera& camera);
    // Whether the last draw() is still to be drawn: a frame the window drops, as when it is resized, drops it too.
    bool waiting() const;
    // The last picture drawn, for ImGui::Image.
    ImTextureRef picture() const;

  private:
    MeshView(Gpu& gpu, std::unique_ptr<draw::MeshDrawing> drawing);
    void drop_texture();

    Gpu& gpu_;
    std::unique_ptr<draw::MeshDrawing> drawing_;
    VkDescriptorSet shown_ = VK_NULL_HANDLE; // the drawing's picture, as ImGui draws it
    int width_ = 0, height_ = 0;             // its size
    bool waiting_ = false;
};

} // namespace loupe::window
