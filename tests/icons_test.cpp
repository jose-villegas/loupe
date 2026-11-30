// The icons load_fonts() merges in: every codepoint IconsLucide.h names is in
// every role's face, so the pinned font and header agree and no icon a panel
// draws falls back to a missing glyph; every asset kind's icon is one of them;
// and a window's title keeps its name as its ID.
#include <charconv>
#include <cstdio>
#include <cstring>
#include <exception>
#include <optional>
#include <string>
#include <string_view>
#include <system_error>

#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "project/project.hpp"
#include "window/fonts.hpp"
#include "window/icons.hpp"

namespace {

using loupe::window::title::VIEWPORT;

constexpr int HEX = 16;
constexpr const char DEFINE[] = "#define ICON_LC_";
constexpr const char CODEPOINT[] = "// U+";

const loupe::test::Checks check{"icons"};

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
