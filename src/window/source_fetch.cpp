#include "window/source_fetch.hpp"

#include <algorithm>
#include <utility>

#include "log/log.hpp"
#include "project/project.hpp"
#include "source/source_mesh.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

std::vector<project::DemoSource>
missing_sources(const fs::path& scene) {
    std::vector<project::DemoSource> missing;
    for (const project::DrawnMesh& drawn : project::drawn_meshes(scene)) {
        if (!source::reads(drawn.source)) {
            continue;
        }
        std::optional<project::DemoSource> source = project::missing_source(drawn.source);
        if (source && std::ranges::find(missing, source->name, &project::DemoSource::name) == missing.end()) {
            missing.push_back(std::move(*source));
        }
    }
    return missing;
}

bool
ensure_sources(project::DemoSources& demos, const std::vector<project::DemoSource>& missing, std::string* why,
               const std::stop_token& stop) {
    return std::ranges::all_of(missing, [&](const auto& source) { return demos.ensure(source, why, stop); });
}

void
SourceFetch::start(const fs::path& scene) {
    Fetching& fetching = scenes_[scene];
    if (fetching.job.running()) {
        return;
    }
    fetching.missing = missing_sources(scene);
    if (fetching.missing.empty() || !demos_.fetches()) {
        return;
    }
    fetching.job.start([&demos = demos_, missing = fetching.missing](const std::stop_token& stop) {
        std::string why;
        (void)ensure_sources(demos, missing, &why, stop);
        return why;
    });
}

void
SourceFetch::take() {
    for (auto& [scene, fetching] : scenes_) {
        const bool cancelled = fetching.job.cancelled();
        if (const auto why = fetching.job.take(); why && !why->empty() && !cancelled) {
            log::warn(*why);
        }
    }
}

void
SourceFetch::cancel(const fs::path& scene) {
    if (const auto found = scenes_.find(scene); found != scenes_.end()) {
        found->second.job.cancel();
    }
}

SourceProgress
SourceFetch::progress(const fs::path& scene, double now_s) {
    const auto found = scenes_.find(scene);
    if (found == scenes_.end()) {
        return std::nullopt;
    }
    for (const project::DemoSource& source : found->second.missing) {
        if (const auto progress = demos_.progress(source.name)) {
            std::optional<double>& since_s = found->second.since_s;
            since_s = since_s.value_or(now_s);
            return ui::wait_notice(progress->doing, waited_s_.value_or(now_s - *since_s), progress->fraction);
        }
    }
    found->second.since_s.reset();
    return std::nullopt;
}

void
SourceFetch::stop() {
    for (auto& [scene, fetching] : scenes_) {
        fetching.job.stop();
    }
}

} // namespace loupe::window
