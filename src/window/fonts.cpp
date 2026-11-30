#include "window/fonts.hpp"

#include "IconsLucide.h"
#include "imgui.h"

namespace loupe::window {

namespace {

// Lucide's icons (window/icons.hpp names them), as CMake built them in.
constexpr unsigned char ICONS_TTF[] = {
#include "window/lucide.inc"
};

// A font merged into every face, its glyphs only in `ranges` (pairs, then 0),
// each at least `min_advance` faces' heights wide.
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
// Each icon a face's height wide, so a column of them lines up; the braille
// patterns at their own advance.
constexpr Merged MERGED[] = {
    {.bytes = ICONS_TTF, .size = sizeof ICONS_TTF, .ranges = ICON_RANGES, .min_advance = 1.0F},
    {.bytes = BRAILLE_TTF, .size = sizeof BRAILLE_TTF, .ranges = BRAILLE_RANGES, .min_advance = 0.0F},
};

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

// Merges every MERGED font into `face`, the face added last, at its size.
void
merge_into(const ImFont* face) {
    const float pixels = face->LegacySize;
    for (const Merged& merged : MERGED) {
        ImFontConfig config;
        config.FontDataOwnedByAtlas = false;
        config.MergeMode = true;
        config.GlyphRanges = merged.ranges;
        config.GlyphMinAdvanceX = merged.min_advance * pixels;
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
