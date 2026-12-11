// The pack a scene file's scene goes in, as the checkout's build_pack.py
// --pack-of says: sponza is its own pack; herd, in a folder whose
// capybara.pack.toml makes it one pack, goes in capybara; a scene id no pack
// holds is refused, naming it.
//
//   pack_test AUTANA_CHECKOUT SCRATCH
#include <cstdio>
#include <filesystem>
#include <optional>
#include <string>

#include "checks.hpp"
#include "tools.hpp"

namespace {

constexpr const char TEST[] = "pack_test";
constexpr loupe::test::Checks check{TEST};

} // namespace

int
main(int argc, char** argv) {
    if (argc != 3) {
        std::fprintf(stderr, "usage: %s AUTANA_CHECKOUT SCRATCH\n", TEST);
        return 2;
    }
    const std::filesystem::path checkout = argv[1];
    const std::filesystem::path scratch = argv[2];
    std::filesystem::create_directories(scratch);
    const std::filesystem::path demo = checkout / "launcher" / "demo";
    const auto build = [&](const std::filesystem::path& scene) {
        return loupe::PackBuild{.checkout = checkout, .scene = scene, .folder = scratch};
    };
    std::string why;
    const std::optional<std::string> sponza =
        loupe::pack_of(build(demo / "sponza" / "sponza.scene.toml"), "sponza", &why);
    bool ok = check(sponza == "sponza", "a scene that is its own pack");
    const std::optional<std::string> herd = loupe::pack_of(build(demo / "capybara" / "herd.scene.toml"), "herd", &why);
    ok &= check(herd == "capybara", "a scene in its folder's pack");
    ok &= check(!loupe::pack_of(build(demo / "capybara" / "herd.scene.toml"), "no_such_scene", &why)
                    && why.find("no_such_scene") != std::string::npos,
                "an id no pack holds is refused, naming it");
    return ok ? 0 : 1;
}
