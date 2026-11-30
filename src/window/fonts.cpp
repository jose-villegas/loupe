#include "window/fonts.hpp"

#include "imgui.h"

namespace loupe::window {

namespace {

// Lucide's icons (window/icons.hpp names them), as CMake built them in.
constexpr unsigned char ICONS_TTF[] = {
#include "window/lucide.inc"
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

void
add(const unsigned char* otf, int size, bool whole_pixels) {
    ImFontConfig config;
    config.FontDataOwnedByAtlas = false;
    // A monospaced face's columns on whole pixels, as a terminal's cells.
    config.PixelSnapH = whole_pixels;
    // ImGui only reads the bytes; it takes them as writable.
    ImGui::GetIO().Fonts->AddFontFromMemoryTTF(const_cast<unsigned char*>(otf), size, PIXELS, &config);
}
#else
// ImGui's own font's size.
constexpr float PIXELS = 13.0F;
#endif

// Merges the icons into the face added last, each as wide as the face is tall,
// so a column of them lines up.
void
add_icons() {
    ImFontConfig config;
    config.FontDataOwnedByAtlas = false;
    config.MergeMode = true;
    config.GlyphMinAdvanceX = PIXELS;
    ImGui::GetIO().Fonts->AddFontFromMemoryTTF(const_cast<unsigned char*>(ICONS_TTF), sizeof ICONS_TTF, PIXELS,
                                               &config);
}

} // namespace

// The atlas holds the faces in FontRole's order, each with the icons merged
// in; a role without its own face draws in the first.
void
load_fonts() {
#if LOUPE_LATIN_MODERN
    add(SANS_OTF, sizeof SANS_OTF, false);
    add_icons();
    add(MONO_OTF, sizeof MONO_OTF, true);
    add_icons();
#else
    ImGui::GetIO().Fonts->AddFontDefault();
    add_icons();
#endif
}

FontScope::FontScope(FontRole role) {
    const ImVector<ImFont*>& fonts = ImGui::GetIO().Fonts->Fonts;
    const int i = static_cast<int>(role);
    ImGui::PushFont(fonts[i < fonts.Size ? i : 0], 0.0F);
}

FontScope::~FontScope() { ImGui::PopFont(); }

} // namespace loupe::window
