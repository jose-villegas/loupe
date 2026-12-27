// The least folder Packages takes for an autana, for the tests that add one.
#pragma once

#include <filesystem>

#include "checks.hpp"
#include "packages/packages.hpp"

namespace loupe::test {

// Makes `folder` an autana by its pack tool alone, an empty file.
inline std::filesystem::path
autana_folder(const std::filesystem::path& folder) {
    const std::filesystem::path tool = folder / std::filesystem::path(packages::PACK_TOOL);
    std::filesystem::create_directories(tool.parent_path());
    write_file(tool, "");
    return folder;
}

} // namespace loupe::test
