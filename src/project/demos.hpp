// autana's demo scenes as a project of a person's own: copied out of the
// archive Loupe carries (packages::bundled_demos()) into a folder they pick,
// with a loupe.project.toml that names no autana, so its tools are the bundled
// ones. The copy lists what it was made of, so a later Loupe refreshes one
// nobody edited and leaves an edited one alone.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <map>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

namespace loupe::project {

// The file in a copy listing what it was made of: the autana commit, then a
// "SHA-256  path" line per file, the path under the copy with forward slashes.
inline constexpr std::string_view DEMOS_FILE = ".loupe-demos";
// The folder a copy is offered as, and the name of its project.
inline constexpr std::string_view DEMOS_NAME = "Autana demos";
inline constexpr char WALK_FOLDER[] = "capybara_sponza";

// A copy as DEMOS_FILE lists it: its autana commit, and each file's SHA-256 by path.
struct DemoCopy {
    std::string commit;
    std::map<std::string, std::string, std::less<>> files;
};

// The copy in `folder` as its DEMOS_FILE lists it; none for a folder that is no copy.
std::optional<DemoCopy> read_demos(const std::filesystem::path& folder);
// The files of `folder` that are not as `copy` lists them: changed, removed or
// added, by path. By content alone, so a file edited and put back is none.
std::vector<std::string> edited_files(const std::filesystem::path& folder, const DemoCopy& copy);
// Makes `folder` a copy of the demos this Loupe carries, whole or not at all.
// False, with `why` set and `folder` as it was, when it holds anything or the
// copy fails. A request on `stop` ends it, and it counts as failed.
bool copy_demos(const std::filesystem::path& folder, std::string* why, const std::stop_token& stop = {});

// What became of a copy as it opens: the demos this Loupe carries already;
// replaced by them; left as it was for the edits in it; or left as it was
// because it could not be replaced.
enum class DemoRefresh : uint8_t { Current, Refreshed, Edited, Failed };
// DemoRefresh's names, in its order, for the log and a test to read.
constexpr std::array<const char*, 4> DEMO_REFRESH_NAMES = {"current", "refreshed", "edited", "failed"};
static_assert(DEMO_REFRESH_NAMES.size() == static_cast<size_t>(DemoRefresh::Failed) + 1, "a name for each DemoRefresh");

struct DemosOpened {
    DemoRefresh refresh = DemoRefresh::Current;
    std::string commit;              // the autana the copy was made from
    std::vector<std::string> edited; // Edited's files
    std::string why;                 // Failed's reason
};

// Brings the copy `folder` up to the demos this Loupe carries when they differ
// and nobody edited it. The new one is made beside it, then takes its place by
// rename, and the old one goes last: one that cannot be moved, such as a folder
// another program holds, stays.
DemosOpened refresh_demos(const std::filesystem::path& folder, const std::stop_token& stop = {});

// The copy `file` lies in, the nearest folder above it holding DEMOS_FILE; empty when it is in none.
std::filesystem::path demos_around(const std::filesystem::path& file);
// Whether `file` lies in a copy of the demos and did not come with it.
bool added_to_demos(const std::filesystem::path& file);
// `folder`, or the first of "FOLDER (2)", "FOLDER (3)"... where nothing is.
std::filesystem::path free_folder(const std::filesystem::path& folder);
// Whether `scene`, a demo's .scene.toml, is as this Loupe carries it: its
// folder holds the files of the demo of that folder's name, byte for byte. A
// walk also checks the neighbouring Sponza folder it imports its atrium from.
bool as_shipped(const std::filesystem::path& scene, const std::stop_token& stop = {});

} // namespace loupe::project
