// Files and folders from anywhere on disk, copied into a project's folder as
// they are dropped on it. Nothing is written over, and each comes whole: it is
// copied into a hidden folder first, then renamed into place.
#pragma once

#include <atomic>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

namespace loupe::project {

// What came of a drop: every file now in the project, those that were there
// already among them, and a line for each thing that was not taken.
struct TakenIn {
    std::vector<std::filesystem::path> files;
    std::vector<std::string> left;
};

// How much of a drop is copied: told by the thread that copies, read by the window's.
class CopyProgress {
  public:
    // A copy of `bytes` begins.
    void
    expect(std::uintmax_t bytes) {
        copied_ = 0;
        total_ = bytes;
    }

    void
    add(std::uintmax_t bytes) {
        copied_ += bytes;
    }

    void
    reset() {
        expect(0);
    }

    // The share copied; none before the drop's size is known.
    std::optional<float> fraction() const;

  private:
    std::atomic<std::uintmax_t> copied_ = 0, total_ = 0;
};

// Copies `dropped`, files and folders, into `folder`. An .obj brings the .mtl
// beside it and the textures that names, an import its source. A file whose name
// is taken by another is numbered; one that brings others gets a folder of its
// own, as they find each other by name. A request on `stop` ends it, within a
// file too, with what is in place by then. `progress`, when given, follows it.
TakenIn take_in(const std::vector<std::filesystem::path>& dropped, const std::filesystem::path& folder,
                const std::stop_token& stop = {}, CopyProgress* progress = nullptr);

} // namespace loupe::project
