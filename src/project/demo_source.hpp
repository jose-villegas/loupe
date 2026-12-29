// The source files of a demo scene, which its copy (project/demos.hpp) holds as
// Git LFS pointers. The files themselves are one archive a demo on Loupe's
// releases (tools/ci/demo_sources.py), fetched once into the package cache and
// read there, so the copy stays as it was made. The list the copy was made
// with names the archive and checks each file of it: another Loupe finds it
// there, and only a source that changed is fetched again.
#pragma once

#include <chrono>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <map>
#include <mutex>
#include <optional>
#include <stop_token>
#include <string>

#include "update/update.hpp"

namespace loupe::project {

// The release that holds the archives; none is ever taken off it, as an older Loupe still asks for its own.
inline constexpr char SOURCES_TAG[] = "demo-sources";

// Whether `file` is what Git LFS leaves in place of a file it has not fetched.
bool lfs_pointer(const std::filesystem::path& file);

// A demo's source as its copy lists it.
struct DemoSource {
    std::string demo;             // its folder's name: "bistro"
    std::string name;             // its archive's, without .tar.gz: "bistro-source-0123456789abcdef"
    std::filesystem::path folder; // where it is kept once fetched
    std::filesystem::path file;   // the file asked for, under `folder`
    // Each file's path in it, and the SHA-256 the copy lists: the file's own, or its pointer's.
    std::map<std::string, std::string, std::less<>> files;
};

// The source `file` belongs to; none for one in no demo's copy, or outside its source folder.
std::optional<DemoSource> demo_source_of(const std::filesystem::path& file);
// The source `file` stands for as a pointer, while it is not kept yet; none for any other file.
std::optional<DemoSource> missing_source(const std::filesystem::path& file);

// Fetches demos' sources, from any thread.
class DemoSources {
  public:
    // Makes what fetches one source, its output into `log`, ended by `stop`: update::curl().
    using MakeFetch = std::function<update::Fetch(const std::filesystem::path& log, const std::stop_token& stop)>;

    // How a fetch under way goes: what it does, "Fetching Bistro's source", the
    // share downloaded while that is known, and how long it has taken.
    struct Progress {
        std::string doing;
        std::optional<float> fraction;
        double elapsed_s = 0;
    };

    // Without a `fetch` nothing is downloaded, as in a test's window.
    explicit DemoSources(MakeFetch fetch = {}) : fetch_(std::move(fetch)) {}

    // Fetches through `fetch` from now on.
    void use(MakeFetch fetch);
    bool fetches() const;
    // Makes `source` one kept, unless it is or the checkout this build uses
    // holds it: downloaded, each file checked, and put in place whole or not
    // at all. By one at a time of any Loupe's, the others waiting for it and
    // then trying themselves if it failed. False, with `why` set, when it
    // cannot be had, or when `stop` is requested.
    bool ensure(const DemoSource& source, std::string* why, const std::stop_token& stop = {});
    // How the fetch of the source `name` goes; none while no one here waits for it.
    std::optional<Progress> progress(const std::string& name) const;

  private:
    // A source being waited for by `waiting` threads here, the one that has its
    // turn writing the download `part`, of `bytes` once those are known.
    struct UnderWay {
        std::string demo;
        int waiting = 0;
        std::filesystem::path part;
        uintmax_t bytes = 0;
        bool unpacking = false;
        std::chrono::steady_clock::time_point since = std::chrono::steady_clock::now();
    };

    class Waiting;

    // `source`'s archive as the file `archive`.
    bool get(const DemoSource& source, const std::filesystem::path& archive, std::string* why,
             const std::stop_token& stop);

    mutable std::mutex lock_;
    MakeFetch fetch_;
    std::map<std::string, UnderWay, std::less<>> under_way_;
};

} // namespace loupe::project
