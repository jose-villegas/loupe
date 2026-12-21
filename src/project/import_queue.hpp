// Which of a project's source meshes are to be imported, and how each stands,
// as its watch reports the files: the Project panel runs them one at a time
// (window/imports.hpp). A source that comes into the project is imported on its
// own, and one imported before is again when its files change. Those there when
// the project opens are left until they change, or are asked for.
#pragma once

#include <chrono>
#include <cstdint>
#include <deque>
#include <filesystem>
#include <map>
#include <optional>
#include <set>
#include <string>
#include <vector>

#include "project/project.hpp"

namespace loupe::project {

// How a source stands; Refused is one autana's importer cannot read as it is.
enum class ImportStage : uint8_t { None, Waiting, Importing, Imported, Failed, Refused };

// `stage` as a recipe reads it: waiting, importing, imported, failed, refused; empty for None.
const char* stage_name(ImportStage stage);

// What `source` is made from by `imports`, as the files stand now: the same for
// files moved together, and other for any that changed, came or went.
std::string import_stamps(const std::filesystem::path& source, std::vector<std::filesystem::path> imports);

// How a run ended. One with no import got none, and waits for its files to change.
struct ImportEnd {
    std::string made_from; // import_stamps() as it began
    bool no_import = false;
    std::string why; // why it failed, empty when it did not
};

class ImportQueue {
  public:
    using Clock = std::chrono::steady_clock;
    // How long the files stay as they are before an import starts: a program
    // that saves or copies a mesh writes its materials and textures after it.
    static constexpr std::chrono::milliseconds SETTLE{1000};

    // How a source stands, and why for one that failed or was refused.
    struct State {
        ImportStage stage = ImportStage::None;
        std::string why;
    };

    // Starts with the sources of `assets` known. With `takes_new`, those that
    // come later are imported on their own; without, only those asked for.
    void open(const std::vector<Asset>& assets, bool takes_new);
    // Imports those that come from now on, as open() with `takes_new` does.
    void take_new();
    // `assets` as scanned after the watch heard `changed`.
    void follow(const std::vector<Asset>& assets, const std::vector<std::filesystem::path>& changed,
                Clock::time_point now);
    // Asks for `source` whatever it was before.
    void want(const std::filesystem::path& source);
    // Follows sources renamed in Loupe: they stand as they did, and are not new
    // ones. Whether the running one moved, whose run then misses its files.
    bool renamed(const Renamed& renamed);
    // The next source to import, taken as running until landed() or put_back();
    // none while one is, or until one's own files have settled.
    std::optional<std::filesystem::path> next(Clock::time_point now);
    // The running one is done. Heard to change meanwhile, it runs again, but not
    // for a change that leaves its files as they were, such as its own writes;
    // `assets` as last scanned.
    void landed(const ImportEnd& end, const std::vector<Asset>& assets);
    // The running one was stopped before it was done: it is the next again.
    void put_back();
    const std::optional<std::filesystem::path>& running() const;
    // Whether one is waiting or running.
    bool busy() const;
    State state(const std::filesystem::path& source) const;
    // Every source that stands at anything but None.
    const std::map<std::filesystem::path, State>& states() const;

  private:
    // What a source's files were, by these imports of it, and since when.
    struct Settling {
        std::string stamps;
        std::vector<std::filesystem::path> imports;
        Clock::time_point since;
    };

    // Whether the files of the waiting `source` are as they were a while ago. Looked
    // at again, as a long copy may be heard only as it begins and ends.
    bool settled(const std::filesystem::path& source, Clock::time_point now);

    // `asset`, a source, as scanned after a change to its files, or `fresh`: come since, with no import yet.
    void follow_source(const Asset& asset, bool fresh, Clock::time_point now);
    void queue(const std::filesystem::path& source);

    bool takes_new_ = false;
    std::set<std::filesystem::path> known_; // the sources of the last scan
    std::set<std::filesystem::path> fresh_; // those that came since and have no import yet
    std::set<std::filesystem::path> asked_; // those wanted, followed with no `takes_new` too
    std::deque<std::filesystem::path> waiting_;
    std::optional<std::filesystem::path> running_;
    std::map<std::filesystem::path, State> states_;
    // import_stamps() of each as it last ran, or as the project opened.
    std::map<std::filesystem::path, std::string> made_from_;
    std::map<std::filesystem::path, Settling> settling_; // those waiting whose files were heard to change
};

} // namespace loupe::project
