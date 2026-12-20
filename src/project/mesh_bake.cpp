#include "project/mesh_bake.hpp"

#include <algorithm>
#include <format>
#include <optional>
#include <sstream>
#include <system_error>
#include <toml++/toml.hpp>
#include <vector>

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
// What an import's meshes were last made from, in its folder of the logs.
constexpr const char MADE_FROM[] = "made-from";
constexpr const char IMPORT_LOG[] = "mesh_import.log";

// An import's mesh files, one for each variant it has, and the files they are
// made from: itself, its source, and the materials and textures an .obj names.
struct Made {
    std::vector<fs::path> meshes, inputs;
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

// `name` as autana reads a material file: each byte a character, \ a /.
fs::path
texture_path(const std::string& name) {
    std::string text;
    for (const char c : name) {
        const auto byte = static_cast<unsigned char>(c);
        if (byte < 0x80) {
            text += c == '\\' ? '/' : c;
        } else {
            text += static_cast<char>(0xC0 | (byte >> 6));
            text += static_cast<char>(0x80 | (byte & 0x3F));
        }
    }
    return from_utf8(text);
}

// Adds what the .obj `source` is drawn with: the .mtl beside it, and the textures that names.
void
add_materials(const fs::path& source, std::vector<fs::path>& inputs) {
    const fs::path materials = fs::path(source).replace_extension(".mtl");
    inputs.push_back(materials);
    for (const std::string& line : read_lines(materials)) {
        std::istringstream words(line);
        std::string key;
        std::string name;
        if (words >> key >> name && (key == "map_Kd" || key == "map_d")) {
            inputs.push_back(source.parent_path() / texture_path(name));
        }
    }
}

// What `import` makes; none for one that does not parse, which the pack tool refuses.
std::optional<Made>
made_by(const fs::path& import) {
    std::string why;
    const std::optional<toml::table> table = parse_file(import, &why);
    const auto path = table ? (*table)["source"]["path"].value<std::string>() : std::nullopt;
    if (!path) {
        return std::nullopt;
    }
    const fs::path folder = import.parent_path();
    Made made;
    const auto add = [&](const std::optional<std::string>& name) {
        if (name) {
            made.meshes.push_back(folder / from_utf8(*name + std::string(BUNDLE_SUFFIX)));
        }
    };
    add((*table)["output"]["name"].value<std::string>());
    if (const toml::array* variants = (*table)["variants"].as_array()) {
        for (const toml::node& variant : *variants) {
            add(toml::node_view(variant)["name"].value<std::string>());
        }
    }
    const fs::path source = folder / from_utf8(*path);
    made.inputs = {import, source};
    if (lowered(utf8(source.extension())) == ".obj") {
        add_materials(source, made.inputs);
    }
    return made.meshes.empty() ? std::nullopt : std::optional(std::move(made));
}

bool
all_there(const std::vector<fs::path>& files) {
    return std::ranges::all_of(files, [](const fs::path& file) {
        std::error_code error;
        return fs::is_regular_file(file, error);
    });
}

// `file`'s time, in its file system's own count; 0 for none.
long long
written_at(const fs::path& file) {
    std::error_code error;
    const fs::file_time_type at = fs::last_write_time(file, error);
    return error ? 0 : static_cast<long long>(at.time_since_epoch().count());
}

// `inputs` as they stand, and the autana importing them: a line each, which
// changes with any of them, as when an older file is copied over a newer.
std::vector<std::string>
stand(const std::vector<fs::path>& inputs, const fs::path& checkout) {
    std::vector<std::string> lines = {utf8(checkout)};
    for (const fs::path& file : inputs) {
        std::error_code error;
        const auto size = fs::file_size(file, error);
        lines.push_back(std::format("{} {} {}", error ? 0 : size, written_at(file), utf8(file)));
    }
    return lines;
}

// Runs `checkout`'s importer on `import`, `kept` its folder of the logs. A mesh
// it was writing when it failed is removed: it may be half of one.
bool
run_importer(const fs::path& import, const Made& made, const fs::path& checkout, const fs::path& kept, std::string* why,
             const std::stop_token& stop) {
    std::error_code error;
    fs::create_directories(kept, error);
    std::vector<long long> before;
    before.reserve(made.meshes.size());
    for (const fs::path& mesh : made.meshes) {
        before.push_back(written_at(mesh));
    }
    if (import_mesh(checkout, import, kept / IMPORT_LOG, why, stop)) {
        return true;
    }
    for (size_t i = 0; i < before.size(); i++) {
        if (written_at(made.meshes[i]) != before[i]) {
            fs::remove(made.meshes[i], error);
        }
    }
    return false;
}

} // namespace

bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the scene, the checkout, then the logs' folder.
make_meshes(const fs::path& scene, const fs::path& checkout, const fs::path& folder, std::string* why,
            const std::stop_token& stop) {
    for (const fs::path& import : scene_imports(scene)) {
        if (in_checkout(import) || !demos_around(import).empty()) {
            continue;
        }
        const std::optional<Made> made = made_by(import);
        if (!made) {
            continue;
        }
        const fs::path kept = folder / path_tag(utf8(import));
        const std::vector<std::string> now = stand(made->inputs, checkout);
        if (all_there(made->meshes) && read_lines(kept / MADE_FROM) == now) {
            continue;
        }
        const std::string source = utf8(made->inputs[1].filename());
        log::info(std::format("importing {}", source));
        std::string failed;
        if (run_importer(import, *made, checkout, kept, &failed, stop)) {
            write_lines(kept / MADE_FROM, now);
        } else if (stop.stop_requested() || !all_there(made->meshes)) {
            *why = failed;
            return false;
        } else {
            log::warn(std::format("{} is as it was last imported: {}", source, failed));
        }
    }
    return true;
}

} // namespace loupe::project
