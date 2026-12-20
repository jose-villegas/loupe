#include "project/authoring.hpp"

#include <algorithm>
#include <array>
#include <format>
#include <system_error>

#include "pack.hpp"
#include "paths.hpp"
#include "project/project.hpp"
#include "project/toml_file.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// The most bytes a pack's name field holds, autana's NAME_BYTES less its terminator.
constexpr size_t IDENTIFIER_MAX = 31;
// What Windows refuses in a file's name, beside control characters.
constexpr std::string_view NAME_REFUSED = "<>:\"/\\|?*";
constexpr unsigned char FIRST_PRINTED = 0x20;

bool
is_letter(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_';
}

bool
is_digit(char c) {
    return c >= '0' && c <= '9';
}

// Adds `row`'s components to it; whether one of them draws a mesh.
bool
read_components(const toml::table& object, OutlineRow& row) {
    bool draws = false;
    for (const auto& [key, value] : object) {
        if (!value.is_table()) {
            continue;
        }
        row.kind += (row.kind.empty() ? "" : ", ") + std::string(key.str());
        draws |= key.str() == "mesh_renderer" || key.str() == "skinned_renderer";
    }
    return draws;
}

constexpr std::array<std::string_view, 22> DEVICES = {"con",  "prn",  "aux",  "nul",  "com1", "com2", "com3", "com4",
                                                      "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3",
                                                      "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"};

// Why autana takes no `name` for `what`; empty when it does.
std::string
identifier_refused(std::string_view name, std::string_view what) {
    return is_identifier(name) ? std::string()
                               : std::format("\"{}\" cannot name {}: use letters, digits and _, not starting with a "
                                             "digit, at most {} characters",
                                             name, what, IDENTIFIER_MAX);
}

} // namespace

bool
is_identifier(std::string_view name) {
    return !name.empty() && name.size() <= IDENTIFIER_MAX && !is_digit(name.front())
           && std::ranges::all_of(name, [](char c) { return is_letter(c) || is_digit(c); });
}

std::string
scene_name_refused(std::string_view name) {
    const std::string refused = identifier_refused(name, "a scene");
    return refused.empty() ? folder_name_refused(name) : refused; // its file's name too
}

std::string
object_name_refused(std::string_view name) {
    return identifier_refused(name, "an object");
}

std::string
folder_name_refused(std::string_view name) {
    if (name.empty()) {
        return "Give it a name";
    }
    const bool refused = std::ranges::any_of(name, [](char c) {
        return static_cast<unsigned char>(c) < FIRST_PRINTED || NAME_REFUSED.find(c) != std::string_view::npos;
    });
    if (refused) {
        return std::format("A name cannot hold any of {}", NAME_REFUSED);
    }
    if (name.front() == ' ' || name.front() == '.' || name.back() == ' ' || name.back() == '.') {
        return "A name cannot start or end with a dot or a space";
    }
    // Windows opens the device, whatever ending the name has.
    if (std::ranges::find(DEVICES, lowered(name.substr(0, name.find('.')))) != DEVICES.end()) {
        return std::format("{} is the name of a device on Windows", name);
    }
    return "";
}

std::string
free_name(const fs::path& folder, const std::string& name, std::string_view suffix) {
    std::string free = name;
    std::error_code error;
    for (int i = 2; fs::exists(folder / from_utf8(free + std::string(suffix)), error); i++) {
        free = std::format("{}_{}", name, i);
    }
    return free;
}

std::optional<fs::path>
create_project(const fs::path& folder, const std::string& name, std::string* why) {
    std::error_code error;
    const fs::path root = fs::absolute(folder, error).lexically_normal();
    fs::path file = root / PROJECT_FILE;
    if (error || (fs::exists(root, error) && !fs::is_directory(root, error))) {
        *why = std::format("{} is no folder", utf8(root));
        return std::nullopt;
    }
    if (fs::exists(file, error)) {
        *why = std::format("{} already holds a project: open it, or pick another name", utf8(root));
        return std::nullopt;
    }
    const Project project{.file = file, .name = name, .roots = {root}, .autana = {}};
    if (!write_project(project, file, why)) {
        return std::nullopt;
    }
    return file;
}

std::optional<fs::path>
create_scene(const fs::path& folder, const std::string& name, std::string* why) {
    if (*why = scene_name_refused(name); !why->empty()) {
        return std::nullopt;
    }
    fs::path file = folder / (name + std::string(SCENE_SUFFIX));
    std::error_code error;
    if (fs::exists(file, error)) {
        *why = std::format("{} is there already", utf8(file));
        return std::nullopt;
    }
    if (!write_lines(file, {
                               "[[objects]]",
                               "name = \"camera\"",
                               "position = [0.0, 1.0, 5.0]",
                               "rotation = [-8.0, 0.0, 0.0]",
                               "",
                               "[objects.camera]",
                               "half_fov_short_tan = 0.5",
                               "near_z = 0.05",
                               "background = 0x9CC0E6",
                           })) {
        *why = std::format("cannot write {}", utf8(file));
        return std::nullopt;
    }
    return file;
}

std::optional<Outline>
read_outline(const fs::path& scene, std::string* why) {
    const std::optional<toml::table> table = parse_file(scene, why);
    if (!table) {
        return std::nullopt;
    }
    Outline outline;
    const toml::array* objects = (*table)["objects"].as_array();
    for (size_t i = 0; objects != nullptr && i < objects->size(); i++) {
        if (const toml::table* object = (*objects)[i].as_table()) {
            OutlineRow row{.name = (*object)["name"].value_or(std::string()),
                           .parent = (*object)["parent"].value_or(std::string()),
                           .kind = {}};
            outline.draws |= read_components(*object, row);
            outline.objects.push_back(std::move(row));
        }
    }
    return outline;
}

std::string
baked_object(const fs::path& scene) {
    std::string unread;
    const std::optional<toml::table> table = parse_file(scene, &unread);
    const toml::array* objects = table ? (*table)["objects"].as_array() : nullptr;
    for (size_t i = 0; objects != nullptr && i < objects->size(); i++) {
        if ((*objects)[i].at_path("mesh_renderer.bake").value_or(false)) {
            return (*objects)[i].at_path("name").value_or(std::string());
        }
    }
    return "";
}

} // namespace loupe::project
