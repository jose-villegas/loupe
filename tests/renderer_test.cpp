// The loader must reject incompatible tables before dispatching any calls.
#include "engine/autana.hpp"
#include "engine/frames.hpp"
#include "engine/renderer.hpp"
#include "packages/render_build.hpp"
#include "scratch.hpp"

#include <cstdio>
#include <vector>

namespace {

bool
checkout(const std::filesystem::path& root, const std::filesystem::path& scene, const std::string& output,
         const std::filesystem::path& original) {
    std::string why;
    loupe::Options options;
    options.scene = scene;
    options.out_bmp = output;
    options.render.textured = "atrium_fitted_full";
    if (scene != original && (loupe::Frames::open(options, &why) || why.find("autana version") == std::string::npos)) {
        return false;
    }
    why.clear();
    const auto built = loupe::Frames::build(scene, root, &why);
    auto frames = built ? loupe::Frames::open(options, *built, &why) : nullptr;
    if (!frames || !frames->step(frames->dt_ms()) || !frames->close()) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return false;
    }
    options.scene = original;
    options.out_bmp += ".bundled.bmp";
    auto again = loupe::Frames::open(options, &why);
    return again && again->step(again->dt_ms()) && again->close();
}

} // namespace

int
main(int argc, char** argv) {
    if (argc >= 4) {
        return checkout(argv[1], argv[2], argv[3], argc == 5 ? argv[4] : argv[2]) ? 0 : 1;
    }
    if (argc == 3) {
        std::string why;
        const loupe::Scratch settings;
        if (loupe::packages::trusted(argv[1], settings.path()) || !loupe::packages::trust(argv[1], settings.path())
            || !loupe::packages::trusted(argv[1], settings.path()) || loupe::packages::trusted(argv[1], argv[2])
            || loupe::packages::prepare_renderer(argv[1], argv[2], &why, {})) {
            return 1;
        }
        std::fprintf(stderr, "%s\n", why.c_str());
        return why.find("no compiler") != std::string::npos ? 0 : 1;
    }
    std::string why;
    const auto bundled = loupe::bundled_renderer(&why);
    if (!bundled) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return 1;
    }
    render_library_t table = loupe::engine();
    const auto refused = [&table](const char* reason) {
        const auto error = loupe::incompatibility(table);
        return error.find("not compatible with this Loupe version") != std::string::npos
               && error.find(reason) != std::string::npos;
    };
    ++table.interface_number;
    if (!refused("update Loupe")) {
        return 1;
    }
    --table.interface_number;
    std::vector<size_t> layout(std::begin(render_layout), std::end(render_layout));
    table.layout = layout.data();
    ++layout.front();
    if (!refused("layout")) {
        return 1;
    }
    --layout.front();
    ++layout.back();
    return refused("layout") ? 0 : 1;
}
