// The text and mono faces, each with Lucide icons.
#include "ui/fonts.hpp"

#include "IconsLucide.h"
#include "imgui.h"

// stb_truetype, as ImGui reads fonts, for the metrics ImGui does not keep: a
// static copy, as ImGui's own is.
#define STBTT_STATIC
#define STB_TRUETYPE_IMPLEMENTATION
#include "imstb_truetype.h"

namespace loupe::ui {

namespace {

// Lucide's icons (ui/icons.hpp names them), as CMake built them in.
constexpr unsigned char ICONS_TTF[] = {
#include "ui/lucide.inc"
};

// Lucide's private-use block only: the font maps ASCII too, which stays the face's.
constexpr ImWchar ICON_RANGES[] = {ICON_MIN_LC, ICON_MAX_16_LC, 0};

// The letter a face's capitals are measured on, flat on the baseline and at
// the cap height, as type designers measure them.
constexpr int CAPITAL = 'H';

#if LOUPE_LATIN_MODERN
// Latin Modern Sans and Mono, assets/fonts, as CMake built them in.
constexpr unsigned char SANS_OTF[] = {
#include "ui/lmsans10_regular.inc"
};
constexpr unsigned char MONO_OTF[] = {
#include "ui/lmmono10_regular.inc"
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

// Raises `face` so its capitals' middle is its line's, which ImGui takes from
// the ascent and descent, then merges the icons into it: their em box, their
// font's ascent down to its descent, is the face's em tall with its middle on
// the capitals'. Pixels are at the face's size, which ImGui scales a merged
// font's size and offset from.
void
merge_icons(ImFont* face) {
    // ImGui's own font is at ImGui's own size, which it marks implicit and so
    // refuses a font merged at a size or offset of its own: the size is fixed
    // from here, as a face's added at a size is.
    face->Flags &= ~ImFontFlags_ImplicitRefSize;
    ImFontConfig& text = *face->Sources[0];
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
    int ascent = 0;
    int descent = 0;
    int gap = 0;
    stbtt_GetFontVMetrics(&text_info, &ascent, &descent, &gap);
    const float half_capital = text_scale * static_cast<float>(bottom + top) / 2.0F;
    text.GlyphOffset.y = (face->LegacySize / 2.0F) - (text_scale * static_cast<float>(ascent)) + half_capital;
    // The capitals' middle, down from the baseline as ImGui's offsets go.
    const float capitals = text.GlyphOffset.y - half_capital;
    stbtt_fontinfo info;
    if (!open(ICONS_TTF, 0, info)) {
        return;
    }
    stbtt_GetFontVMetrics(&info, &ascent, &descent, &gap);
    const float pixels = em / em_per_span(info);
    const float scale = pixels * stbtt_ScaleForPixelHeight(&info, 1.0F);
    ImFontConfig config;
    config.FontDataOwnedByAtlas = false;
    config.MergeMode = true;
    config.GlyphRanges = ICON_RANGES;
    // Each icon an em wide, so a column of them lines up.
    config.GlyphMinAdvanceX = em;
    // The em box's middle, up from the baseline, moved onto the capitals'.
    config.GlyphOffset.y = capitals + (scale * static_cast<float>(ascent + descent) / 2.0F);
    ImGui::GetIO().Fonts->AddFontFromMemoryTTF(const_cast<unsigned char*>(ICONS_TTF), sizeof ICONS_TTF, pixels,
                                               &config);
}

} // namespace

// The atlas holds the faces in FontRole's order, each with the icons merged in;
// a role without its own face draws in the first.
void
load_fonts() {
#if LOUPE_LATIN_MODERN
    merge_icons(add(SANS_OTF, sizeof SANS_OTF, false));
    merge_icons(add(MONO_OTF, sizeof MONO_OTF, true));
#else
    merge_icons(ImGui::GetIO().Fonts->AddFontDefault());
#endif
}

FontScope::FontScope(FontRole role) {
    const ImVector<ImFont*>& fonts = ImGui::GetIO().Fonts->Fonts;
    const int i = static_cast<int>(role);
    ImGui::PushFont(fonts[i < fonts.Size ? i : 0], 0.0F);
}

FontScope::~FontScope() { ImGui::PopFont(); }

} // namespace loupe::ui
