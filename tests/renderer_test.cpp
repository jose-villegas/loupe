// The loader must reject incompatible tables before dispatching any calls.
#include "engine/autana.hpp"
#include "engine/frames.hpp"
#include "engine/renderer.hpp"
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "scratch.hpp"

#include <cstdio>
#include <fstream>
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
    const loupe::Scratch settings;
    const loupe::packages::RendererTrust trust{.config = settings.path()};
    if (!trust.add(root)) {
        return false;
    }
    const auto built = loupe::Frames::build(trust, scene, root, &why);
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

bool
untrusted_parent() {
    const loupe::Scratch root;
    const auto parent = root.path() / "parent";
    const auto folder = parent / "autana";
    std::filesystem::create_directories(folder);
    const loupe::packages::RendererTrust trust{.config = root.path()};
    loupe::packages::Copy submodule;
    submodule.folder = folder;
    submodule.tree = loupe::packages::Tree::Clean;
    submodule.superproject = parent;
    std::string said;
    const auto scratch = root.path() / "refresh";
    return trust.add(folder) && !loupe::packages::refresh(trust, submodule, scratch, &said)
           && said.find("parent is not trusted") != std::string::npos && !std::filesystem::exists(scratch);
}

bool
missing_target() {
    const loupe::Scratch root;
    const auto source = root.path() / "launcher/tools/render";
    std::error_code error;
    if (root.path().empty() || !std::filesystem::create_directories(source, error)) {
        return false;
    }
    std::ofstream(source / "CMakeLists.txt") << "project(autana_render_host LANGUAGES C)\n";
    return loupe::packages::renderer_error(root.path()).find("update autana") != std::string::npos;
}

bool
no_compiler(const std::filesystem::path& checkout, const std::filesystem::path& cache) {
    std::string why;
    const loupe::Scratch settings;
    const loupe::packages::RendererTrust trust{.config = settings.path()};
    if (trust.contains(checkout) || !trust.add(checkout) || !trust.contains(checkout)
        || loupe::packages::RendererTrust{.config = cache}.contains(checkout)
        || loupe::packages::prepare_renderer(trust, checkout, cache, &why, {})) {
        return false;
    }
    std::fprintf(stderr, "%s\n", why.c_str());
    return why.find("a compiler toolchain") != std::string::npos;
}

int
check_table() {
    std::string why;
    const auto bundled = loupe::bundled_renderer(&why);
    if (!bundled) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return 1;
    }
    render_library_t table = loupe::any_engine();
    const auto refused = [&table](const char* reason) {
        const auto error = loupe::incompatibility(table);
        return error.find("not compatible with this Loupe version") != std::string::npos
               && error.find(reason) != std::string::npos;
    };
    ++table.interface_number;
    if (!refused("update Loupe")) {
        return 1;
    }
    table.interface_number -= 2;
    if (!refused("update autana")) {
        return 1;
    }
    ++table.interface_number;
    --table.table_bytes;
    if (!refused("layout")) {
        return 1;
    }
    ++table.table_bytes;
    std::string changed = table.exports;
    changed.replace(changed.find("director_play("), 13, "director_pause");
    changed.replace(changed.rfind("director_pause("), 14, "director_play");
    table.exports = changed.c_str();
    if (!refused("signature")) {
        return 1;
    }
    table = loupe::any_engine();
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

} // namespace

int
main(int argc, char** argv) {
    if (argc == 2) {
        std::string why;
        const auto swapped = loupe::load_renderer(argv[1], "swapped", &why);
        std::fprintf(stderr, "%s\n", why.c_str());
        return !swapped && why.find("signature") != std::string::npos ? 0 : 1;
    }
    if (argc >= 4) {
        return checkout(argv[1], argv[2], argv[3], argc == 5 ? argv[4] : argv[2]) ? 0 : 1;
    }
    if (argc == 3) {
        return no_compiler(argv[1], argv[2]) ? 0 : 1;
    }
    return missing_target() && untrusted_parent() ? check_table() : 1;
}
