// What puts a source mesh in a scene: the .import.toml autana's importer reads,
// written beside a source that has none, and the scene object that draws it.
#pragma once

#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

namespace loupe::project {

// `wanted` as a name autana takes: what it refuses becomes _, cut to leave room
// for a number after it; "object" for nothing.
std::string identifier_from(std::string_view wanted);

// Why autana's importer cannot take `source`, told from the files there: a kind
// it does not read, one that is not there, or an .obj without its .mtl beside
// it. Empty when it can.
std::string import_lacks(const std::filesystem::path& source);
// import_lacks(), or why an .obj draws nothing: no face of it names a material.
// Reads the .obj to the first that does, unless a request on `stop` ends it.
std::string import_refused(const std::filesystem::path& source, const std::stop_token& stop = {});
// What the .obj `source` is drawn with: the .mtl beside it, and the textures
// that names, whether or not they are there; none for another source, which
// holds its own.
std::vector<std::filesystem::path> materials_of(const std::filesystem::path& source);
// The imports in `folder`, sorted.
std::vector<std::filesystem::path> imports_in(const std::filesystem::path& folder);
// The source `import` names; none for a file that does not parse, or names none.
std::optional<std::filesystem::path> source_of(const std::filesystem::path& import);
// The names of the variants `import` gives, in its file's order: none for an
// import of none. None, with `why` set, for a file that does not parse.
std::optional<std::vector<std::string>> variant_names(const std::filesystem::path& import, std::string* why);
// The meshes `import` makes, as its file names them: its variants, or its one
// output; none for a file that does not parse.
std::vector<std::string> mesh_names(const std::filesystem::path& import);
// The import of `source` beside it, made when there is none: named after it,
// numbered when that names another import or a mesh of one. None, with `why`
// set, when import_refused() says why, it cannot be written, or `stop` was asked.
std::optional<std::filesystem::path> create_import(const std::filesystem::path& source, std::string* why,
                                                   const std::stop_token& stop = {});

// The lines of a scene object `name` that draws the mesh of `import`, its first
// variant when it has any, in a scene in `folder`.
std::vector<std::string> mesh_object(const std::string& name, const std::filesystem::path& import,
                                     const std::filesystem::path& folder);

} // namespace loupe::project
