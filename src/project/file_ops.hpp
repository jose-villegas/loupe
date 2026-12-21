// What the Project panel does to a project's files: a folder made, a file or
// folder renamed in place, and one moved to the system's trash, from where it
// can be restored. Nothing here writes over or erases a file.
#pragma once

#include <filesystem>
#include <optional>
#include <string>

namespace loupe::project {

// `file`'s ending a rename keeps, as its kind is read from it: .scene.toml and
// the like whole, else its last extension.
std::string kept_suffix(const std::filesystem::path& file);
// `path` as a file:// URL, each byte a URL may not hold percent-encoded.
std::string file_url(const std::filesystem::path& path);

// The new folder `name` in `parent`; none, with `why` set, for a name no
// folder can have, one already there, or one that cannot be made.
std::optional<std::filesystem::path> make_folder(const std::filesystem::path& parent, const std::string& name,
                                                 std::string* why);
// Moves `path`, a folder with all in it, to the Recycle Bin on Windows and the
// desktop's trash on Linux; false, with `why` set, when it stays where it is.
bool move_to_trash(const std::filesystem::path& path, std::string* why);
// `path` renamed to `name` in its own folder, a file's kept_suffix() put after
// it: its new path. None, with `why` set and nothing changed, for a name it
// cannot have or one already there.
std::optional<std::filesystem::path> rename_in_place(const std::filesystem::path& path, const std::string& name,
                                                     std::string* why);

} // namespace loupe::project
