#include "window/imports.hpp"

#include <algorithm>
#include <format>
#include <iterator>
#include <optional>
#include <utility>

#include "log/log.hpp"
#include "pack.hpp"
#include "paths.hpp"
#include "project/new_import.hpp"
#include "window/project_panel.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// Takes a drop's copy once it has landed: its sources are to be imported, and
// what was not taken, or cannot be imported, is said under the files.
void
take_copied(ProjectView& view) {
    const std::optional<project::TakenIn> taken = view.imports.taking.take();
    if (!taken) {
        return;
    }
    rescan(view);
    for (const fs::path& file : taken->files) {
        if (project::kind_of(file) != project::AssetKind::Source || project::locked(file)) {
            continue;
        }
        view.imports.queue.want(file);
    }
    std::string left;
    for (const std::string& line : taken->left) {
        log::warn(line);
        left += (left.empty() ? "" : "\n") + line;
    }
    view.menu.why = left;
    view.menu.told = false; // another's, if any, was
    if (!taken->files.empty()) {
        view.reveal = taken->files.back();
    }
    log::info(std::format("{} files taken into {}", taken->files.size(), view.work.docs.project.name));
}

void
start_copy(ProjectView& view) {
    Imports& imports = view.imports;
    if (imports.drops.empty() || imports.taking.running()) {
        return;
    }
    imports.taking.start([drop = std::move(imports.drops.front())](const std::stop_token& stop) {
        project::TakenIn taken = project::take_in(drop.files, drop.into, stop);
        std::vector<std::string> refused;
        for (const fs::path& file : taken.files) {
            if (project::kind_of(file) != project::AssetKind::Source || project::locked(file)) {
                continue;
            }
            if (std::string why = project::import_refused(file); !why.empty()) {
                refused.push_back(std::move(why));
            }
        }
        std::ranges::move(refused, std::back_inserter(taken.left));
        return taken;
    });
    imports.drops.pop_front();
}

// Makes `source`'s meshes by `imports`, or by a new import when it has none.
ImportRun
run_import(const fs::path& source, std::vector<fs::path> imports, const fs::path& checkout,
           const std::stop_token& stop) {
    ImportRun run;
    if (imports.empty()) {
        const std::optional<fs::path> made = project::create_import(source, &run.end.why);
        if (made) {
            imports.push_back(*made);
        }
    }
    run.end.no_import = imports.empty();
    run.end.made_from = project::import_stamps(source, imports);
    for (const fs::path& import : imports) {
        const project::Imported one = project::make_import(import, checkout, imports_folder(), stop);
        run.made |= one.made;
        run.end.why += (run.end.why.empty() || one.why.empty() ? "" : "\n") + one.why;
    }
    run.imports = std::move(imports);
    return run;
}

void
start_import(ProjectView& view, const fs::path& checkout) {
    Imports& imports = view.imports;
    const std::optional<fs::path> source = imports.queue.next(project::ImportQueue::Clock::now());
    if (!source) {
        return;
    }
    const auto asset = std::ranges::find(view.assets, *source, &project::Asset::path);
    imports.job.start(
        [source = *source, checkout, known = asset == view.assets.end() ? std::vector<fs::path>() : asset->imports](
            const std::stop_token& stop) { return run_import(source, known, checkout, stop); });
}

// Takes the import that landed: what it made anew.
std::vector<fs::path>
take_import(ProjectView& view) {
    Imports& imports = view.imports;
    const bool cancelled = imports.job.cancelled();
    std::optional<ImportRun> run = imports.job.take();
    if (!run) {
        return {};
    }
    rescan(view); // an import written is shown at once: the watch hears it a moment later
    if (cancelled) {
        imports.queue.put_back();
    } else {
        imports.queue.landed(run->end, view.assets);
        if (!run->end.why.empty()) {
            log::error(run->end.why);
        } else if (run->made) {
            log::info(std::format("imported {}", utf8(run->imports.front().filename())));
        }
    }
    return run->made ? std::move(run->imports) : std::vector<fs::path>();
}

} // namespace

std::vector<fs::path>
run_imports(ProjectView& view, const fs::path& checkout, bool held) {
    take_copied(view);
    start_copy(view);
    std::vector<fs::path> made = take_import(view);
    if (!held && !view.imports.taking.running()) {
        start_import(view, checkout);
    }
    return made;
}

void
give_way(ProjectView& view, const fs::path& scene) {
    const std::optional<fs::path>& running = view.imports.queue.running();
    const auto asset = running ? std::ranges::find(view.assets, *running, &project::Asset::path) : view.assets.end();
    if (asset == view.assets.end()) {
        return;
    }
    const std::vector<fs::path> drawn = project::scene_imports(scene);
    if (std::ranges::find_first_of(asset->imports, drawn) != asset->imports.end()) {
        view.imports.job.cancel();
    }
}

} // namespace loupe::window
