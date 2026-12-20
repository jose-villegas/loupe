// The start panel's library, and the samples in the folder they install to:
// a recent list that keeps the last RECENT_KEPT scenes opened, most
// recent first, each once, without the files gone since; none without a config
// folder; and recent projects kept the same way.
#include <cstdio>
#include <filesystem>
#include <format>
#include <fstream>
#include <optional>
#include <string>
#include <vector>

#include "checks.hpp"
#include "library.hpp"

namespace fs = std::filesystem;

namespace {

constexpr const char TEST[] = "library_test";

void
touch(const fs::path& file) {
    fs::create_directories(file.parent_path());
    std::ofstream(file, std::ios::binary).put('\0');
}

constexpr loupe::test::Checks check{TEST};

} // namespace

int
main(int argc, char** argv) {
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT_DIR\n", TEST);
        return 2;
    }
    const fs::path out = fs::absolute(argv[1]);
    fs::remove_all(out);
    const loupe::Folders folders = {.exe_dir = out / "bin", .config = out / "config"};
    const fs::path first = loupe::samples_dir(folders) / "a.apak";
    const fs::path second = loupe::samples_dir(folders) / "b.apak";
    touch(second);
    touch(first);

    // One more scene than the list keeps, opened in order, then the first two again.
    std::vector<fs::path> scenes;
    for (size_t i = 0; i <= loupe::RECENT_KEPT; i++) {
        scenes.push_back(out / "scenes" / std::format("s{}.apak", i));
        touch(scenes.back());
    }
    bool ok = true;
    for (const fs::path& scene : scenes) {
        ok &= loupe::remember(folders, scene);
    }
    ok &= loupe::remember(folders, scenes[1]);
    ok &= loupe::remember(folders, out / "scenes" / ".." / "scenes" / "s2.apak");
    fs::remove(scenes[3]);

    const loupe::Library found = loupe::library(folders);
    // The ready-made pack of a scene file: its own, or its folder's NAME.pack.toml's, when installed.
    const auto sample = [&](const std::string& scene, const fs::path& pack, const std::string& id) {
        const std::optional<loupe::ScenePack> made = loupe::sample_for(folders, out / scene, "test-pin");
        return made && fs::equivalent(loupe::pack_file(*made), pack) && made->id == id;
    };
    touch(out / "herds" / "b.pack.toml");
    ok &= check(sample("elsewhere/a.scene.toml", first, "a"), "a scene's own pack");
    ok &= check(sample("herds/b.scene.toml", second, "b"), "a folder pack's scene of its name");
    ok &= check(sample("herds/c.scene.toml", second, "b/c"), "another scene of the folder pack");
    ok &= check(!loupe::sample_for(folders, out / "c.scene.toml", "test-pin"), "none when none is installed");
    ok &= check(!loupe::sample_for(folders, out / "notes.txt", "test-pin"), "none for a file that is no scene");
    const fs::path firmware = loupe::firmware_dir(folders);
    touch(firmware / "c.apak");
    touch(firmware / "a.apak");
    std::ofstream(firmware / "built-for") << "test-pin";
    ok &= check(sample("c.scene.toml", firmware / "c.apak", "c"), "reuse a matching firmware pack");
    ok &= check(sample("a.scene.toml", first, "a"), "installed samples take priority");
    touch(firmware / "sponza.apak");
    ok &= check(!loupe::sample_for(folders, out / "capybara_sponza/sponza.scene.toml", "test-pin"),
                "plain Sponza cannot substitute for the walk");
    const auto walk = loupe::samples_dir(folders) / "capybara_sponza/sponza.apak";
    touch(walk);
    ok &= check(sample("capybara_sponza/sponza.scene.toml", walk, "sponza"), "the walk uses its own pack");
    ok &= check(sample("capybara_sponza/./sponza.scene.toml", walk, "sponza"), "dot segments keep the walk pack");
    ok &= check(!loupe::sample_for(folders, out / "c.scene.toml", "other-pin"), "ignore another pin's pack");
    // s2, s1, then s10 down to s4: s0 fell off the end, s3 is gone, and s1 and s2 moved up.
    std::vector<fs::path> expected = {scenes[2], scenes[1]};
    for (size_t i = loupe::RECENT_KEPT; i >= 4; i--) {
        expected.push_back(scenes[i]);
    }
    ok &= check(found.recent == expected, "recent, most recent first, each once, without the gone");
    // Without a config folder, nothing is remembered, and nothing lands in the working directory.
    const loupe::Folders none = {.exe_dir = folders.exe_dir, .config = {}};
    ok &= check(!loupe::remember(none, scenes[1]) && loupe::library(none).recent.empty(), "no config folder");

    // Projects are kept the same way, in a list of their own.
    const fs::path project_a = out / "pa" / "loupe.project.toml";
    const fs::path project_b = out / "pb" / "loupe.project.toml";
    touch(project_a);
    touch(project_b);
    loupe::test::write_file(project_a, "name = \"first\"\nroots = [\".\"]\n");
    ok &= loupe::remember_project(folders, project_a);
    ok &= loupe::remember_project(folders, project_b);
    ok &= loupe::remember_project(folders, project_a);
    const loupe::Library with_projects = loupe::library(folders);
    ok &= check(with_projects.projects.size() == 2 && with_projects.projects[0].file == project_a
                    && with_projects.projects[0].name == "first" && with_projects.projects[1].file == project_b
                    && with_projects.projects[1].name == "pb" && with_projects.recent == expected,
                "recent projects, most recent first, by name (their folder's when unread), apart from the scenes");
    return ok ? 0 : 1;
}
