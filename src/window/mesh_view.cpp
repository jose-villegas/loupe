#include "window/mesh_view.hpp"

#include <bit>
#include <utility>

#include "imgui_impl_vulkan.h"

namespace loupe::window {

std::unique_ptr<MeshView>
MeshView::from_read(Gpu& gpu, SourceRead&& read, std::string* why) {
    if (!read.picture) {
        *why = std::move(read.why);
        return nullptr;
    }
    return make(gpu, std::move(*read.picture), why);
}

std::unique_ptr<MeshView>
MeshView::make(Gpu& gpu, draw::SourcePicture source, std::string* why) {
    std::unique_ptr<draw::MeshDrawing> drawing = draw::MeshDrawing::make(gpu.device(), std::move(source), why);
    return drawing == nullptr ? nullptr : std::unique_ptr<MeshView>(new MeshView(gpu, std::move(drawing)));
}

MeshView::MeshView(Gpu& gpu, std::unique_ptr<draw::MeshDrawing> drawing) : gpu_(gpu), drawing_(std::move(drawing)) {}

MeshView::~MeshView() { drop_texture(); }

void
MeshView::drop_texture() {
    if (shown_ != VK_NULL_HANDLE) {
        (void)vkDeviceWaitIdle(gpu_.device().device); // a frame in flight may still show it
        ImGui_ImplVulkan_RemoveTexture(shown_);
        shown_ = VK_NULL_HANDLE;
    }
}

draw::MeshDrawing&
MeshView::drawing() const {
    return *drawing_;
}

void
MeshView::draw(const ViewCamera& camera) {
    if (shown_ == VK_NULL_HANDLE || camera.width != width_ || camera.height != height_) {
        drop_texture();
        if (!drawing_->resize(camera.width, camera.height)) {
            return;
        }
        shown_ = ImGui_ImplVulkan_AddTexture(drawing_->picture(), VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL);
        width_ = camera.width;
        height_ = camera.height;
    }
    waiting_ = true;
    gpu_.before_panels([this, camera](VkCommandBuffer commands) {
        drawing_->record(commands, camera);
        waiting_ = false;
    });
}

bool
MeshView::waiting() const {
    return waiting_;
}

ImTextureRef
MeshView::picture() const {
    return {std::bit_cast<ImTextureID>(shown_)};
}

} // namespace loupe::window
