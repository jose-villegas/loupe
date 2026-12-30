// What a project starts from: a new project's file, a new scene with a camera
// and nothing else, and what such a scene holds. autana's pack tool refuses a
// scene that draws no mesh, so Loupe reads one itself until it has a mesh.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace loupe::project {

// The scene a new project starts with, by its name without .scene.toml.
inline constexpr std::string_view FIRST_SCENE = "main";

// Whether autana takes `name` for a scene or an object: ASCII letters, digits
// and _, not starting with a digit, at most 31 bytes.
bool is_identifier(std::string_view name);
// Why `name` cannot name a scene, or an object in one; empty when it can.
std::string scene_name_refused(std::string_view name);
std::string object_name_refused(std::string_view name);
// Why `name` cannot name a file or folder on Windows or Linux; empty when it can.
std::string folder_name_refused(std::string_view name);

// `name`, numbered while `folder` holds a file or a folder of that name and
// `suffix`: what a new one is called until it is given a name.
std::string free_name(const std::filesystem::path& folder, const std::string& name, std::string_view suffix);

// A new project in `folder`, made when missing, which is its one root: the
// loupe.project.toml written. A folder that holds assets already keeps them.
// None, with `why` set and nothing written over, when it holds a project or
// cannot be written.
std::optional<std::filesystem::path> create_project(const std::filesystem::path& folder, const std::string& name,
                                                    std::string* why);
// The new scene `name`.scene.toml in `folder`, holding one camera. None, with
// `why` set, for a name autana refuses, a file already there, or one that
// cannot be written.
std::optional<std::filesystem::path> create_scene(const std::filesystem::path& folder, const std::string& name,
                                                  std::string* why);

// One object of a scene file: its name, its parent's, empty for none, and its
// components in the file's order.
struct OutlineRow {
    std::string name, parent;
    std::vector<std::string> components;
};

// A scene file's objects, and whether any draws a mesh.
struct Outline {
    std::vector<OutlineRow> objects;
    bool draws = false;
};

// The first object of `scene` whose lighting is baked, into meshes named after
// the scene and the object; empty for none, or a scene that does not parse.
std::string baked_object(const std::filesystem::path& scene);

// `scene`'s outline, read without autana's tools; none, with `why` set, when it does not parse.
std::optional<Outline> read_outline(const std::filesystem::path& scene, std::string* why);

} // namespace loupe::project
