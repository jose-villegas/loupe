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

struct Options {
    bool differ = false;
    int within = 0; // levels a channel may be off by
    int pixels = 0; // pixels that may be off by more
};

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
alike(const SDL_Surface& a, const SDL_Surface& b, const Options& options) {
    if (a.w != b.w || a.h != b.h) {
        return false;
    }
    const auto close = [&options](uint8_t l, uint8_t r) { return std::abs(l - r) <= options.within; };
    int stray = 0;
    for (int y = 0; y < a.h; ++y) {
        const uint8_t* left = row(a, y);
        const uint8_t* right = row(b, y);
        for (int x = 0; x < a.w; ++x, left += RGB_BYTES, right += RGB_BYTES) {
            if (!std::equal(left, left + RGB_BYTES, right, close) && ++stray > options.pixels) {
                return false;
            }
        }
    }
    return true;
}

// `text` as a count of 0 or more; false for anything else.
bool
parse_count(const std::string& text, int* count) {
    const auto [end, error] = std::from_chars(text.data(), text.data() + text.size(), *count);
    return error == std::errc() && end == text.data() + text.size() && *count >= 0;
}

// The flags before A and B, which are the last two of `args`; false for a flag or a value that is none.
bool
parse(std::span<char*> args, Options* options) {
    if (args.size() < 3) {
        return false;
    }
    const std::span<char*> flags = args.subspan(1, args.size() - 3);
    for (size_t at = 0; at < flags.size(); at++) {
        const std::string flag = flags[at];
        if (flag == DIFFER) {
            options->differ = true;
            continue;
        }
        int* count = flag == WITHIN ? &options->within : flag == PIXELS ? &options->pixels : nullptr;
        at++;
        if (count == nullptr || at == flags.size() || !parse_count(flags[at], count)) {
            return false;
        }
    }
    return true;
}

} // namespace

int
main(int argc, char** argv) {
    const std::span<char*> args(argv, static_cast<size_t>(argc));
    Options options;
    if (!parse(args, &options)) {
        std::fprintf(stderr, "usage: %s [%s] [%s N] [%s N] A B\n", TEST, DIFFER, WITHIN, PIXELS);
        return 2;
    }
    const std::string left = args[args.size() - 2];
    const std::string right = args[args.size() - 1];
    const Surface a = load(left);
    const Surface b = load(right);
    if (a == nullptr || b == nullptr) {
        return 2;
    }
    const bool equal = alike(*a, *b, options);
    std::fprintf(stderr, "%s: %s and %s %s\n", TEST, left.c_str(), right.c_str(),
                 equal ? "hold the same pixels" : "differ");
    return equal != options.differ ? 0 : 1;
}
