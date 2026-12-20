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
    // Follows a source renamed in Loupe: it is not a new one.
    void renamed(const Renamed& renamed);
    // The next source to import, taken as running until landed(); none while
    // one is, or until the files have settled.
    std::optional<std::filesystem::path> next(Clock::time_point now);
    // The running one is made by `imports`, from its files as they are now: it
    // is not run again for a change that leaves them so, such as its own writes.
    void began(const std::vector<std::filesystem::path>& imports);
    // The running one is done; `why` says why it failed, empty when it did not.
    void landed(const std::string& why);
    // Whether one is waiting or running.
    bool busy() const;
    State state(const std::filesystem::path& source) const;
    // Every source that stands at anything but None.
    const std::map<std::filesystem::path, State>& states() const;

  private:
    // `asset`, a source, as scanned after a change to its files, or `fresh`: come since, with no import yet.
    void follow_source(const Asset& asset, bool fresh);
    void queue(const std::filesystem::path& source);

    bool takes_new_ = false;
    std::set<std::filesystem::path> known_; // the sources of the last scan
    std::set<std::filesystem::path> fresh_; // those that came since and have no import yet
    std::deque<std::filesystem::path> waiting_;
    std::optional<std::filesystem::path> running_;
    std::map<std::filesystem::path, State> states_;
    std::map<std::filesystem::path, std::string> made_from_; // the stamps of each one's files when it last ran
    Clock::time_point changed_at_;
};

} // namespace loupe::project
