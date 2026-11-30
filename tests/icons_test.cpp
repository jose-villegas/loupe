// The icons load_fonts() merges in: every codepoint IconsLucide.h names is in
// every role's face, so the pinned font and header agree and no icon a panel
// draws falls back to a missing glyph; and a window's title keeps its name as
// its ID.
#include <cstdio>
#include <regex>
#include <string>
#include <string_view>

#include "checks.hpp"
#include "imgui.h"
#include "window/fonts.hpp"
#include "window/icons.hpp"

namespace {

using loupe::window::title::VIEWPORT;

constexpr int HEX = 16;

} // namespace

int
main(int argc, char** argv) {
    const loupe::test::Checks check{"icons"};
    if (argc != 2) {
        std::fprintf(stderr, "usage: icons_test IconsLucide.h\n");
        return 2;
    }
    const std::string header = loupe::test::read_file(argv[1]);
    bool ok = check(!header.empty(), "the header reads");

    ImGui::CreateContext();
    loupe::window::load_fonts();
    const ImVector<ImFont*>& fonts = ImGui::GetIO().Fonts->Fonts;
    ok &= check(fonts.Size > 0, "the faces load");

    const std::regex define(R"(#define ICON_LC_\w+ .*// U\+([0-9a-fA-F]+))");
    int names = 0;
    int missing = 0;
    for (std::sregex_iterator m(header.begin(), header.end(), define), end; m != end; ++m) {
        const auto codepoint = static_cast<ImWchar>(std::stoul((*m)[1].str(), nullptr, HEX));
        names++;
        for (ImFont* font : fonts) {
            missing += font->IsGlyphInFont(codepoint) ? 0 : 1;
        }
    }
    ok &= check(names > 0, std::to_string(names) + " icons named");
    ok &= check(missing == 0, std::to_string(missing) + " missing from a face");

    const std::string_view title(VIEWPORT.data());
    ok &= check(title.starts_with(loupe::window::icon::VIEWPORT), "a title starts with its icon");
    ok &= check(title.ends_with(" Viewport###Viewport"), "a title's ID is its name");

    ImGui::DestroyContext();
    return ok ? 0 : 1;
}
