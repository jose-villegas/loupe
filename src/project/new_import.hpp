// What puts a source mesh in a scene: the .import.toml autana's importer reads,
// written beside a source that has none, and the scene object that draws it.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace loupe::project {

// `wanted` as a name autana takes: what it refuses becomes _, cut to leave room
// for a number after it; "object" for nothing.
std::string identifier_from(std::string_view wanted);

// Why autana's importer draws nothing of `source`, or cannot read it; empty
// when it can. An .obj needs its .mtl beside it and faces that name a material:
// without either the import fails, or makes a mesh of no triangles.
std::string import_refused(const std::filesystem::path& source);
// What the .obj `source` is drawn with: the .mtl beside it, and the textures
// that names, whether or not they are there; none for another source, which
// holds its own.
std::vector<std::filesystem::path> materials_of(const std::filesystem::path& source);
// The new import of `source`, beside it and named after it, numbered when that
// name is taken. None, with `why` set, when import_refused() says why, or it
// cannot be written.
std::optional<std::filesystem::path> create_import(const std::filesystem::path& source, std::string* why);

// The lines of a scene object `name` that draws the mesh of `import`, its first
// variant when it has any, in a scene in `folder`.
std::vector<std::string> mesh_object(const std::string& name, const std::filesystem::path& import,
                                     const std::filesystem::path& folder);

} // namespace loupe::project
