#include "project/mesh_bake.hpp"

#include <format>
#include <optional>
#include <system_error>
#include <toml++/toml.hpp>

#include "log/log.hpp"
#include "paths.hpp"
#include "project/demos.hpp"
#include "project/project.hpp"
#include "project/toml_file.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr std::string_view BUNDLE_SUFFIX = ".bundle";

// An import's mesh file, and the source it is made from.
struct Made {
    fs::path mesh, source;
};

// Whether `file` lies in an autana checkout, whose meshes its bake cache holds.
bool
in_checkout(const fs::path& file) {
    std::error_code error;
    for (fs::path folder = file.parent_path(); folder.has_relative_path(); folder = folder.parent_path()) {
        if (fs::exists(folder / "launcher" / "bakes.lock", error)) {
            return true;
        }
    }
    return false;
}

// What `import` makes; none for one of several variants, or that does not parse.
std::optional<Made>
made_by(const fs::path& import) {
    std::string why;
    const std::optional<toml::table> table = parse_file(import, &why);
    const auto name = table ? (*table)["output"]["name"].value<std::string>() : std::nullopt;
    const auto source = table ? (*table)["source"]["path"].value<std::string>() : std::nullopt;
    if (!name || !source) {
        return std::nullopt;
    }
    const fs::path folder = import.parent_path();
    return Made{.mesh = folder / from_utf8(*name + std::string(BUNDLE_SUFFIX)), .source = folder / from_utf8(*source)};
}

// Whether `made.mesh` is there and no older than `import` and its source.
bool
current(const Made& made, const fs::path& import) {
    std::error_code error;
    const fs::file_time_type written = fs::last_write_time(made.mesh, error);
    if (error) {
        return false;
    }
    const auto newer = [&written](const fs::path& file) {
        std::error_code missing;
        const fs::file_time_type at = fs::last_write_time(file, missing);
        return !missing && at > written;
    };
    return !newer(import) && !newer(made.source);
}

} // namespace

bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the scene, the checkout, then the log's folder.
make_meshes(const fs::path& scene, const fs::path& checkout, const fs::path& folder, std::string* why,
            const std::stop_token& stop) {
    for (const fs::path& import : scene_imports(scene)) {
        if (in_checkout(import) || !demos_around(import).empty()) {
            continue;
        }
        const std::optional<Made> made = made_by(import);
        if (!made || current(*made, import)) {
            continue;
        }
        log::info(std::format("importing {}", utf8(made->source.filename())));
        std::error_code error;
        fs::create_directories(folder, error);
        std::string failed;
        if (import_mesh(checkout, import, folder / "mesh_import.log", &failed, stop)) {
            continue;
        }
        if (!fs::exists(made->mesh, error)) {
            *why = failed;
            return false;
        }
        log::warn(std::format("{} is as it was last imported: {}", utf8(made->source.filename()), failed));
    }
    return true;
}

} // namespace loupe::project
