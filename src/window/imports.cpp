#include "window/imports.hpp"

#include <algorithm>
#include <format>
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
    std::vector<std::string> lines = taken->left;
    for (const fs::path& file : taken->files) {
        if (project::kind_of(file) != project::AssetKind::Source || project::locked(file)) {
            continue;
        }
        view.imports.queue.want(file);
        if (std::string why = project::import_refused(file); !why.empty()) {
            lines.push_back(std::move(why));
        }
    }
    std::string left;
    for (const std::string& line : lines) {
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
        return project::take_in(drop.files, drop.into, stop);
    });
    imports.drops.pop_front();
}

// The imports of `source`, a new one when it has none; none, with `why` set, when that cannot be made.
std::vector<fs::path>
imports_of(ProjectView& view, const fs::path& source, std::string* why) {
    const auto asset = std::ranges::find(view.assets, source, &project::Asset::path);
    if (asset != view.assets.end() && !asset->imports.empty()) {
        return asset->imports;
    }
    const std::optional<fs::path> made = project::create_import(source, why);
    if (!made) {
        return {};
    }
    rescan(view); // shown at once: the watch hears it a moment later
    return {*made};
}

void
start_import(ProjectView& view, const fs::path& checkout) {
    Imports& imports = view.imports;
    const std::optional<fs::path> source = imports.queue.next(project::ImportQueue::Clock::now());
    if (!source) {
        return;
    }
    std::string why;
    imports.running = imports_of(view, *source, &why);
    if (imports.running.empty()) {
        log::error(why);
        imports.queue.landed(why);
        return;
    }
    imports.queue.began(imports.running);
    imports.job.start([files = imports.running, checkout, folder = imports_folder()](const std::stop_token& stop) {
        project::Imported all;
        for (const fs::path& import : files) {
            const project::Imported one = project::make_import(import, checkout, folder, stop);
            all.made |= one.made;
            all.why += (all.why.empty() || one.why.empty() ? "" : "\n") + one.why;
        }
        return all;
    });
}

} // namespace

std::vector<fs::path>
run_imports(ProjectView& view, const fs::path& checkout, bool held) {
    Imports& imports = view.imports;
    take_copied(view);
    start_copy(view);
    std::vector<fs::path> made;
    if (const std::optional<project::Imported> landed = imports.job.take()) {
        std::vector<fs::path> files = std::exchange(imports.running, {});
        imports.queue.landed(landed->why);
        if (!landed->why.empty()) {
            log::error(landed->why);
        } else if (landed->made) {
            log::info(std::format("imported {}", utf8(files.front().filename())));
        }
        if (landed->made) {
            made = std::move(files);
        }
    }
    if (!held && !imports.taking.running()) {
        start_import(view, checkout);
    }
    return made;
}

} // namespace loupe::window
