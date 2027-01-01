// tests/moved's scene in a folder a test may write.
#pragma once

#include <filesystem>
#include <string>

#include "checks.hpp"

namespace loupe::test {

// `argv` is a test's: tests/moved, a folder to copy it over and autana's demo
// folder, in which the copy's meshes are named, as their bakes are locked
// there. The copy's scene file.
inline std::string
copy_moved(char** argv) {
    const std::filesystem::path from = argv[1], to = argv[2], demo = argv[3];
    constexpr const char NAMED[] = "../../third_party/autana/launcher/demo";
    remove_tree(to);
    std::filesystem::create_directories(to);
    std::filesystem::copy(from, to, std::filesystem::copy_options::recursive);
    const std::filesystem::path scene = to / "moved.scene.toml";
    std::string text = read_file(scene);
    for (size_t at = text.find(NAMED); at != std::string::npos; at = text.find(NAMED, at)) {
        text.replace(at, sizeof(NAMED) - 1, demo.generic_string());
    }
    write_file(scene, text);
    return scene.string();
}

} // namespace loupe::test
