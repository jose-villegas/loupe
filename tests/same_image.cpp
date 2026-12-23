// same_image [--differ] [--within N] [--pixels N] A B: exits 0 when the two images, each a
// .png or a .bmp, hold the same pixels, 1 when they differ; with --differ, the
// other way round. --within N lets each channel differ by up to N levels.
// --pixels N allows up to N pixels outside that limit.
#include <SDL3/SDL_error.h>
#include <SDL3/SDL_surface.h>

#include <algorithm>
#include <charconv>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <memory>
#include <span>
#include <string>
#include <system_error>

namespace {

constexpr const char TEST[] = "same_image";
constexpr const char DIFFER[] = "--differ";
constexpr const char WITHIN[] = "--within";
constexpr const char PIXELS[] = "--pixels";
constexpr size_t RGB_BYTES = 3;

using Surface = std::unique_ptr<SDL_Surface, void (*)(SDL_Surface*)>;

// `path` as RGB24, or null, said on stderr, when it does not load.
Surface
load(const std::string& path) {
    const bool png = path.ends_with(".png");
    const Surface loaded(png ? SDL_LoadPNG(path.c_str()) : SDL_LoadBMP(path.c_str()), &SDL_DestroySurface);
    Surface rgb(loaded ? SDL_ConvertSurface(loaded.get(), SDL_PIXELFORMAT_RGB24) : nullptr, &SDL_DestroySurface);
    if (rgb == nullptr) {
        std::fprintf(stderr, "%s: cannot load %s: %s\n", TEST, path.c_str(), SDL_GetError());
    }
    return rgb;
}

const uint8_t*
row(const SDL_Surface& surface, int y) {
    return static_cast<const uint8_t*>(surface.pixels) + static_cast<ptrdiff_t>(y) * surface.pitch;
}

bool
alike(const SDL_Surface& a, const SDL_Surface& b, int within, int pixels) {
    if (a.w != b.w || a.h != b.h) {
        return false;
    }
    const auto close = [within](uint8_t l, uint8_t r) { return std::abs(l - r) <= within; };
    for (int y = 0; y < a.h; ++y) {
        const uint8_t* left = row(a, y);
        const uint8_t* right = row(b, y);
        for (int x = 0; x < a.w; ++x, left += RGB_BYTES, right += RGB_BYTES) {
            if (!std::equal(left, left + RGB_BYTES, right, close) && --pixels < 0) {
                return false;
            }
        }
    }
    return true;
}

} // namespace

int
main(int argc, char** argv) {
    const std::span<char*> args(argv, static_cast<size_t>(argc));
    bool differ = false;
    int within = 0;
    int pixels = 0;
    size_t at = 1;
    bool ok = true;
    for (; ok && at + 2 < args.size(); at++) {
        const std::string flag = args[at];
        if (flag == DIFFER) {
            differ = true;
        } else if ((flag == WITHIN || flag == PIXELS) && at + 3 < args.size()) {
            int& limit = flag == WITHIN ? within : pixels;
            const std::string value = args[++at];
            const auto [end, error] = std::from_chars(value.data(), value.data() + value.size(), limit);
            ok = error == std::errc() && end == value.data() + value.size() && limit >= 0;
        } else {
            ok = false;
        }
    }
    if (!ok || at + 2 != args.size()) {
        std::fprintf(stderr, "usage: %s [%s] [%s N] [%s N] A B\n", TEST, DIFFER, WITHIN, PIXELS);
        return 2;
    }
    const Surface a = load(args[at]);
    const Surface b = load(args[at + 1]);
    if (a == nullptr || b == nullptr) {
        return 2;
    }
    const bool equal = alike(*a, *b, within, pixels);
    std::fprintf(stderr, "%s: %s and %s %s\n", TEST, args[at], args[at + 1], equal ? "hold the same pixels" : "differ");
    return equal != differ ? 0 : 1;
}
