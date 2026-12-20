// The meshes a project's own imports make. autana's pack tool takes those of
// its demos and checkouts from its bake cache, and any other from beside its
// import, where its importer puts it: Loupe runs that importer first.
#pragma once

#include <filesystem>
#include <stop_token>
#include <string>

namespace loupe::project {

// Makes the meshes of each import `scene` draws that lies outside the demos
// and any autana checkout, with `checkout`'s importer, unless they were last
// made from the same files by the same autana. Its log, and what they were
// made from, are kept in `folder`, in a folder for each import. False, with
// `why` set, when one cannot be made and none is there from before. A request
// on `stop` ends it.
bool make_meshes(const std::filesystem::path& scene, const std::filesystem::path& checkout,
                 const std::filesystem::path& folder, std::string* why, const std::stop_token& stop = {});

} // namespace loupe::project
