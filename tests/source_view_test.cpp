// A source mesh's images and view settings: a .dds reads, a broken or hostile
// one is refused, images are found by name in another folder, and the settings
// are kept file by file.
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <format>
#include <optional>
#include <string>
#include <vector>

#include "checks.hpp"
#include "paths.hpp"
#include "source/texels.hpp"
#include "source/view_settings.hpp"

namespace fs = std::filesystem;
using namespace loupe::source;
using loupe::test::Tally;

namespace {

Tally check{.test = "source view"};

std::vector<std::byte>
bytes_of(const std::string& text) {
    std::vector<std::byte> out;
    for (const char c : text) {
        out.push_back(static_cast<std::byte>(c));
    }
    return out;
}

void
put(std::string& file, size_t at, uint32_t value) {
    for (size_t i = 0; i < 4; i++) {
        file[at + i] = static_cast<char>((value >> (8 * i)) & 0xFFU);
    }
}

// A .dds of `side` squared texels and `mips` mips whose four letters are `kind`, `blocks` behind its header.
std::string
dds(uint32_t side, uint32_t mips,
    const std::string& kind, // NOLINT(bugprone-easily-swappable-parameters): the letters, then the blocks
    const std::string& blocks) {
    std::string file(128, '\0');
    file.replace(0, 4, "DDS ");
    put(file, 12, side);
    put(file, 16, side);
    put(file, 28, mips);
    file.replace(84, 4, kind);
    return file + blocks;
}

// A BC1 block of one solid colour, red.
const std::string RED_BLOCK("\x00\xF8\x00\xF8\x00\x00\x00\x00", 8);

bool
all_red(const Texels& texels) {
    for (size_t at = 0; at + 3 < texels.bytes.size(); at += 4) {
        if (texels.bytes[at] != std::byte{0xFF} || texels.bytes[at + 1] != std::byte{0}
            || texels.bytes[at + 3] != std::byte{0xFF}) {
            return false;
        }
    }
    return true;
}

void
block_images() {
    std::string why;
    // 8x8, 4x4, 2x2 and 1x1: 4, 1, 1 and 1 blocks.
    std::string blocks;
    for (int i = 0; i < 7; i++) {
        blocks += RED_BLOCK;
    }
    const auto read = read_texels({.file = {}, .bytes = bytes_of(dds(8, 4, "DXT1", blocks))}, &why);
    check(read && read->format == TexelFormat::Bc1 && read->width == 8 && read->mips == 4 && read->bytes.size() == 56,
          "a .dds is kept in its blocks, mips and all " + why);
    if (read) {
        const Texels plain = unpacked(*read);
        check(plain.format == TexelFormat::Rgba && plain.mips == 4 && plain.bytes.size() == size_t{64 + 16 + 4 + 1} * 4
                  && all_red(plain),
              "and unpacks to the same colour, its smallest mips cut from whole blocks");
    }
    const auto short_one = read_texels({.file = {}, .bytes = bytes_of(dds(8, 4, "DXT1", blocks.substr(0, 40)))}, &why);
    check(short_one && short_one->mips == 2, "a .dds that counts mips it does not hold keeps those it does");
    const auto refused =
        [](const std::string& file, // NOLINT(bugprone-easily-swappable-parameters): bytes, then what is said
           const std::string& reason, const std::string& what) {
            std::string said;
            const bool one = read_texels({.file = {}, .bytes = bytes_of(file)}, &said).has_value();
            check(!one && said.find(reason) != std::string::npos, std::format("{} is refused: {}", what, said));
        };
    refused(dds(8, 4, "DXT1", "x"), "cut short", "a .dds with no whole mip");
    refused(dds(8, 4, "BC6H", blocks), "kind Loupe does not read", "a .dds of another kind");
    refused(dds(0x40000000, 1, "DXT1", blocks), "says it is", "a .dds of a billion texels a side");
    refused("DDS ", "cut short", "a .dds of no header");
    refused("not an image", "not a .png", "anything else");
    // One 24-bit texel: header, its size at 2, the texels' place at 10, the second header's size, the sides.
    std::string bmp(58, '\0');
    bmp.replace(0, 2, "BM");
    put(bmp, 2, 58);
    put(bmp, 10, 54);
    put(bmp, 14, 40);
    put(bmp, 18, 1);
    put(bmp, 22, 1);
    put(bmp, 26, 1U | (24U << 16U));
    refused(bmp, "not a .png", "a .bmp, which the page does not name");
}

void
plain_dds() {
    // One texel a file, blue first, its fourth byte 0: cut out only where the header says that byte is alpha.
    std::string file = dds(1, 1, std::string(4, '\0'), std::string("\x00\x00\xFF\x00", 4));
    put(file, 88, 32);
    put(file, 92, 0x00FF0000);
    std::string why;
    const auto solid = read_texels({.file = {}, .bytes = bytes_of(file)}, &why);
    check(solid && all_red(*solid), "a .dds that declares no alpha is solid " + why);
    put(file, 104, 0xFF000000);
    const auto cut = read_texels({.file = {}, .bytes = bytes_of(file)}, &why);
    check(cut && cut->bytes[0] == std::byte{0xFF} && cut->bytes[3] == std::byte{0}, "and one that does keeps it");
}

void
named_images(const fs::path& out) {
    std::string why;
    check(!read_texels({.file = out, .bytes = {}}, &why) && why == "the image is not there", "a folder is no image");
    fs::create_directories(out / "found" / "deep");
    loupe::test::write_file(out / "found" / "deep" / "Paint.DDS", dds(4, 1, "DXT1", RED_BLOCK));
    SourceMesh mesh;
    mesh.images = {{.file = out / "gone" / "paint.dds", .bytes = {}}, {.file = out / "gone" / "lost.png", .bytes = {}}};
    mesh.images_missing = 2;
    check(locate_images(mesh, out / "found") == 1 && mesh.images_missing == 1
              && mesh.images[0].file.filename() == "Paint.DDS",
          "a missing image is found by its name, whatever its case, in any folder below");
    const auto read = read_images(mesh, true);
    const std::optional<Texels> first = read.empty() ? std::nullopt : read.front();
    check(first && first->format == TexelFormat::Rgba && all_red(*first) && read.size() == 2 && !read.back(),
          "the images read in the mesh's order, unpacked when asked, none for the one still lost");
}

void
kept_settings(const fs::path& out) {
    const fs::path config = out / "made" / "config";
    const fs::path file = out / "model.obj";
    const ViewSettings none = view_settings(config, file);
    const fs::path scene = out / "demo.apak";
    check(view_settings(config, scene).textured, "a scene shows textures by default");
    check(none.up == Up::PlusY && none.textures.empty(), "a file not turned yet stands on +Y");
    std::string why;
    check(keep_view_settings(config, file, {.up = Up::MinusZ, .textures = out / "found"}, &why)
              && keep_view_settings(config, out / "other.obj", {.up = Up::PlusX, .textures = {}}, &why),
          "two files' settings are kept, the folder made " + why);
    const ViewSettings kept = view_settings(config, file);
    check(keep_view_settings(config, scene, {.textures = {}, .textured = false}, &why)
              && !view_settings(config, scene).textured && kept.textured,
          "the scene's texture choice stays with that file");
    const ViewSettings shown = view_settings(config, scene);
    check(shown.marks && !shown.origin, "a scene shows its marks and not its origin by default");
    check(keep_view_settings(config, scene, {.textures = {}, .marks = false, .origin = true}, &why)
              && !view_settings(config, scene).marks && view_settings(config, scene).origin,
          "both choices are kept");
    check(kept.up == Up::MinusZ && kept.textures == out / "found", "each file has its own back");
    loupe::test::write_file(config / "sources.json", "{ not json");
    check(view_settings(config, file).up == Up::PlusY, "a file that does not parse is as none");
}

// Each axis turned up: the file's point one unit along it ends one unit up, with nothing mirrored.
void
uprights() {
    for (size_t i = 0; i < UP_NAMES.size(); i++) {
        const std::string name = UP_NAMES.at(i);
        const size_t axis = name[1] == 'X' ? 0 : name[1] == 'Y' ? 1 : 2;
        const float sign = name[0] == '+' ? 1.0F : -1.0F;
        const mat4f_t m = upright(static_cast<Up>(i));
        const float turned = (m.m[0][0] * ((m.m[1][1] * m.m[2][2]) - (m.m[1][2] * m.m[2][1])))
                             - (m.m[0][1] * ((m.m[1][0] * m.m[2][2]) - (m.m[1][2] * m.m[2][0])))
                             + (m.m[0][2] * ((m.m[1][0] * m.m[2][1]) - (m.m[1][1] * m.m[2][0])));
        check(m.m[0][axis] == 0.0F && m.m[1][axis] == sign && m.m[2][axis] == 0.0F && turned == 1.0F,
              name + " stands up, turned and not mirrored");
    }
}

} // namespace

int
main(int argc, char** argv) {
    const auto out = loupe::test::out_dir(argc, argv, "source_view_test");
    if (!out) {
        return 2;
    }
    block_images();
    plain_dds();
    named_images(*out);
    kept_settings(*out);
    uprights();
    return check.passed ? 0 : 1;
}
