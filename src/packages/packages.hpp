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
#include <vector>

#include "tools.hpp"

namespace loupe::packages {

// How a copy's formats stand against this Loupe's (format_diffs()).
enum class Formats : uint8_t { Match, Older, Newer, Mixed };
// Whether a copy's tracked files differ from its commit; NotGit for a folder outside git.
enum class Tree : uint8_t { Clean, Dirty, NotGit };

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

// A project and the checkout its tools run from (project::checkout()).
struct Use {
    std::string project;
    std::filesystem::path checkout;
};

// Every package's copies: the bundled one first, then each checkout `uses`
// name once, with every project that uses it. Git's logs go in `scratch`.
std::vector<Copy> list(const std::vector<Use>& uses, const std::filesystem::path& scratch);
// `copy` as one line, for a test to read: "autana FOLDER COMMIT FORMATS TREE",
// FOLDER the folder's name or "bundled", FORMATS match older newer or mixed,
// TREE clean dirty or not-git, "-" for the bundled copy.
std::string row_line(const Copy& copy);
// What Refresh on `copy` moves, as its button says it: "Refresh", or
// "Refresh (moves FOLDER)" for a submodule; empty for the bundled copy, which
// About updates with Loupe.
std::string refresh_label(const Copy& copy);
// Brings `copy` up to its upstream: fetch, a fast-forward and the submodules,
// each git line logged. A submodule moves the repository holding it. Refused,
// with `why` set and nothing run, for a tree with changes, a detached HEAD, a
// branch with no upstream, or one that has diverged from it; false with `why`
// set when a git step fails. Git's logs go in `scratch`.
bool refresh(const Copy& copy, const std::filesystem::path& scratch, std::string* why);

} // namespace loupe::packages
