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
#include "window/wait_notice.hpp"

namespace loupe::window {

// The demo sources a compare of `scene` lacks; none for a scene that draws a
// file Loupe does not read, as no compare of it opens.
std::vector<project::DemoSource> missing_sources(const std::filesystem::path& scene);
// Makes each of `missing` one kept, through `demos`; false, with `why` set, at the first that fails.
bool ensure_sources(project::DemoSources& demos, const std::vector<project::DemoSource>& missing, std::string* why,
                    const std::stop_token& stop);

// How the fetch of a scene's sources goes: its bar, without words while it is brief; none with none under way.
using SourceProgress = std::optional<WaitNotice>;

class SourceFetch {
  public:
    explicit SourceFetch(project::DemoSources& demos) : demos_(demos) {}

    // Fetches what `scene` lacks, unless that is under way.
    void start(const std::filesystem::path& scene);
    // Each tick: a fetch that failed is said in the log alone, as nobody asked for it.
    void take();
    // Ends `scene`'s fetch; Compare, or opening the scene again, starts it over.
    void cancel(const std::filesystem::path& scene);
    // The bar of the fetch of what `scene` lacks, whoever waits for it, timed
    // from the first `now_s` it is asked for at; none when nobody waits.
    SourceProgress progress(const std::filesystem::path& scene, double now_s);

    // The bars say `waited_s` from now on, not how long they waited, so that a picture of one is the same each time.
    void
    say_waited(std::optional<double> waited_s) {
        waited_s_ = waited_s;
    }

    // Ends every fetch and waits for it.
    void stop();

  private:
    struct Fetching {
        std::vector<project::DemoSource> missing;
        BackgroundJob<std::string> job; // why it failed; empty when it did not
        std::optional<double> since_s;  // when progress() first had one to give
    };

    project::DemoSources& demos_;
    std::map<std::filesystem::path, Fetching> scenes_;
    std::optional<double> waited_s_;
};

} // namespace loupe::window
