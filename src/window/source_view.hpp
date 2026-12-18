// A source mesh open in the window: its view, flown by hand, and its objects
// in the Outliner and the Inspector. Loupe draws it, never autana: it shows
// what the author made, not what the board does with it.
#pragma once

#include <filesystem>
#include <memory>
#include <optional>
#include <stop_token>
#include <string>

#include "engine/pose.hpp"
#include "source/view_settings.hpp"
#include "window/mesh_view.hpp"
#include "window/observed.hpp"

namespace loupe::window {

// A source file as its job read it, or why it did not.
struct SourceRead {
    std::optional<draw::SourcePicture> picture;
    std::string why;
};

// `file` and its images, those not beside it sought in `textures`, unpacked
// when the GPU has no block formats. Off the window's thread.
SourceRead read_source_picture(const std::filesystem::path& file, const std::filesystem::path& textures, bool unpack,
                               const std::stop_token& stop);

struct SourceView {
    std::filesystem::path file;
    source::ViewSettings settings;
    std::unique_ptr<MeshView> view;
    fly_motion_t fly{};
    float diagonal = 0.0F;          // its box's, corner to corner
    std::optional<size_t> selected; // in mesh.objects
    bool changed = true;            // the last picture is not of this camera, selection or turn
    ViewCamera camera;              // the last picture's

    // Its objects, rows and materials, as the drawing keeps them.
    const source::SourceMesh&
    mesh() const {
        return view->drawing().mesh();
    }
};

// `read`'s mesh on the GPU, seen whole; none, with `why` set, when the GPU cannot hold it.
std::optional<SourceView> open_source_view(Gpu& gpu, const std::filesystem::path& file,
                                           const source::ViewSettings& settings, SourceRead read, std::string* why);

// What the panels asked this tick: another way up, or the folder the images are in.
struct SourceAsk {
    std::optional<source::Up> up;
    bool locate = false;
};

// The Viewport: the Up menu, what is missing, and the picture, flown as the observer is; a click selects an object.
SourceAsk draw_source(SourceView& shown);
// The Outliner: the file's objects, in its order.
void draw_source_outliner(SourceView& shown);
// The Inspector: the selected object's triangles, size and materials, or the file's totals.
void draw_source_inspector(const SourceView& shown);
// Turns the file so `up` points up, and sees it whole again.
void turn_source(SourceView& shown, source::Up up);

void observe_source(const SourceView& shown, Observed& seen);

} // namespace loupe::window
