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

struct RendererTrust;
// How a copy's formats stand against this Loupe's (format_diffs()).
enum class Formats : uint8_t { Match, Older, Newer, Mixed };
// Whether a copy's tracked files differ from its commit; NotGit for a folder outside git.
enum class Tree : uint8_t { Clean, Dirty, NotGit, Untrusted };

// Each state's one name, as the panel shows it and row_line() writes it:
// match, older, newer, mixed; clean, changes, not-git, not trusted.
std::string_view name(Formats formats);
std::string_view name(Tree tree);

// One row.
struct Copy {
    std::string package;          // "autana"
    std::filesystem::path folder; // empty: the copy bundled with Loupe
    std::string commit, date;     // empty when git cannot say
    std::vector<FormatDiff> diffs;
    std::string incompatible;
    Formats formats = Formats::Match;
    Tree tree = Tree::NotGit;
    std::vector<std::string> dirty; // the first files that differ
    // The repository holding `folder` as a submodule, which Refresh moves; empty for none.
    std::filesystem::path superproject;
    std::vector<std::string> used_by; // the names of the projects that use it
    bool builds = false;              // its tools build packs: the bundled copy, or a checkout that has build_pack.py
};

// A project and the checkout its tools run from (project::checkout()), empty for the bundled one.
struct Use {
    std::string project;
    std::filesystem::path checkout;
};

// Every package's copies: the bundled one first, then each checkout `uses`
// name once, with every project that uses it. Only trusted rows run git.
// Git's logs go in `scratch`; a
// request on `stop` ends git, and the rows it had not read say nothing of it.
std::vector<Copy> list(const RendererTrust& trust, const std::vector<Use>& uses, const std::filesystem::path& scratch,
                       const std::stop_token& stop = {}, const FormatVersions& reader = {});
// The folder `copy`'s tools run from: its own, or bundled_folder() for the bundled copy.
std::filesystem::path checkout(const Copy& copy);
// A checkout as the panel names it: "bundled" for an empty `folder` or
// bundled_folder(), else the folder's name.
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
bool refresh(const RendererTrust& trust, const Copy& copy, const std::filesystem::path& scratch, std::string* said,
             const std::stop_token& stop = {});

// A package at one commit: {"autana", "0048118a2"}.
struct Version {
    std::string package, commit;
};

// The autana this Loupe is built against, which it carries as an archive
// (cmake/autana_package.cmake): its tools write the formats this Loupe reads.
Version bundled();
// autana's demo scenes at that same commit, carried as an archive of their
// own: what a demo project is a copy of (project/demos.hpp).
Version bundled_demos();
std::string renderer_name(const std::string& commit);
// Retire obsolete renderers beside the installed tools, never in the build cache.
void retire_renderers(const std::filesystem::path& exe, const std::string& commit);
// Where unpacked packages are kept, one folder per version:
// %LOCALAPPDATA%\Loupe\packages on Windows, $XDG_DATA_HOME/loupe/packages
// (~/.local/share) elsewhere; a source build's packages-cache in its build tree.
std::filesystem::path cache_root();
// `version`'s folder under cache_root(), PACKAGE@COMMIT, whether or not it is unpacked yet.
std::filesystem::path cached(const Version& version);
// The bundled autana's folder: cached(bundled()).
std::filesystem::path bundled_folder();
// Whether `folder` is bundled_folder(), as spelled or, once it is there, on disk.
bool is_bundled(const std::filesystem::path& folder);
// The archive `version` is unpacked from: PACKAGE-COMMIT.tar.gz in the
// packages folder installed beside loupe, else in the build's; empty when
// neither holds it.
std::filesystem::path archive(const Version& version);
// Makes cached(`version`) hold its archive, unpacked, unless it already does:
// on first use, after an update, and after the folder was removed or lost
// its done mark. False, with `why` set, when there is no archive or it does
// not unpack. A request on `stop` ends the unpacking, and it counts as failed.
bool ensure_cached(const Version& version, std::string* why, const std::stop_token& stop = {});
// The same for any archive and folder: `folder` holds `archive` once its
// `done` file names the archive's SHA-256. Otherwise the archive is unpacked
// beside `folder`, marked done last and renamed into place, so two unpacking
// at once both end with it whole.
bool ensure_unpacked(const std::filesystem::path& archive, const std::filesystem::path& folder, std::string* why,
                     const std::stop_token& stop = {});

} // namespace loupe::packages
