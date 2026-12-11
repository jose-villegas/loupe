// The pack build_pack.py wrote for a scene: the scene's own <id>.apak, or,
// when a folder's NAME.pack.toml puts the scene in that folder's pack, the one
// pack written, the scene loaded from it as NAME/<id>; a folder holding
// neither, or more than one other pack, is refused, naming the scene.
#include <filesystem>
#include <optional>
#include <string>

#include "checks.hpp"
#include "pack.hpp"

namespace {

constexpr const char TEST[] = "pack_test";
constexpr loupe::test::Checks check{TEST};

// A folder under `root` holding a pack file for each of `names`.
std::filesystem::path
folder_of(const std::filesystem::path& root, const std::string& folder, std::initializer_list<const char*> names) {
    const std::filesystem::path made = root / folder;
    std::filesystem::remove_all(made);
    std::filesystem::create_directories(made);
    for (const char* name : names) {
        loupe::test::write_file(made / (std::string(name) + std::string(loupe::PACK_SUFFIX)), "pack");
    }
    return made;
}

} // namespace

int
main() {
    const std::filesystem::path root = std::filesystem::temp_directory_path() / "loupe_pack_test";
    std::string why;
    const std::optional<loupe::ScenePack> own = loupe::built_into(folder_of(root, "own", {"sponza"}), "sponza", &why);
    bool ok = check(own && own->name == "sponza" && own->id == "sponza"
                        && loupe::pack_file(*own) == root / "own" / "sponza.apak",
                    "a scene that is its own pack loads by its id");
    const std::optional<loupe::ScenePack> shared =
        loupe::built_into(folder_of(root, "shared", {"capybara"}), "herd", &why);
    ok &= check(shared && shared->name == "capybara" && shared->id == "capybara/herd"
                    && loupe::pack_file(*shared) == root / "shared" / "capybara.apak",
                "a scene in a folder pack loads from it as NAME/<id>");
    ok &= check(!loupe::built_into(folder_of(root, "two", {"a", "b"}), "herd", &why)
                    && why.find("herd") != std::string::npos,
                "two other packs are refused, naming the scene");
    ok &= check(!loupe::built_into(folder_of(root, "none", {}), "herd", &why), "no pack is refused");
    std::filesystem::remove_all(root);
    return ok ? 0 : 1;
}
