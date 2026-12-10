#include "window/fonts.hpp"

#include "IconsLucide.h"
#include "imgui.h"

// stb_truetype, as ImGui reads fonts, for the metrics ImGui does not keep: a
// static copy, as ImGui's own is.
#define STBTT_STATIC
#define STB_TRUETYPE_IMPLEMENTATION
#include "imstb_truetype.h"

namespace loupe::window {

namespace {

// Lucide's icons (window/icons.hpp names them), as CMake built them in.
constexpr unsigned char ICONS_TTF[] = {
#include "window/lucide.inc"
};

// A font merged into every face, its glyphs only in `ranges` (pairs, then 0),
// each at least `min_advance` ems wide. Its em box, its ascent down to its
// descent as an icon font's is, is set as a letter of the face's: the face's
// em tall, its middle on the face's capitals' middle.
struct Merged {
    const unsigned char* bytes;
    int size;
    const ImWchar* ranges;
    float min_advance;
};

// DejaVu Sans's braille patterns, for the wait spinner: no face has them. One
// advance for all, so text after one stays put.
constexpr unsigned char BRAILLE_TTF[] = {
#include "window/dejavusans_braille.inc"
};

// Lucide's private-use block only: the font maps ASCII too, which stays the face's.
constexpr ImWchar ICON_RANGES[] = {ICON_MIN_LC, ICON_MAX_16_LC, 0};
constexpr ImWchar BRAILLE_RANGES[] = {0x2800, 0x28FF, 0};
// Each icon an em wide, so a column of them lines up; the braille patterns at
// their own advance.
constexpr Merged MERGED[] = {
    {.bytes = ICONS_TTF, .size = sizeof ICONS_TTF, .ranges = ICON_RANGES, .min_advance = 1.0F},
    {.bytes = BRAILLE_TTF, .size = sizeof BRAILLE_TTF, .ranges = BRAILLE_RANGES, .min_advance = 0.0F},
};

// The letter a face's capitals are measured on, flat on the baseline and at
// the cap height, as type designers measure them.
constexpr int CAPITAL = 'H';

#if LOUPE_LATIN_MODERN
// Latin Modern Sans and Mono, assets/fonts, as CMake built them in.
constexpr unsigned char SANS_OTF[] = {
#include "window/lmsans10_regular.inc"
};
constexpr unsigned char MONO_OTF[] = {
#include "window/lmmono10_regular.inc"
};
// Their size in pixels at a scale of 1: Latin Modern's x-height is small, so
// this is above ImGui's own 13 to keep the text as tall.
constexpr float PIXELS = 17.0F;

ImFont*
add(const unsigned char* otf, int size, bool whole_pixels) {
    ImFontConfig config;
    config.FontDataOwnedByAtlas = false;
    // A monospaced face's columns on whole pixels, as a terminal's cells.
    config.PixelSnapH = whole_pixels;
    // ImGui only reads the bytes; it takes them as writable.
    return ImGui::GetIO().Fonts->AddFontFromMemoryTTF(const_cast<unsigned char*>(otf), size, PIXELS, &config);
}
#endif

// `bytes` (font `index` in them) as stb_truetype reads them; false when they do not parse.
bool
open(const void* bytes, int index, stbtt_fontinfo& info) {
    const auto* data = static_cast<const unsigned char*>(bytes);
    return stbtt_InitFont(&info, data, stbtt_GetFontOffsetForIndex(data, index)) != 0;
}

// A font's em over the span ImGui sizes it by, its ascent less its descent.
float
em_per_span(const stbtt_fontinfo& info) {
    return stbtt_ScaleForPixelHeight(&info, 1.0F) / stbtt_ScaleForMappingEmToPixels(&info, 1.0F);
}

// Merges every MERGED font into `face`, the face added last, at its em and
// on its capitals' middle. Pixels are at the face's size, which ImGui scales
// a merged font's size and offset from.
void
merge_into(ImFont* face) {
    // ImGui's own font is at ImGui's own size, which it marks implicit and so
    // refuses a font merged at a size or offset of its own: the size is fixed
    // from here, as a face's added at a size is.
    face->Flags &= ~ImFontFlags_ImplicitRefSize;
    const ImFontConfig& text = *face->Sources[0];
    stbtt_fontinfo text_info;
    if (!open(text.FontData, static_cast<int>(text.FontNo), text_info)) {
        return;
    }
    // The face's pixels per font unit, as ImGui draws its glyphs.
    const float text_scale = face->LegacySize * stbtt_ScaleForPixelHeight(&text_info, 1.0F) * text.ExtraSizeScale;
    const float em = face->LegacySize * text.ExtraSizeScale * em_per_span(text_info);
    int left = 0;
    int bottom = 0;
    int right = 0;
    int top = 0;
    stbtt_GetCodepointBox(&text_info, CAPITAL, &left, &bottom, &right, &top);
    // The capitals' middle, down from the baseline as ImGui's offsets go.
    const float capitals = text.GlyphOffset.y - (text_scale * static_cast<float>(bottom + top) / 2.0F);
    for (const Merged& merged : MERGED) {
        stbtt_fontinfo info;
        if (!open(merged.bytes, 0, info)) {
            continue;
        }
        int ascent = 0;
        int descent = 0;
        int gap = 0;
        stbtt_GetFontVMetrics(&info, &ascent, &descent, &gap);
        const float pixels = em / em_per_span(info);
        const float scale = pixels * stbtt_ScaleForPixelHeight(&info, 1.0F);
        ImFontConfig config;
        config.FontDataOwnedByAtlas = false;
        config.MergeMode = true;
        config.GlyphRanges = merged.ranges;
        config.GlyphMinAdvanceX = merged.min_advance * em;
        // The em box's middle, up from the baseline, moved onto the capitals'.
        config.GlyphOffset.y = capitals + (scale * static_cast<float>(ascent + descent) / 2.0F);
        ImGui::GetIO().Fonts->AddFontFromMemoryTTF(const_cast<unsigned char*>(merged.bytes), merged.size, pixels,
                                                   &config);
    }
}

} // namespace

// The atlas holds the faces in FontRole's order, each with MERGED merged in;
// a role without its own face draws in the first.
void
load_fonts() {
#if LOUPE_LATIN_MODERN
    merge_into(add(SANS_OTF, sizeof SANS_OTF, false));
    merge_into(add(MONO_OTF, sizeof MONO_OTF, true));
#else
    merge_into(ImGui::GetIO().Fonts->AddFontDefault());
#endif
}

FontScope::FontScope(FontRole role) {
    const ImVector<ImFont*>& fonts = ImGui::GetIO().Fonts->Fonts;
    const int i = static_cast<int>(role);
    ImGui::PushFont(fonts[i < fonts.Size ? i : 0], 0.0F);
}

FontScope::~FontScope() { ImGui::PopFont(); }

} // namespace loupe::window
