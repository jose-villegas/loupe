#include "window/imports.hpp"

#include <algorithm>
#include <format>
#include <optional>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

#include "log/log.hpp"
#include "pack.hpp"
#include "paths.hpp"
#include "project/new_import.hpp"
#include "window/project_panel.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// Spells each of a drop's `files` as the scan does, as one taken as there already
// may be spelled otherwise, and asks for the sources among them to be imported.
void
want_taken(ProjectView& view, std::vector<fs::path>& files) {
    std::unordered_map<std::string, const fs::path*> scanned;
    for (const project::Asset& asset : view.assets) {
        scanned.emplace(told_apart(asset.path), &asset.path);
    }
    for (fs::path& file : files) {
        const auto asset = scanned.find(told_apart(file));
        if (asset == scanned.end()) {
            continue; // not scanned: nothing to import
        }
        file = *asset->second;
        if (project::kind_of(file) == project::AssetKind::Source && !project::locked(file)) {
            view.imports.queue.want(file);
        }
    }
}

// That a copy into the folder `into` was cancelled, with `files` of it done.
std::string
cancelled_text(size_t files, const fs::path& into) {
    return files == 0 ? "Copy cancelled: nothing was copied"
                      : std::format("Copy cancelled: {} already copied {} in {}",
                                    files == 1 ? "1 file" : std::format("{} files", files),
                                    files == 1 ? "stays" : "stay", utf8(into.filename()));
}

// Takes a drop's copy once it has landed: its sources are to be imported, and
// what was not taken, or cannot be imported, is said under the files.
void
take_copied(ProjectView& view) {
    const bool cancelled = view.imports.taking.cancelled();
    std::optional<Copied> copied = view.imports.taking.take();
    if (!copied) {
        return;
    }
    project::TakenIn* taken = &copied->taken;
    for (const project::Renamed& renamed : std::exchange(view.imports.renamed, {})) {
        for (fs::path& file : taken->files) {
            file = project::moved(file, renamed);
        }
    }
    rescan(view);
    want_taken(view, taken->files);
    project::Told failed = project::told(taken->left);
    CopyEnd end = {.failed = std::move(failed.lines), .paths = std::move(failed.paths), .note = ""};
    for (const project::NotCopied& one : taken->left) {
        log::error(std::format("not copied: {}: {}", one.why, one.paths));
    }
    if (cancelled) {
        copied->refused.insert(copied->refused.begin(), cancelled_text(taken->files.size(), view.imports.taking_into));
    }
    for (const std::string& line : copied->refused) {
        log::warn(line);
        end.note += (end.note.empty() ? "" : "\n") + line;
    }
    view.imports.copy_end = std::move(end);
    view.menu.why.clear(); // of a task before the drop
    if (!taken->files.empty()) {
        // A mesh before what came with it, or beside it.
        const auto mesh = std::ranges::find(taken->files.rbegin(), taken->files.rend(), project::AssetKind::Source,
                                            [](const fs::path& file) { return project::kind_of(file); });
        view.reveal = mesh == taken->files.rend() ? taken->files.back() : *mesh;
    }
    log::info(std::format("{} files taken into {}", taken->files.size(), view.work.docs.project.name));
}

void
start_copy(ProjectView& view) {
    Imports& imports = view.imports;
    if (imports.drops.empty() || imports.taking.running()) {
        return;
    }
    imports.copied.reset();
    imports.taking_into = imports.drops.front().into;
    imports.taking.start(
        [drop = std::move(imports.drops.front()), &copied = imports.copied](const std::stop_token& stop) {
            Copied done = {.taken = project::take_in(drop.files, drop.into, stop, &copied), .refused = {}};
            for (const fs::path& file : done.taken.files) {
                if (project::kind_of(file) != project::AssetKind::Source || project::locked(file)) {
                    continue;
                }
                if (std::string why = project::import_refused(file, stop); !why.empty()) {
                    done.refused.push_back(std::move(why));
                }
            }
            return done;
        });
    imports.drops.pop_front();
}

// Makes `source`'s meshes by `imports`, or by a new import when it has none.
ImportRun
run_import(const fs::path& source, std::vector<fs::path> imports, const packages::RendererTrust& trust,
           const fs::path& checkout, const std::stop_token& stop) {
    ImportRun run;
    // Asked again, as a build asks: nobody clicks to start this.
    if (!trust.contains(checkout)) {
        run.distrusted = true;
        return run;
    }
    run.end.made_from = project::import_stamps(source, imports);
    if (imports.empty()) {
        const std::optional<fs::path> made = project::create_import(source, &run.end.why, stop);
        if (made) {
            imports.push_back(*made);
            run.wrote = true;
            run.end.made_from = project::import_stamps(source, imports);
        }
    }
    run.end.no_import = imports.empty();
    for (const fs::path& import : imports) {
        const project::Imported one = project::make_import(import, checkout, imports_folder(), stop);
        run.made |= one.made;
        run.end.why += (run.end.why.empty() || one.why.empty() ? "" : "\n") + one.why;
    }
    run.imports = std::move(imports);
    return run;
}

void
start_import(ProjectView& view, const packages::RendererTrust& trust, const fs::path& checkout) {
    Imports& imports = view.imports;
    const std::optional<fs::path> source = imports.queue.next(project::ImportQueue::Clock::now());
    if (!source) {
        return;
    }
    const auto asset = std::ranges::find(view.assets, *source, &project::Asset::path);
    imports.tools = checkout;
    imports.job.start([source = *source, trust, checkout,
                       known = asset == view.assets.end() ? std::vector<fs::path>() : asset->imports](
                          const std::stop_token& stop) { return run_import(source, known, trust, checkout, stop); });
}

// Takes the import that landed: what it made anew.
ImportTick
take_import(ProjectView& view) {
    Imports& imports = view.imports;
    const bool cancelled = imports.job.cancelled();
    std::optional<ImportRun> run = imports.job.take();
    if (!run) {
        return {};
    }
    if (run->wrote) { // shown at once: the watch hears it a moment later
        rescan(view);
    }
    if (cancelled || run->distrusted) {
        imports.queue.put_back();
    } else {
        imports.queue.landed(run->end, view.assets);
        if (!run->end.why.empty()) {
            log::error(run->end.why);
        } else if (run->made) {
            log::info(std::format("imported {}", utf8(run->imports.front().filename())));
        }
    }
    return {.made = run->made ? std::move(run->imports) : std::vector<fs::path>(), .distrusted = run->distrusted};
}

} // namespace

void
let_go(ProjectView& view, const fs::path& folder) {
    view.reading.job.cancel(); // the Inspector asks again
    if (view.imports.job.running() && same_folder(view.imports.tools, folder)) {
        view.imports.job.cancel();
    }
}

ImportTick
run_imports(ProjectView& view, const packages::RendererTrust& trust, const fs::path& checkout, bool held) {
    take_copied(view);
    start_copy(view);
    if (view.imports.job.running() && view.imports.tools != checkout) {
        view.imports.job.cancel(); // what it makes is another autana's than the project's
    }
    ImportTick tick = take_import(view);
    if (!held && !view.imports.taking.running()) {
        start_import(view, trust, checkout);
    }
    return tick;
}

void
follow_rename(ProjectView& view, const project::Renamed& renamed) {
    Imports& imports = view.imports;
    for (Drop& drop : imports.drops) {
        drop.into = project::moved(drop.into, renamed);
    }
    if (imports.taking.running()) {
        imports.renamed.push_back(renamed);
        imports.taking_into = project::moved(imports.taking_into, renamed);
    }
    if (imports.queue.renamed(renamed)) {
        imports.job.cancel(); // its files are elsewhere now: it runs again from there
    }
}

void
give_way(ProjectView& view, const fs::path& scene) {
    const std::optional<fs::path>& running = view.imports.queue.running();
    const auto asset = running ? std::ranges::find(view.assets, *running, &project::Asset::path) : view.assets.end();
    if (asset == view.assets.end()) {
        return;
    }
    const std::vector<fs::path> drawn = project::scene_imports(scene);
    if (std::ranges::find_first_of(asset->imports, drawn, {}, told_apart, told_apart) != asset->imports.end()) {
        view.imports.job.cancel();
    }
}

} // namespace loupe::window
