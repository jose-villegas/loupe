// A source mesh on the GPU, drawn into an image ImGui shows: the reference
// beside what the board draws, never a stand-in for it.
#pragma once

#include <cstdint>
#include <memory>
#include <optional>
#include <span>
#include <string>

#include "engine/frames.hpp"
#include "engine/pose.hpp"
#include "imgui.h"
#include "source/source_mesh.hpp"
#include "source/texels.hpp"
#include "window/gpu.hpp"

namespace loupe::window {

// A mesh and its images, as read off the window's thread.
struct SourcePicture {
    source::SourceMesh mesh;
    std::vector<std::optional<source::Texels>> images; // one a mesh image; none draws as plain colour
};

class MeshView {
  public:
    // Null, with `why` set, when the GPU cannot hold or draw it.
    static std::unique_ptr<MeshView> make(Gpu& gpu, const SourcePicture& source, std::string* why);
    ~MeshView();
    MeshView(const MeshView&) = delete;
    MeshView& operator=(const MeshView&) = delete;
    MeshView(MeshView&&) = delete;
    MeshView& operator=(MeshView&&) = delete;

    // Where the mesh stands in the camera's world: a turn, a mirror, one scale and a shift.
    void place(const mat4f_t& to_world);
    // One sRGB RGBA8 colour a row of the file; empty for the source's own surfaces.
    void tint(std::span<const uint32_t> row_colours);
    // Marks one object of the mesh, or none.
    void highlight(std::optional<uint32_t> object);
    // Draws through `camera`, at its size, with the window's next frame.
    void draw(const ViewCamera& camera);
    // Whether the last draw() is still to be drawn: a frame the window drops, as when it is resized, drops it too.
    bool waiting() const;
    // The last picture drawn, for ImGui::Image.
    ImTextureRef picture() const;
    // The file's row of the triangle under a pixel of the last picture; none over the background.
    std::optional<uint32_t> row_at(int x, int y);
    // What the mesh, its images and the picture take of the GPU's memory.
    size_t memory_bytes() const;

  private:
    struct State;
    explicit MeshView(std::unique_ptr<State> state);
    std::unique_ptr<State> state_;
};

} // namespace loupe::window
