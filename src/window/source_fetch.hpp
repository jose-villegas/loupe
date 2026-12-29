// The open demo scene's source, fetched in the background so that Compare finds
// it there (project/demo_source.hpp). A scene opens without waiting for it, and
// opening another one leaves it under way.
#pragma once

#include <filesystem>
#include <map>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

#include "project/demo_source.hpp"
#include "window/background_job.hpp"

namespace loupe::window {

// The demo sources a compare of `scene` lacks; none for a scene that draws a
// file Loupe does not read, as no compare of it opens.
std::vector<project::DemoSource> missing_sources(const std::filesystem::path& scene);
// Makes each of `missing` one kept, through `demos`; false, with `why` set, at the first that fails.
bool ensure_sources(project::DemoSources& demos, const std::vector<project::DemoSource>& missing, std::string* why,
                    const std::stop_token& stop);

class SourceFetch {
  public:
    explicit SourceFetch(project::DemoSources& demos) : demos_(demos) {}

    project::DemoSources&
    demos() const {
        return demos_;
    }

    // Fetches what `scene` lacks, unless that is under way.
    void start(const std::filesystem::path& scene);
    // Each tick: a fetch that failed is said in the log alone, as nobody asked for it.
    void take();
    // Ends `scene`'s fetch; Compare, or opening the scene again, starts it over.
    void cancel(const std::filesystem::path& scene);
    // How the fetch of what `scene` lacks goes, whoever waits for it; none when nobody does.
    std::optional<project::DemoSources::Progress> progress(const std::filesystem::path& scene) const;
    // Ends every fetch and waits for it.
    void stop();

  private:
    struct Fetching {
        std::vector<project::DemoSource> missing;
        BackgroundJob<std::string> job; // why it failed; empty when it did not
    };

    project::DemoSources& demos_;
    std::map<std::filesystem::path, Fetching> scenes_;
};

} // namespace loupe::window
