#include "packages/packages.hpp"

#include <algorithm>
#include <format>
#include <optional>
#include <system_error>

#include "commits.inc"
#include "log/log.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr std::string_view AUTANA = "autana";
// How many of a tree's changed files a row names.
constexpr size_t DIRTY_NAMED = 5;

// Git in `repo` with `args`, logged as it runs; its output or none, with `why` set.
std::optional<std::string>
git_in(const fs::path& repo, std::vector<std::string> args, const fs::path& log, std::string* why) {
    std::string line = "git -C " + utf8(repo);
    for (const std::string& arg : args) {
        line += " " + arg;
    }
    log::info(line);
    args.insert(args.begin(), {"-C", utf8(repo)});
    return git(args, log, why);
}

Formats
formats_of(const std::vector<FormatDiff>& diffs) {
    if (diffs.empty()) {
        return Formats::Match;
    }
    const auto older = [](const FormatDiff& diff) { return diff.writes < diff.reads; };
    if (std::ranges::all_of(diffs, older)) {
        return Formats::Older;
    }
    return std::ranges::none_of(diffs, older) ? Formats::Newer : Formats::Mixed;
}

// The tracked files `repo` changes, one per line of `git status --porcelain`.
std::optional<std::vector<std::string>>
changed_files(const fs::path& repo, const fs::path& log, std::string* why) {
    const std::optional<std::string> status = git_in(repo, {"status", "--porcelain", "--untracked-files=no"}, log, why);
    if (!status) {
        return std::nullopt;
    }
    std::vector<std::string> files;
    size_t start = 0;
    while (start < status->size()) {
        const size_t end = std::min(status->find('\n', start), status->size());
        // "XY path": the path starts after the two status letters and a space.
        if (end > start + 3) {
            files.push_back(status->substr(start + 3, end - start - 3));
        }
        start = end + 1;
    }
    return files;
}

Copy
checkout_copy(const fs::path& folder, const fs::path& scratch) {
    Copy copy;
    copy.package = AUTANA;
    copy.folder = folder;
    std::error_code error;
    copy.builds = fs::exists(folder / "launcher" / "tools" / "r3d" / "build_pack.py", error);
    copy.diffs = format_diffs(folder);
    copy.formats = formats_of(copy.diffs);
    if (!fs::exists(folder / ".git", error)) {
        return copy;
    }
    const fs::path log = scratch / "packages.log";
    std::string why;
    if (const std::optional<std::string> head = git_in(folder, {"log", "-1", "--format=%h %cs"}, log, &why)) {
        const size_t space = head->find(' ');
        copy.commit = head->substr(0, space);
        copy.date = space == std::string::npos ? std::string() : head->substr(space + 1);
    }
    if (const std::optional<std::vector<std::string>> files = changed_files(folder, log, &why)) {
        copy.tree = files->empty() ? Tree::Clean : Tree::Dirty;
        copy.dirty.assign(files->begin(), files->begin() + std::min(files->size(), DIRTY_NAMED));
    }
    if (const std::optional<std::string> super =
            git_in(folder, {"rev-parse", "--show-superproject-working-tree"}, log, &why);
        super && !super->empty()) {
        copy.superproject = fs::path(*super);
    }
    return copy;
}

} // namespace

std::vector<Copy>
list(const std::vector<Use>& uses, const fs::path& scratch) {
    std::error_code error;
    fs::create_directories(scratch, error);
    std::vector<Copy> copies;
    Copy& bundled = copies.emplace_back();
    bundled.package = AUTANA;
    bundled.commit = LOUPE_AUTANA_COMMIT;
    bundled.builds = pinned_tools();
    for (const Use& use : uses) {
        if (use.checkout.empty()) {
            copies.front().used_by.push_back(use.project);
            continue;
        }
        const fs::path folder = fs::weakly_canonical(use.checkout, error);
        auto same = std::ranges::find_if(copies, [&](const Copy& copy) { return copy.folder == folder; });
        if (same == copies.end()) {
            copies.push_back(checkout_copy(folder, scratch));
            same = copies.end() - 1;
        }
        same->used_by.push_back(use.project);
    }
    return copies;
}

std::string
row_line(const Copy& copy) {
    static constexpr std::string_view FORMATS[] = {"match", "older", "newer", "mixed"};
    static constexpr std::string_view TREES[] = {"clean", "dirty", "not-git"};
    const std::string folder = copy.folder.empty() ? "bundled" : utf8(copy.folder.filename());
    return std::format("{} {} {} {} {}", copy.package, folder, copy.commit.empty() ? "-" : copy.commit,
                       FORMATS[static_cast<size_t>(copy.formats)],
                       copy.folder.empty() ? "-" : TREES[static_cast<size_t>(copy.tree)]);
}

std::string
refresh_label(const Copy& copy) {
    if (copy.folder.empty()) {
        return {};
    }
    return copy.superproject.empty() ? "Refresh" : "Refresh (moves " + utf8(copy.superproject) + ")";
}

bool
refresh(const Copy& copy, const fs::path& scratch, std::string* why) {
    if (copy.folder.empty()) {
        *why = "the bundled autana moves with Loupe: update Loupe (About)";
        return false;
    }
    if (copy.tree == Tree::NotGit) {
        *why = utf8(copy.folder) + " is not a git checkout";
        return false;
    }
    std::error_code error;
    fs::create_directories(scratch, error);
    const fs::path log = scratch / "refresh.log";
    const fs::path repo = copy.superproject.empty() ? copy.folder : copy.superproject;
    const std::string name = utf8(repo);
    // Refusals first, nothing moved: changes in the repository or in the checkout it holds.
    for (const fs::path& tree : {repo, copy.folder}) {
        const std::optional<std::vector<std::string>> files = changed_files(tree, log, why);
        if (!files) {
            return false;
        }
        if (!files->empty()) {
            *why = utf8(tree) + " has changes Refresh would not keep: commit or drop them first (" + files->front()
                   + (files->size() > 1 ? std::format(" and {} more)", files->size() - 1) : std::string(")"));
            return false;
        }
    }
    std::string ignored;
    if (!git_in(repo, {"symbolic-ref", "-q", "--short", "HEAD"}, log, &ignored)) {
        *why = name + " is on no branch (a detached HEAD): check out a branch first";
        return false;
    }
    if (!git_in(repo, {"rev-parse", "--abbrev-ref", "@{u}"}, log, &ignored)) {
        *why = name + "'s branch follows no upstream branch";
        return false;
    }
    if (!git_in(repo, {"fetch", "--prune"}, log, why)) {
        return false;
    }
    if (!git_in(repo, {"merge-base", "--is-ancestor", "HEAD", "@{u}"}, log, &ignored)) {
        *why = name + " has commits its upstream does not: it has diverged from it";
        return false;
    }
    return git_in(repo, {"merge", "--ff-only", "@{u}"}, log, why)
           && git_in(repo, {"submodule", "update", "--init", "--recursive"}, log, why);
}

} // namespace loupe::packages
