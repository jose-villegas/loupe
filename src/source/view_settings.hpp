// What Loupe keeps about a source file it has shown, which the file itself
// does not say: which way is up, and where its images were found.
#pragma once

#include <array>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>

#include "engine/pose.hpp"
#include "source/source_mesh.hpp"

namespace loupe::source {

// The axis of the file that points up in the view.
enum class Up : uint8_t { PlusY, MinusY, PlusZ, MinusZ, PlusX, MinusX };
inline constexpr std::array<const char*, 6> UP_NAMES = {"+Y", "-Y", "+Z", "-Z", "+X", "-X"};

struct ViewSettings {
    Up up = Up::PlusY;
    std::filesystem::path textures; // the folder its images were located in; empty for beside it
};

// A scene's switches, which older versions kept in the same file.
struct SceneSwitches {
    bool textured = true, marks = true, origin = false;
};

// `file`'s in <config>/sources.json; the defaults when it has none.
ViewSettings view_settings(const std::filesystem::path& config, const std::filesystem::path& file);
SceneSwitches older_switches(const std::filesystem::path& config, const std::filesystem::path& scene);
// Keeps `settings` for `file`; false, with `why` set, when it cannot be written.
bool keep_view_settings(const std::filesystem::path& config, const std::filesystem::path& file,
                        const ViewSettings& settings, std::string* why);

// The turn that stands a file with `up` upright, +Y up.
mat4f_t upright(Up up);

// Points each image of `mesh` that is not there at the file of its name, the
// case ignored, under `folder`; how many it found.
int locate_images(SourceMesh& mesh, const std::filesystem::path& folder);
// read_source(), and the images it misses sought under `textures`, when one is named.
std::optional<SourceMesh> read_located(const std::filesystem::path& file, const std::filesystem::path& textures,
                                       std::string* why, const std::stop_token& stop = {});

} // namespace loupe::source
