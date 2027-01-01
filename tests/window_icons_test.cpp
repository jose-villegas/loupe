// The icons of Loupe's asset kinds and window titles.
#include <string>
#include <string_view>

#include "checks.hpp"
#include "imgui_internal.h"
#include "ui/fonts.hpp"
#include "window/visuals.hpp"

namespace {

using loupe::window::VIEWPORT;

constexpr loupe::test::Checks check{"window_icons"};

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
    const std::string_view title(VIEWPORT.title.data());
    bool ok = check(title.starts_with(VIEWPORT.icon), "a title starts with its icon");
    ok &= check(title.ends_with(" Viewport###Viewport"), "a title ends in ###name");
    ok &= check(ImHashStr(VIEWPORT.title.data()) == ImHashStr(VIEWPORT.name), "a title's ID is its name's");
    return ok;
}

} // namespace

int
main() {
    ImGui::CreateContext();
    loupe::ui::load_fonts();
    bool ok = kind_icons();
    ok &= titles();
    ImGui::DestroyContext();
    return ok ? 0 : 1;
}
