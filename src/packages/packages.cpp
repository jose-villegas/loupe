#include "packages/packages.hpp"

#include <algorithm>
#include <format>
#include <optional>
#include <ranges>
#include <system_error>

#include "packages/changes.hpp"
#include "packages/render_build.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr std::string_view AUTANA = "autana";
// How many of a tree's changed files a row names.
constexpr size_t DIRTY_NAMED = 5;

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

// `git status`'s option for tracked files alone.
const std::vector<std::string> TRACKED = {"--untracked-files=no"};

// The branch `folder` is on, or what of `source` was fetched: a branch, "tag NAME", or empty for a commit.
std::string
branch_of(const fs::path& folder, const std::optional<Source>& source, const fs::path& log,
          const std::stop_token& stop) {
    if (source) {
        const std::string& ref = source->address.ref;
        return source->kind == RefKind::Branch ? ref : source->kind == RefKind::Tag ? "tag " + ref : "";
    }
    std::string why;
    return git_in(folder, {"symbolic-ref", "-q", "--short", "HEAD"}, log, &why, stop).value_or("");
}

// What Git says of a trusted checkout's files, and of the repository holding it, into `copy`.
void
read_state(Copy& copy, const fs::path& log, const std::stop_token& stop) {
    std::string why;
    if (const auto files = changed_files(copy.folder, TRACKED, {}, log, &why, stop)) {
        copy.tree = files->empty() ? Tree::Clean : Tree::Dirty;
        for (const Change& change : *files | std::views::take(DIRTY_NAMED)) {
            copy.dirty.push_back(change.path);
        }
    }
    if (const std::optional<std::string> super =
            git_in(copy.folder, {"rev-parse", "--show-superproject-working-tree"}, log, &why, stop);
        super && !super->empty()) {
        copy.superproject = fs::path(*super);
    }
}

Copy
checkout_copy(const RendererTrust& trust, const fs::path& folder, const Fetched& store, const fs::path& scratch,
              const std::stop_token& stop, const FormatVersions& reader) {
    Copy copy;
    copy.package = AUTANA;
    copy.folder = folder;
    std::error_code error;
    copy.builds = fs::exists(folder / PACK_TOOL, error);
    if (std::string cut_short; !store.finish_move(folder, &cut_short)) {
        copy.incompatible = cut_short;
    } else {
        copy.incompatible = renderer_error(folder);
    }
    copy.diffs = format_diffs(folder, reader);
    copy.formats = formats_of(copy.diffs);
    copy.source = store.source(folder);
    const bool trusted = trust.contains(folder);
    if (!trusted) {
        copy.tree = Tree::Untrusted;
    }
    if (!trusted && !copy.source) {
        return copy;
    }
    if (!fs::exists(folder / ".git", error)) {
        return copy;
    }
    const fs::path log = scratch / "packages.log";
    if (const std::optional<Head> head = head_of(folder, log)) {
        copy.commit = head->commit;
        copy.date = head->date;
        copy.subject = head->subject;
    }
    copy.branch = branch_of(folder, copy.source, log, stop);
    if (trusted) {
        read_state(copy, log, stop);
    }
    return copy;
}

// Whether `tree` has no changes to tracked files; false with `said` naming the
// first of them, or saying why git could not tell.
bool
unchanged(const fs::path& tree, const fs::path& log, std::string* said, const std::stop_token& stop) {
    const auto files = changed_files(tree, TRACKED, {}, log, said, stop);
    if (!files || files->empty()) {
        return files.has_value();
    }
    *said = utf8(tree) + " has changes Refresh would not keep: " + files->front().path
            + (files->size() > 1 ? std::format(" and {} more", files->size() - 1) : std::string());
    return false;
}

} // namespace

std::string_view
name(Formats formats) {
    static constexpr std::string_view NAMES[] = {"match", "older", "newer", "mixed"};
    return NAMES[static_cast<size_t>(formats)];
}

std::string_view
name(Tree tree) {
    static constexpr std::string_view NAMES[] = {"clean", "changes", "not-git", "not trusted"};
    return NAMES[static_cast<size_t>(tree)];
}

std::vector<Copy>
list(const RendererTrust& trust, const Known& known, const fs::path& scratch, const std::stop_token& stop,
     const FormatVersions& reader) {
    std::error_code error;
    fs::create_directories(scratch, error);
    std::vector<Copy> copies;
    Copy& bundled = copies.emplace_back();
    bundled.package = AUTANA;
    const Head head = bundled_head();
    bundled.commit = head.commit;
    bundled.date = head.date;
    bundled.subject = head.subject;
    bundled.builds = true;
    const auto pin = read_formats();
    const auto& loaded = reader.empty() ? pin : reader;
    for (const auto& [name, version] : pin) {
        if (const auto at = loaded.find(name); at != loaded.end() && at->second != version) {
            bundled.diffs.push_back({.name = name, .writes = version, .reads = at->second});
        }
    }
    bundled.formats = formats_of(bundled.diffs);
    const auto row = [&](const fs::path& checkout) -> Copy& {
        if (checkout.empty()) {
            return copies.front();
        }
        const fs::path folder = real_path(checkout);
        if (is_bundled(folder)) {
            return copies.front();
        }
        const auto same = std::ranges::find_if(copies, [&](const Copy& copy) { return copy.folder == folder; });
        return same != copies.end()
                   ? *same
                   : copies.emplace_back(checkout_copy(trust, folder, known.store, scratch, stop, loaded));
    };
    for (const fs::path& folder : known.added) {
        row(folder).added = true;
    }
    for (const Use& use : known.uses) {
        row(use.checkout).used_by.push_back(use.project);
    }
    for (const Use& name : known.named) {
        row(name.checkout).named_by.push_back(name.project);
    }
    return copies;
}

std::filesystem::path
checkout(const Copy& copy) {
    return copy.folder.empty() ? bundled_folder() : copy.folder;
}

std::string
checkout_label(const std::filesystem::path& folder) {
    return folder.empty() || is_bundled(folder) ? "bundled" : shown(folder.filename());
}

std::string
origin(const Copy& copy) {
    if (copy.folder.empty()) {
        return "bundled with Loupe";
    }
    std::string text = copy.source  ? shown(std::string_view(copy.source->address.url))
                       : copy.added ? "added by you"
                                    : "";
    for (const std::string& project : copy.named_by) {
        text += (text.empty() ? "named by project " : ", named by project ") + shown(std::string_view(project));
    }
    return text;
}

std::string
row_line(const Copy& copy) {
    return std::format("{} {} {} {} {}", copy.package, checkout_label(copy.folder),
                       copy.commit.empty() ? "-" : copy.commit, name(copy.formats),
                       copy.folder.empty() ? "-" : name(copy.tree));
}

std::string
refresh_label(const Copy& copy) {
    if (copy.folder.empty() || copy.source) {
        return {};
    }
    return copy.superproject.empty() ? "Refresh" : "Refresh (moves " + shown(copy.superproject) + ")";
}

static bool
can_refresh(const RendererTrust& trust, const Copy& copy, std::string* said) {
    if (copy.folder.empty()) {
        *said = "the bundled autana moves with Loupe: About updates it";
        return false;
    }
    for (const auto& repo : {copy.folder, copy.superproject}) {
        if (!repo.empty() && !trust.contains(repo)) {
            *said = utf8(repo) + " is not trusted";
            return false;
        }
    }
    if (copy.tree == Tree::NotGit) {
        *said = utf8(copy.folder) + " is not a git checkout";
        return false;
    }
    return true;
}

bool
refresh(const RendererTrust& trust, const Copy& copy, const fs::path& scratch, std::string* said,
        const std::stop_token& stop) {
    if (!can_refresh(trust, copy, said)) {
        return false;
    }
    std::error_code error;
    fs::create_directories(scratch, error);
    const fs::path log = scratch / "refresh.log";
    const fs::path repo = copy.superproject.empty() ? copy.folder : copy.superproject;
    const std::string named = utf8(repo);
    // Refusals first, nothing moved: changes in the checkout, then in the
    // repository holding it, where the checkout's own show as the submodule.
    if (!unchanged(copy.folder, log, said, stop) || !unchanged(repo, log, said, stop)) {
        return false;
    }
    // Without it Git stops half way, some files moved and others gone.
    if (!writes_lfs(copy.folder, log, stop) || !writes_lfs(repo, log, stop)) {
        *said = "Refresh needs Git LFS for " + named + ": put git-lfs on PATH (https://git-lfs.com)";
        return false;
    }
    std::string ignored;
    if (!git_in(repo, {"symbolic-ref", "-q", "--short", "HEAD"}, log, &ignored, stop)) {
        *said = named + " is on no branch (a detached HEAD)";
        return false;
    }
    if (!git_in(repo, {"rev-parse", "--abbrev-ref", "@{u}"}, log, &ignored, stop)) {
        *said = named + "'s branch follows no upstream branch";
        return false;
    }
    if (!git_in(repo, {"fetch"}, log, said, stop)) {
        return false;
    }
    if (!git_in(repo, {"merge-base", "--is-ancestor", "HEAD", "@{u}"}, log, &ignored, stop)) {
        *said = named + " has commits its upstream does not: it has diverged from it";
        return false;
    }
    const std::optional<Head> before = head_of(copy.folder, log);
    // Once the tree moves, git finishes: one stopped there could leave a lock and a half-moved tree.
    if (stop.stop_requested()) {
        *said = "Refresh stopped before " + named + " moved";
        return false;
    }
    if (!git_in(repo, {"merge", "--ff-only", "@{u}"}, log, said)
        || !git_in(repo, {"submodule", "update", "--init", "--recursive"}, log, said)) {
        return false;
    }
    const std::optional<Head> after = head_of(copy.folder, log);
    *said = std::format("Refreshed {}: {} to {}", utf8(copy.folder.filename()), before ? before->commit : "-",
                        after ? after->commit : "-");
    return true;
}

} // namespace loupe::packages
