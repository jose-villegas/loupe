#include "source/texels.hpp"

#include <algorithm>
#include <array>
#include <atomic>
#include <bit>
#include <cstring>
#include <exception>
#include <filesystem>
#include <format>
#include <limits>
#include <memory>
#include <span>
#include <string>
#include <string_view>
#include <system_error>
#include <thread>
#include <utility>

#include <bcdec.h>
#include <stb_image.h>

#include "log/log.hpp"
#include "paths.hpp"

namespace loupe::source {

namespace {

constexpr uint32_t BLOCK_SIDE = 4; // a DirectX block's texels a side
constexpr size_t RGBA_BYTES = 4;
// The largest side a desktop GPU takes: a larger one in a header is a broken file.
constexpr uint32_t MAX_SIDE = 16384;

// Microsoft's DDS layout ("Programming Guide for DDS"): where each 32-bit
// field lies in the file, its magic and 124-byte header taking 128 bytes.
constexpr std::string_view DDS_MAGIC = "DDS ";
constexpr size_t DDS_HEIGHT = 12;
constexpr size_t DDS_WIDTH = 16;
constexpr size_t DDS_MIPS = 28;
constexpr size_t DDS_FOURCC = 84;
constexpr size_t DDS_BITS = 88;
constexpr size_t DDS_RED_MASK = 92;
constexpr size_t DDS_ALPHA_MASK = 104;
constexpr size_t DDS_HEADER = 128;
constexpr size_t DDS_DXGI = DDS_HEADER; // a "DX10" file's own format, in 20 more bytes
constexpr size_t DDS_DX10_HEADER = DDS_HEADER + 20;
constexpr uint32_t RGBA_BITS = 32;
constexpr uint32_t RED_FIRST = 0x000000FF;
constexpr uint32_t BLUE_FIRST = 0x00FF0000;

size_t
block_bytes(TexelFormat format) {
    return format == TexelFormat::Bc1 || format == TexelFormat::Bc4 ? 8 : 16;
}

uint32_t
word(std::span<const std::byte> bytes, size_t at) {
    static_assert(std::endian::native == std::endian::little);
    uint32_t value = 0;
    std::memcpy(&value, bytes.subspan(at, sizeof value).data(), sizeof value);
    return value;
}

// A DDS's format by its four letters.
std::optional<TexelFormat>
by_letters(std::string_view letters) {
    constexpr std::array<std::pair<std::string_view, TexelFormat>, 9> NAMED = {{{"DXT1", TexelFormat::Bc1},
                                                                                {"DXT2", TexelFormat::Bc2},
                                                                                {"DXT3", TexelFormat::Bc2},
                                                                                {"DXT4", TexelFormat::Bc3},
                                                                                {"DXT5", TexelFormat::Bc3},
                                                                                {"ATI1", TexelFormat::Bc4},
                                                                                {"BC4U", TexelFormat::Bc4},
                                                                                {"ATI2", TexelFormat::Bc5},
                                                                                {"BC5U", TexelFormat::Bc5}}};
    const auto found = std::ranges::find(NAMED, letters, &std::pair<std::string_view, TexelFormat>::first);
    return found == NAMED.end() ? std::nullopt : std::optional(found->second);
}

// A DX10 DDS's format by its DXGI_FORMAT, linear or sRGB: how an image is read is its material's to say.
std::optional<TexelFormat>
by_dxgi(uint32_t dxgi) {
    switch (dxgi) {
        case 28:
        case 29: return TexelFormat::Rgba;
        case 71:
        case 72: return TexelFormat::Bc1;
        case 74:
        case 75: return TexelFormat::Bc2;
        case 77:
        case 78: return TexelFormat::Bc3;
        case 80: return TexelFormat::Bc4;
        case 83: return TexelFormat::Bc5;
        case 98:
        case 99: return TexelFormat::Bc7;
        default: return std::nullopt;
    }
}

// Counts in `read.mips` the mips of at most `wanted` that `bytes` really
// holds, as some writers count one it does not; how many bytes they take.
size_t
hold_mips(Texels& read, uint32_t wanted, // NOLINT(bugprone-easily-swappable-parameters): mips, then bytes
          size_t bytes) {
    const auto full = static_cast<uint32_t>(std::bit_width(std::max(read.width, read.height)));
    size_t taken = 0;
    for (read.mips = 0; read.mips < std::clamp(wanted, 1U, full); read.mips++) {
        const size_t next =
            taken
            + mip_bytes(read.format, std::max(read.width >> read.mips, 1U), std::max(read.height >> read.mips, 1U));
        if (next > bytes) {
            break;
        }
        taken = next;
    }
    return taken;
}

// A .dds's plain texels as RGBA: blue and red changed over, and solid where the fourth byte says nothing.
void
order_rgba(std::vector<std::byte>& texels, bool blue_first, bool no_alpha) {
    for (size_t at = 0; at + 3 < texels.size(); at += RGBA_BYTES) {
        if (blue_first) {
            std::swap(texels[at], texels[at + 2]);
        }
        if (no_alpha) {
            texels[at + 3] = std::byte{0xFF};
        }
    }
}

std::optional<Texels>
read_dds(std::span<const std::byte> file, std::string* why) {
    if (file.size() < DDS_HEADER) {
        *why = "the .dds is cut short";
        return std::nullopt;
    }
    Texels read;
    read.width = word(file, DDS_WIDTH);
    read.height = word(file, DDS_HEIGHT);
    const std::string letters(reinterpret_cast<const char*>(file.subspan(DDS_FOURCC, 4).data()), 4);
    const uint32_t red = word(file, DDS_RED_MASK);
    const bool plain =
        word(file, DDS_FOURCC) == 0 && word(file, DDS_BITS) == RGBA_BITS && (red == RED_FIRST || red == BLUE_FIRST);
    size_t start = DDS_HEADER;
    std::optional<TexelFormat> format = plain ? std::optional(TexelFormat::Rgba) : by_letters(letters);
    if (letters == "DX10" && file.size() >= DDS_DX10_HEADER) {
        format = by_dxgi(word(file, DDS_DXGI));
        start = DDS_DX10_HEADER;
    }
    if (!format) {
        *why = "the .dds is of a kind Loupe does not read";
        return std::nullopt;
    }
    if (read.width == 0 || read.height == 0 || read.width > MAX_SIDE || read.height > MAX_SIDE) {
        *why = std::format("the .dds says it is {}x{}", read.width, read.height);
        return std::nullopt;
    }
    read.format = *format;
    const std::span<const std::byte> mips = file.subspan(start);
    const size_t taken = hold_mips(read, word(file, DDS_MIPS), mips.size());
    if (read.mips == 0) {
        *why = "the .dds is cut short";
        return std::nullopt;
    }
    read.bytes.assign(mips.begin(), mips.begin() + static_cast<std::ptrdiff_t>(taken));
    if (plain) {
        order_rgba(read.bytes, red == BLUE_FIRST, word(file, DDS_ALPHA_MASK) == 0);
    }
    return read;
}

std::optional<Texels>
read_picture(std::span<const std::byte> file, std::string* why) {
    int width = 0;
    int height = 0;
    const auto bytes = static_cast<int>(std::min<size_t>(file.size(), std::numeric_limits<int>::max()));
    const bool known =
        stbi_info_from_memory(reinterpret_cast<const stbi_uc*>(file.data()), bytes, &width, &height, nullptr) != 0;
    if (known && std::cmp_greater(std::max(width, height), MAX_SIDE)) {
        *why = std::format("the image says it is {}x{}", width, height);
        return std::nullopt;
    }
    if (!known) {
        *why = "not a .png, .jpg or .dds";
        return std::nullopt;
    }
    const std::unique_ptr<stbi_uc, decltype(&stbi_image_free)> pixels(
        stbi_load_from_memory(reinterpret_cast<const stbi_uc*>(file.data()), bytes, &width, &height, nullptr,
                              RGBA_BYTES),
        &stbi_image_free);
    if (pixels == nullptr) {
        *why = std::format("the image does not read: {}", stbi_failure_reason());
        return std::nullopt;
    }
    Texels read{.format = TexelFormat::Rgba,
                .width = static_cast<uint32_t>(width),
                .height = static_cast<uint32_t>(height),
                .mips = 1,
                .bytes = std::vector<std::byte>(static_cast<size_t>(width) * static_cast<size_t>(height) * RGBA_BYTES)};
    std::memcpy(read.bytes.data(), pixels.get(), read.bytes.size());
    return read;
}

// One block's texels as RGBA, BLOCK_SIDE rows of `pitch` bytes at `out`.
void
unpack_block(TexelFormat format, const std::byte* block, std::byte* out, int pitch) {
    switch (format) {
        case TexelFormat::Bc1: bcdec_bc1(block, out, pitch); break;
        case TexelFormat::Bc2: bcdec_bc2(block, out, pitch); break;
        case TexelFormat::Bc3: bcdec_bc3(block, out, pitch); break;
        case TexelFormat::Bc7: bcdec_bc7(block, out, pitch); break;
        case TexelFormat::Bc4:
        case TexelFormat::Bc5: {
            // One or two channels, each texel's beside the last: spread into red and green, as a GPU samples them.
            const size_t channels = format == TexelFormat::Bc4 ? 1 : 2;
            std::array<std::byte, size_t{BLOCK_SIDE} * BLOCK_SIDE * 2> texels{};
            const int tight = static_cast<int>(BLOCK_SIDE * channels);
            channels == 1 ? bcdec_bc4(block, texels.data(), tight) : bcdec_bc5(block, texels.data(), tight);
            for (size_t texel = 0; texel < size_t{BLOCK_SIDE} * BLOCK_SIDE; texel++) {
                std::byte* rgba =
                    out + (texel / BLOCK_SIDE * static_cast<size_t>(pitch)) + (texel % BLOCK_SIDE * RGBA_BYTES);
                rgba[0] = texels.at(texel * channels);
                rgba[1] = channels == 2 ? texels.at((texel * channels) + 1) : std::byte{0};
                rgba[2] = std::byte{0};
                rgba[3] = std::byte{0xFF};
            }
            break;
        }
        case TexelFormat::Rgba: break;
    }
}

} // namespace

size_t
mip_bytes(TexelFormat format, uint32_t width, uint32_t height) {
    if (format == TexelFormat::Rgba) {
        return size_t{width} * height * RGBA_BYTES;
    }
    const auto blocks = [](uint32_t side) { return size_t{(side + BLOCK_SIDE - 1) / BLOCK_SIDE}; };
    return blocks(width) * blocks(height) * block_bytes(format);
}

std::optional<Texels>
read_texels(const SourceImage& image, std::string* why) {
    std::string held;
    std::span<const std::byte> file = image.bytes;
    if (file.empty()) {
        std::error_code unread;
        if (!std::filesystem::is_regular_file(image.file, unread)) {
            *why = "the image is not there";
            return std::nullopt;
        }
        held = read_text(image.file);
        file = std::as_bytes(std::span(held));
    }
    const std::string_view start(reinterpret_cast<const char*>(file.data()), std::min(file.size(), DDS_MAGIC.size()));
    return start == DDS_MAGIC ? read_dds(file, why) : read_picture(file, why);
}

Texels
unpacked(const Texels& texels) {
    if (texels.format == TexelFormat::Rgba) {
        return texels;
    }
    Texels plain{
        .format = TexelFormat::Rgba, .width = texels.width, .height = texels.height, .mips = texels.mips, .bytes = {}};
    const std::byte* block = texels.bytes.data();
    for (uint32_t mip = 0; mip < texels.mips; mip++) {
        const uint32_t width = std::max(texels.width >> mip, 1U);
        const uint32_t height = std::max(texels.height >> mip, 1U);
        const size_t start = plain.bytes.size();
        plain.bytes.resize(start + mip_bytes(TexelFormat::Rgba, width, height));
        // A mip's last blocks reach past its edges: each is unpacked aside, then the texels inside are kept.
        std::array<std::byte, size_t{BLOCK_SIDE} * BLOCK_SIDE * RGBA_BYTES> aside{};
        for (uint32_t y = 0; y < height; y += BLOCK_SIDE) {
            for (uint32_t x = 0; x < width; x += BLOCK_SIDE, block += block_bytes(texels.format)) {
                unpack_block(texels.format, block, aside.data(), static_cast<int>(BLOCK_SIDE * RGBA_BYTES));
                const size_t kept = std::min(BLOCK_SIDE, width - x) * RGBA_BYTES;
                for (uint32_t row = 0; row < std::min(BLOCK_SIDE, height - y); row++) {
                    const size_t to = start + (((size_t{y} + row) * width + x) * RGBA_BYTES);
                    std::memcpy(plain.bytes.data() + to, aside.data() + (size_t{row} * BLOCK_SIDE * RGBA_BYTES), kept);
                }
            }
        }
    }
    return plain;
}

std::vector<std::optional<Texels>>
read_images(const SourceMesh& mesh, bool unpack, const std::stop_token& stop) {
    std::vector<std::optional<Texels>> read(mesh.images.size());
    std::atomic<size_t> next = 0;
    const auto work = [&] {
        for (size_t i = next++; i < read.size() && !stop.stop_requested(); i = next++) {
            std::string why;
            try {
                read[i] = read_texels(mesh.images[i], &why);
                if (read[i] && unpack) {
                    read[i] = unpacked(*read[i]);
                }
            } catch (const std::exception& error) { // out of memory, or a drive that went away
                read[i].reset();
                why = error.what();
            }
            if (!read[i]) {
                log::warn(std::format("{}: {}", utf8(mesh.images[i].file.filename()), why));
            }
        }
    };
    {
        std::vector<std::jthread> threads;
        const size_t wanted = std::min<size_t>(std::max(std::thread::hardware_concurrency(), 1U), read.size());
        threads.reserve(wanted);
        for (size_t i = 0; i < wanted; i++) {
            threads.emplace_back(work);
        }
    }
    return read;
}

} // namespace loupe::source
