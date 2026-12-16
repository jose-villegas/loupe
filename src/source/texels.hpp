// A source's images as the GPU takes them: a .dds as it lies in its file,
// anything else unpacked to RGBA. No GPU, so it runs off the window's thread.
#pragma once

#include <cstddef>
#include <cstdint>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

#include "source/source_mesh.hpp"

namespace loupe::source {

// Rgba is four bytes a texel; the rest are the DirectX block formats, 4x4 texels a block.
enum class TexelFormat : uint8_t { Rgba, Bc1, Bc2, Bc3, Bc4, Bc5, Bc7 };

// The bytes of one mip of `width` x `height` texels.
size_t mip_bytes(TexelFormat format, uint32_t width, uint32_t height);

// An image's mips, largest first, each straight after the last.
struct Texels {
    TexelFormat format = TexelFormat::Rgba;
    uint32_t width = 0, height = 0, mips = 1;
    std::vector<std::byte> bytes;
};

// None, with `why` set, when the image is missing or of a kind Loupe does not read.
std::optional<Texels> read_texels(const SourceImage& image, std::string* why);

// `texels` with its blocks unpacked to RGBA, for a GPU without block formats.
Texels unpacked(const Texels& texels);

// Every image of `mesh`, in its order, none for one that does not read, which
// is logged; `unpack` for a GPU without block formats. Cut short when `stop` was asked.
std::vector<std::optional<Texels>> read_images(const SourceMesh& mesh, bool unpack, const std::stop_token& stop = {});

} // namespace loupe::source
