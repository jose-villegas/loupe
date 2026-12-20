// The meshes a project's own imports make. autana's pack tool takes those of
// its demos and checkouts from its bake cache, and any other from beside its
// import, where its importer puts it: Loupe runs that importer first.
#pragma once

#include <filesystem>
#include <stop_token>
#include <string>

namespace loupe::project {

// Makes each mesh `scene` draws of an import outside the demos and any autana
// checkout, with `checkout`'s importer, unless it is the one last made from the
// same files by the same autana. One that cannot be made leaves the last as it
// was. `folder` keeps, for each mesh, its log and what it was made from. False,
// with `why` set, when one cannot be made and none is there from before, when a
// baked one is missing, or when two imports would write the same one. A request
// on `stop` ends it.
bool make_meshes(const std::filesystem::path& scene, const std::filesystem::path& checkout,
                 const std::filesystem::path& folder, std::string* why, const std::stop_token& stop = {});

} // namespace loupe::project
