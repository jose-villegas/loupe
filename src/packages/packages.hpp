// The packages Loupe runs the tools of, as Window > Packages lists them: for
// now autana alone. Each copy is a row: the one this Loupe is built against
// (bundled), and each checkout a project uses, with its commit and date,
// whether its pack formats are this Loupe's, whether its tree is clean, and
// the projects that use it. Refresh brings a checkout up to its upstream with
// git, or, for a submodule, the repository holding it.
#pragma once

#include <cstdint>
#include <filesystem>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "tools.hpp"

namespace loupe::packages {

// How a copy's formats stand against this Loupe's (format_diffs()).
enum class Formats : uint8_t { Match, Older, Newer, Mixed };
// Whether a copy's tracked files differ from its commit; NotGit for a folder outside git.
enum class Tree : uint8_t { Clean, Dirty, NotGit };

// Each state's one name, as the panel shows it and row_line() writes it:
// match, older, newer, mixed; clean, changes, not-git.
std::string_view name(Formats formats);
std::string_view name(Tree tree);

// One row.
struct Copy {
    std::string package;          // "autana"
    std::filesystem::path folder; // empty: the copy bundled with Loupe
    std::string commit, date;     // empty when git cannot say
    std::vector<FormatDiff> diffs;
    Formats formats = Formats::Match;
    Tree tree = Tree::NotGit;
    std::vector<std::string> dirty; // the first files that differ
    // The repository holding `folder` as a submodule, which Refresh moves; empty for none.
    std::filesystem::path superproject;
    std::vector<std::string> used_by; // the names of the projects that use it
    bool builds = false;              // its tools build packs: a checkout, or the bundled one in a source build
};

// A project and the checkout its tools run from (project::checkout()), empty for the bundled one.
struct Use {
    std::string project;
    std::filesystem::path checkout;
};

// Every package's copies: the bundled one first, then each checkout `uses`
// name once, with every project that uses it. Git's logs go in `scratch`; a
// request on `stop` ends git, and the rows it had not read say nothing of it.
std::vector<Copy> list(const std::vector<Use>& uses, const std::filesystem::path& scratch,
                       const std::stop_token& stop = {});
// The folder `copy`'s tools run from: its own, or autana_dir() for the bundled copy.
std::filesystem::path checkout(const Copy& copy);
// A checkout as the panel names it: "bundled" for an empty `folder` or
// autana_dir(), else the folder's name.
std::string checkout_label(const std::filesystem::path& folder);
// `copy` as one line, for a test to read: "autana FOLDER COMMIT FORMATS TREE",
// FOLDER the folder's name or "bundled", TREE "-" for the bundled copy.
std::string row_line(const Copy& copy);
// What Refresh on `copy` moves, as its button says it: "Refresh", or
// "Refresh (moves FOLDER)" for a submodule; empty for the bundled copy, which
// About updates with Loupe.
std::string refresh_label(const Copy& copy);
// Brings `copy` up to its upstream: fetch, a fast-forward and the submodules.
// A submodule moves the repository holding it. Refused, with `said` saying
// why and nothing moved, for changes in either tree, a detached HEAD, a branch
// with no upstream, or one that has diverged from it once fetched; false with
// `said` set when a git step fails, or when `stop` is requested before the
// tree moves; once it moves, git finishes. On success `said` names the
// commits it moved between. Git's logs go in `scratch`.
bool refresh(const Copy& copy, const std::filesystem::path& scratch, std::string* said,
             const std::stop_token& stop = {});

} // namespace loupe::packages
