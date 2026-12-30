// What comes into the open project while its window is open: files dropped on
// it, copied into its folders, and its source meshes, imported one at a time as
// project/import_queue.hpp says. Both run off the window's thread.
#pragma once

#include <deque>
#include <filesystem>
#include <string>
#include <vector>

#include "packages/render_build.hpp"
#include "project/import_queue.hpp"
#include "project/mesh_bake.hpp"
#include "project/take_in.hpp"
#include "window/background_job.hpp"

namespace loupe::window {

struct ProjectView;

// A drop waiting to be copied: its files and folders, and the folder they go in.
struct Drop {
    std::vector<std::filesystem::path> files;
    std::filesystem::path into;
};

// What a run of a source came to: the imports it was made by, one of them
// written for it when it had none, and whether a mesh was made anew.
struct ImportRun {
    std::vector<std::filesystem::path> imports;
    bool wrote = false;
    bool made = false;
    bool distrusted = false; // the tools' folder was not trusted any more: nothing ran
    project::ImportEnd end;
};

// What a drop's copy brought: what of it is in the project, and why each mesh among that cannot be imported.
struct Copied {
    project::TakenIn taken;
    std::vector<std::string> refused;
};

// What is said under the files of the last drop's copy: what failed, with its
// paths as the tooltip; and, less loudly, that it was cancelled and which meshes are not imported.
struct CopyEnd {
    std::string failed, paths, note;
    bool told = false; // drawn since: the next row clicked clears it
};

// The open project's, stopped with it.
struct Imports {
    project::ImportQueue queue;
    std::deque<Drop> drops;
    project::CopyProgress copied; // of the drop `taking` copies, which it outlives
    std::filesystem::path taking_into;
    BackgroundJob<Copied> taking;
    CopyEnd copy_end;
    std::vector<project::Renamed> renamed; // while `taking` runs
    BackgroundJob<ImportRun> job;          // the queue's running source; one cancelled runs again
    std::filesystem::path tools;           // the checkout `job` runs from
};

// What a tick of run_imports() came to: the imports whose meshes were made
// anew, and whether the tools' folder turned out not to be trusted any more.
struct ImportTick {
    std::vector<std::filesystem::path> made;
    bool distrusted = false;
};

// Stops an import running with `folder`'s tools, and the Inspector's read, as
// that folder is about to move or go; each runs again after.
void let_go(ProjectView& view, const std::filesystem::path& folder);
// Takes what landed and starts what is next: a drop's copy, and, unless `held`,
// an import with `checkout`'s tools, which `trust` is asked about as it starts.
// A source without an import gets one first. An import running with other tools
// than `checkout`'s is stopped, and runs again with those.
ImportTick run_imports(ProjectView& view, const packages::RendererTrust& trust, const std::filesystem::path& checkout,
                       bool held);
// Follows a file or a folder renamed in Loupe: what waits or runs goes where it went.
void follow_rename(ProjectView& view, const project::Renamed& renamed);
// Puts off the import that runs when `scene` draws its mesh: opening it makes that too.
void give_way(ProjectView& view, const std::filesystem::path& scene);

} // namespace loupe::window
