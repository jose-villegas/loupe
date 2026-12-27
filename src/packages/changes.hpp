// What a checkout changes against its commit, told without git-lfs.
#pragma once

#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

namespace loupe::packages {

// One line of `git status`: its two status letters, `.` for no change, and the
// path under the repository. An untracked file has none.
struct Change {
    std::string state, path;
};

// What `git status` with `options` says `repo` changes, under `paths` alone
// when given; none with `why` set when Git cannot tell. A Git LFS file is
// compared by the SHA-256 in its pointer.
std::optional<std::vector<Change>> changed_files(const std::filesystem::path& repo,
                                                 const std::vector<std::string>& options,
                                                 const std::vector<std::string>& paths,
                                                 const std::filesystem::path& log, std::string* why,
                                                 const std::stop_token& stop);

// Whether Git can write `repo`'s Git LFS files, which needs git-lfs; true for
// one with none, and where Git is not set up for them and leaves their pointers.
bool writes_lfs(const std::filesystem::path& repo, const std::filesystem::path& log, const std::stop_token& stop);

} // namespace loupe::packages
