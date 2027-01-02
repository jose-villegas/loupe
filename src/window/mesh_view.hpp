// A source mesh drawn on the window's GPU and shown by ImGui: the reference
// beside what the board draws, never a stand-in for it. draw/mesh_drawing.hpp
// draws; here are its turn in the window's frame and its texture.
#pragma once

#include <memory>
#include <optional>
#include <string>

#include "draw/mesh_drawing.hpp"
#include "imgui.h"
#include "window/gpu.hpp"

namespace loupe::window {

// A source picture as its job read it, or why it did not.
struct SourceRead {
    std::optional<draw::SourcePicture> picture;
    std::string why;
};

class MeshView {
  public:
    // Take a completed read, reporting either the read error or the GPU error.
    static std::unique_ptr<MeshView> from_read(Gpu& gpu, SourceRead&& read, std::string* why);
    // Null, with `why` set, when the GPU cannot hold or draw it.
    static std::unique_ptr<MeshView> make(Gpu& gpu, draw::SourcePicture source, std::string* why);
    ~MeshView();
    MeshView(const MeshView&) = delete;
    MeshView& operator=(const MeshView&) = delete;
    MeshView(MeshView&&) = delete;
    MeshView& operator=(MeshView&&) = delete;

    // What it draws: where it stands and its colours.
    draw::MeshDrawing& drawing() const;
    // Draws through `camera`, at its size, with the window's next frame.
    void draw(const ViewCamera& camera);
    // Whether the last draw() is still to be drawn: a frame the window drops, as when it is resized, drops it too.
    bool waiting() const;
    // Has the last picture's depth copied with the window's next frame, for drawing().depth(): ask every frame.
    void copy_depth();

    struct Selection {
        uint32_t instance = 0;
        std::optional<size_t> source_object = {};
        bool operator==(const Selection&) const = default;
    };

    // Draws over the displayed picture, leaving its texture and trace samples alone.
    void outline(ImVec2 min, ImVec2 max, Selection selection, bool animate);
    // The last picture drawn, for ImGui::Image.
    ImTextureRef picture() const;
    // A refinement replaces only the colour picture. Picking keeps its raster IDs.
    void refine(const std::vector<uint8_t>& rgba, int samples);
    void clear_refinement();
    int samples() const;
    std::vector<uint8_t> read_picture() const;
    const ViewCamera& camera() const;
    uint64_t revision() const;
    bool supports_rays() const;
    bool trace(const project::Lighting& rig, bool moving);
    bool tracing() const;
    void stop_tracing();

  private:
    MeshView(Gpu& gpu, std::unique_ptr<draw::MeshDrawing> drawing);
    void drop_texture();

    Gpu& gpu_;
    std::unique_ptr<draw::MeshDrawing> drawing_;
    VkDescriptorSet shown_ = VK_NULL_HANDLE; // the drawing's picture, as ImGui draws it
    int width_ = 0, height_ = 0;             // its size
    bool waiting_ = false;
    ViewCamera camera_;
    uint64_t revision_ = 0;
    ImTextureData* refined_ = nullptr;
    int samples_ = 0;
    bool tracing_ = false;
    Selection outlined_;
    uint64_t outline_revision_ = 0;
    uint64_t outline_after_ = 0; // older copies no longer match the outline's size or selection
    std::vector<std::vector<ImVec2>> contours_;
};

} // namespace loupe::window
