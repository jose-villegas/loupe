// Update and Remove on a row of Packages that Loupe fetched. Update brings the
// branch's newest commit, says what it is, and moves to it once told to; a tag
// and a commit stay. Remove deletes the folder, asking first when something in
// it is the user's own. Git runs off the window's thread.
#pragma once

#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>

#include "packages/fetched.hpp"
#include "packages/packages.hpp"
#include "window/background_job.hpp"

namespace loupe::window {

// The bar of a fetch under way, or of one being stopped; true when Cancel was pressed.
bool draw_fetch_notice(const packages::FetchProgress& progress, double elapsed_s, bool cancelled);

class FetchedRow {
  public:
    // What step() leaves to the window, about folder().
    enum class Act : uint8_t { None, Move, Remove };

    // Each tick, before the draws: does what was pressed and takes what has landed.
    Act step(const packages::Fetched& store);

    const std::filesystem::path&
    folder() const {
        return folder_;
    }

    // The commit to move to.
    const std::string&
    commit() const {
        return commit_;
    }

    // Presses Remove on `folder`'s row.
    void remove(const std::filesystem::path& folder);
    // Whether Git looks at a row: neither Update nor Remove starts meanwhile.
    bool busy() const;
    // Update on `copy`'s row, held while `held`, or the commit it found and whether to use it.
    void draw_update(const packages::Copy& copy, bool held);
    // What the last Update on `copy`'s row said, under its buttons.
    void draw_said(const packages::Copy& copy) const;

    // Whether Remove waits for an answer, which draw_removal() asks for in the rows' place.
    bool
    asks_removal() const {
        return !own_.empty();
    }

    void draw_removal();
    // What is asked, or was said by the last Update; empty for nothing.
    std::string notice() const;
    // Ends Git, and waits for it.
    void stop();

  private:
    enum class Pressed : uint8_t { None, Look, Take, Keep, Delete };

    struct Found {
        std::optional<packages::Newer> newer;
        std::string why = packages::UNREADABLE;
    };

    struct OwnWork {
        std::string what = "what Loupe cannot read"; // a look that failed must not delete it
    };

    std::string newer_text(const packages::Newer& newer) const;
    void draw_newer(const packages::Newer& newer, bool held);
    std::string removal_text() const;

    std::filesystem::path folder_;
    packages::Source source_; // folder_'s, before it moves
    std::string commit_, said_, own_;
    bool failed_ = false; // what said_ says
    std::optional<packages::Newer> newer_;
    Pressed pressed_ = Pressed::None;
    bool remove_ = false;
    int reveal_ = 0;                   // frames left to scroll to the answers of what was found
    packages::FetchProgress progress_; // before the job, which writes it
    BackgroundJob<Found> look_;
    BackgroundJob<OwnWork> own_work_;
};

} // namespace loupe::window
