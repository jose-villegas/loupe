// The icons load_fonts() merges in: every codepoint IconsLucide.h names is in
// every role's face, so the pinned font and header agree and no icon a panel
// draws falls back to a missing glyph; every asset kind's icon is one of them;
// a window's title keeps its name as its ID; and an icon is a letter of the
// text, its em the face's and its middle on the capitals' middle, at any size.
#include <charconv>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <exception>
#include <optional>
#include <string>
#include <string_view>
#include <system_error>

#include "IconsLucide.h"
#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "project/project.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"

// stb_truetype, as ImGui reads fonts, for the faces' own metrics: static and
// in its own namespace, as ImGui's copy is, since imgui_internal.h names its
// rectangle packer. The C headers it includes come first, outside it.
#include <assert.h>
#include <math.h>
#include <stdlib.h>
#include <string.h>

namespace stb {
#define STBTT_STATIC
#define STB_TRUETYPE_IMPLEMENTATION
#include "imstb_truetype.h"
} // namespace stb

namespace {

using loupe::window::title::VIEWPORT;

constexpr int HEX = 16;
constexpr const char DEFINE[] = "#define ICON_LC_";
constexpr const char CODEPOINT[] = "// U+";

const loupe::test::Checks check{"icons"};

// The letter the capitals' middle is measured on, flat at both ends.
constexpr ImWchar CAPITAL = 'H';
// Lucide's square: an outline centred in its em box, so its middle is the box's.
constexpr const char SQUARE[] = ICON_LC_SQUARE;
// The sizes a face is measured at, as multiples of its own: the UI scales.
constexpr float SCALES[] = {1.0F, 1.5F, 2.0F};
// How far an icon's middle may sit from the capitals', in pixels: half a
// pixel each for ImGui snapping the icons' offset to whole pixels and for the
// two glyph boxes, which are whole pixels around their ink.
constexpr float HALF_PIXEL = 0.5F;
constexpr float CENTRE_SLACK = 3 * HALF_PIXEL;
// How far an icon's advance may be from the face's em, in pixels: an advance
// is not rounded, so only float error.
constexpr float EM_SLACK = 0.01F;

// Whether every face holds `codepoint`.
bool
in_every_face(unsigned int codepoint) {
    const ImVector<ImFont*>& fonts = ImGui::GetIO().Fonts->Fonts;
    bool held = !fonts.empty();
    for (ImFont* font : fonts) {
        held = held && font->IsGlyphInFont(static_cast<ImWchar>(codepoint));
    }
    return held;
}

// The codepoint of `line` when it is "#define ICON_LC_<NAME> ... // U+<hex>".
std::optional<unsigned int>
named(const std::string& line) {
    const size_t at = line.find(CODEPOINT);
    if (!line.starts_with(DEFINE) || at == std::string::npos) {
        return std::nullopt;
    }
    const char* hex = line.data() + at + std::strlen(CODEPOINT);
    unsigned int codepoint = 0;
    if (std::from_chars(hex, line.data() + line.size(), codepoint, HEX).ec != std::errc{}) {
        return std::nullopt;
    }
    return codepoint;
}

// Every icon `header` names is in every face.
bool
header_icons(const std::string& header) {
    int names = 0;
    int missing = 0;
    for (const std::string& line : loupe::test::lines(header)) {
        if (const std::optional<unsigned int> codepoint = named(line)) {
            names++;
            missing += in_every_face(*codepoint) ? 0 : 1;
        }
    }
    bool ok = check(names > 0, std::to_string(names) + " icons named");
    ok &= check(missing == 0, std::to_string(missing) + " missing from a face");
    return ok;
}

// Each kind, Scene to Other, the enum's last: its icon is one glyph every face holds.
bool
kind_icons() {
    using loupe::project::AssetKind;
    bool ok = true;
    for (int k = 0; k <= static_cast<int>(AssetKind::Other); k++) {
        const auto kind = static_cast<AssetKind>(k);
        const char* icon = loupe::window::icon::of(kind);
        unsigned int codepoint = 0;
        const int bytes = ImTextCharFromUtf8(&codepoint, icon, nullptr);
        const bool one = bytes > 0 && icon[bytes] == '\0';
        ok &= check(one && in_every_face(codepoint),
                    std::string(loupe::project::kind_name(kind)) + "'s icon is in every face");
    }
    return ok;
}

// A window's title starts with its icon and has its name's ID: a window's ID is its name's hash.
bool
titles() {
    const std::string_view title(VIEWPORT.data());
    bool ok = check(title.starts_with(loupe::window::icon::VIEWPORT), "a title starts with its icon");
    ok &= check(title.ends_with(" Viewport###Viewport"), "a title ends in ###name");
    ok &= check(ImHashStr(VIEWPORT.data()) == ImHashStr("Viewport"), "a title's ID is its name's");
    return ok;
}

// `face`'s em in pixels at `size`: ImGui sizes a font by its ascent less its
// descent, so the em is that size times the units per em over that span.
float
em_pixels(const ImFont* face, float size) {
    const ImFontConfig* source = face->Sources[0];
    const auto* data = static_cast<const unsigned char*>(source->FontData);
    stb::stbtt_fontinfo info;
    if (stb::stbtt_InitFont(&info, data, stb::stbtt_GetFontOffsetForIndex(data, static_cast<int>(source->FontNo)))
        == 0) {
        return 0.0F;
    }
    return size * stb::stbtt_ScaleForPixelHeight(&info, 1.0F) / stb::stbtt_ScaleForMappingEmToPixels(&info, 1.0F)
           * source->ExtraSizeScale;
}

// The middle of `glyph`'s box, down from the line's top.
float
middle(const ImFontGlyph* glyph) {
    return (glyph->Y0 + glyph->Y1) / 2.0F;
}

// In every face at every scale, the square's middle is H's, within the slack, and
// its advance, Lucide's em, is the face's em.
bool
icon_metrics() {
    bool ok = true;
    const ImVector<ImFont*>& faces = ImGui::GetIO().Fonts->Fonts;
    for (int i = 0; i < faces.Size; i++) {
        ImFont* face = faces[i];
        for (const float scale : SCALES) {
            const float size = face->LegacySize * scale;
            ImFontBaked* baked = face->GetFontBaked(size);
            const ImFontGlyph* capital = baked->FindGlyph(CAPITAL);
            unsigned int square = 0;
            ImTextCharFromUtf8(&square, SQUARE, nullptr);
            const ImFontGlyph* icon = baked->FindGlyph(static_cast<ImWchar>(square));
            const std::string at = "face " + std::to_string(i) + " at " + std::to_string(baked->Size) + " px: ";
            const float off = middle(icon) - middle(capital);
            ok &= check(std::fabs(off) <= CENTRE_SLACK,
                        at + "the icon's middle is " + std::to_string(off) + " px from the capitals'");
            const float em = em_pixels(face, baked->Size);
            ok &= check(std::fabs(icon->AdvanceX - em) <= EM_SLACK, at + "the icon's em is "
                                                                        + std::to_string(icon->AdvanceX)
                                                                        + " px, the face's " + std::to_string(em));
        }
    }
    return ok;
}

// The checks on the header at argv[1].
int
run(int argc, char** argv) {
    if (argc != 2) {
        std::fprintf(stderr, "usage: icons_test IconsLucide.h\n");
        return 2;
    }
    const std::string header = loupe::test::read_file(argv[1]);
    bool ok = check(!header.empty(), "the header reads");
    ImGui::CreateContext();
    loupe::window::load_fonts();
    ok &= check(ImGui::GetIO().Fonts->Fonts.Size > 0, "the faces load");
    ok &= header_icons(header);
    ok &= kind_icons();
    ok &= titles();
    ok &= icon_metrics();
    ImGui::DestroyContext();
    return ok ? 0 : 1;
}

} // namespace

int
main(int argc, char** argv) {
    try {
        return run(argc, argv);
    } catch (const std::exception& error) {
        std::fprintf(stderr, "icons: FAILED by an exception: %s\n", error.what());
        return 1;
    }
}
