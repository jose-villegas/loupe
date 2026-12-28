#include "packages/changes.hpp"

#include <algorithm>
#include <map>
#include <string_view>
#include <system_error>
#include <utility>

#include "paths.hpp"
#include "tools.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

using Digests = std::map<std::string, std::string, std::less<>>;

// The SHA-256 of each Git LFS file of `repo`, from the pointers in its index.
Digests
lfs_digests(const fs::path& repo, const fs::path& log, const std::stop_token& stop) {
    constexpr std::string_view OID = "oid sha256:";
    Digests digests;
    // Git fails when it finds none.
    std::string none;
    const std::string found = git_in(repo,
                                     {"grep", "--cached", "--no-color", "--no-line-number", "--no-column", "-z", "-G",
                                      "-e", "^" + std::string(OID), "--", ":(attr:filter=lfs)"},
                                     log, &none, stop)
                                  .value_or("");
    // "path", a NUL, "oid sha256:digest" and a newline each.
    for (size_t start = 0; start < found.size();) {
        const size_t path_end = found.find('\0', start);
        if (path_end == std::string::npos) {
            break;
        }
        const size_t end = std::min(found.find('\n', path_end), found.size());
        const size_t digest = std::min(path_end + 1 + OID.size(), end);
        digests.emplace(found.substr(start, path_end - start), found.substr(digest, end - digest));
        start = end + 1;
    }
    return digests;
}

// The path of a line of `git status --porcelain=v2`, its last field: of 9, of
// 11 in a conflict, of 2 when untracked. Empty when the line is none of these.
std::string_view
path_of(std::string_view line) {
    const char kind = line.empty() ? '\0' : line.front();
    size_t at = 0;
    for (int fields = kind == '1' ? 8 : kind == 'u' ? 10 : kind == '?' ? 1 : 0; fields > 0; --fields) {
        at = line.find(' ', at + 1);
        if (at == std::string_view::npos) {
            return {};
        }
    }
    return at == 0 ? std::string_view() : line.substr(at + 1);
}

struct Status {
    const fs::path& repo;
    const std::vector<std::string>& options;
    const fs::path& log;
    std::string* why = nullptr;
    const std::stop_token& stop;
    std::optional<Digests> digests;

    // Whether the file or submodule of `line`, which Git calls modified, is as the index has it.
    bool
    same(std::string_view line, const std::string& path) {
        // "1 XY sub mH mI mW hH hI path": its mode in the index and on disk, and
        // whether a submodule is on another commit.
        if (line.substr(17, 6) != line.substr(24, 6) || line[6] == 'C') {
            return false;
        }
        const fs::path file = repo / from_utf8(path);
        if (line[5] == 'S') {
            const auto inside = changed_files(file, options, {}, log, why, stop);
            return inside && inside->empty();
        }
        if (!digests) {
            digests = lfs_digests(repo, log, stop);
        }
        const auto digest = digests->find(path);
        return digest != digests->end() && update::sha256_file(file, stop) == digest->second;
    }

    // What `line` says changed; a state of ".." when nothing did.
    Change
    read(std::string_view line, std::string_view path) {
        Change change{.state = line.front() == '?' ? "" : std::string(line.substr(2, 2)), .path = std::string(path)};
        if (line.front() == '1' && change.state[1] == 'M' && same(line, change.path)) {
            change.state[1] = '.';
        }
        return change;
    }
};

} // namespace

std::optional<std::vector<Change>>
changed_files(const fs::path& repo, const std::vector<std::string>& options, const std::vector<std::string>& paths,
              const fs::path& log, std::string* why, const std::stop_token& stop) {
    // Git runs git-lfs on a file whose time it cannot vouch for, and fails
    // where PATH has none. With that off it calls the file changed, and the
    // pointer tells.
    std::vector<std::string> args = {"-c",     "filter.lfs.process=", "-c",           "filter.lfs.required=false",
                                     "status", "--porcelain=v2",      "--no-renames", "-z"};
    args.insert(args.end(), options.begin(), options.end());
    args.emplace_back("--");
    args.insert(args.end(), paths.begin(), paths.end());
    const std::optional<std::string> lines = git_in(repo, args, log, why, stop);
    if (!lines) {
        return std::nullopt;
    }
    Status status{.repo = repo, .options = options, .log = log, .why = why, .stop = stop, .digests = {}};
    std::vector<Change> changes;
    for (size_t start = 0; start < lines->size();) {
        const size_t end = std::min(lines->find('\0', start), lines->size());
        const std::string_view line = std::string_view(*lines).substr(start, end - start);
        start = end + 1;
        // A header, which the person's Git settings can add: `# stash 1`.
        if (line.starts_with('#')) {
            continue;
        }
        const std::string_view path = path_of(line);
        if (path.empty()) {
            *why = "cannot read git status for " + utf8(repo);
            return std::nullopt;
        }
        if (Change change = status.read(line, path); change.state != "..") {
            changes.push_back(std::move(change));
        }
    }
    if (stop.stop_requested()) {
        *why = "stopped";
        return std::nullopt;
    }
    return changes;
}

bool
writes_lfs(const fs::path& repo, const fs::path& log, const std::stop_token& stop) {
    const auto files = lfs_digests(repo, log, stop);
    std::error_code error;
    if (files.empty() || !fs::exists(repo / from_utf8(files.begin()->first), error)) {
        return true;
    }
    // Git reads the file as it would to add it, which starts git-lfs, and keeps nothing.
    const std::string& file = files.begin()->first;
    std::string why;
    return git_in(repo, {"hash-object", "--path=" + file, "--", file}, log, &why, stop).has_value()
           || stop.stop_requested();
}

} // namespace loupe::packages
