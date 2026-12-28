// The autanas Loupe fetched from a git address, each a folder of its own in
// one folder. Loupe made their .git, with no hooks and no filters, so
// Git may be asked about one before its code is trusted.
#pragma once

#include <atomic>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <string_view>

#include "packages/remote.hpp"
#include "packages/render_build.hpp"
#include "tools.hpp"

namespace loupe::packages {

// Where a fetched autana comes from, as its own .git keeps it.
struct Source {
    GitAddress address; // its `ref` the branch, tag or commit fetched
    RefKind kind = RefKind::Branch;
    bool by_default = false; // the branch was the repository's default
    std::string commit;      // the one Loupe last put there

    bool operator==(const Source&) const = default;
};

// Why a job on one failed when it could not say itself.
inline constexpr const char UNREADABLE[] = "It holds something Loupe cannot read; the Console says what.";

// "ADDRESS, branch main, commit 1a2b3c4d5".
std::string said(const Source& source);

// What a fetch is doing: the worker writes it, the window reads it.
class FetchProgress {
  public:
    // A line of Git's progress; any other is nothing.
    void read(std::string_view line);
    void reset();
    // How far the step under way is; none while that is not known.
    std::optional<float> fraction() const;
    // "Fetching", "Fetching, 43.1 MiB received" or "Writing the files".
    std::string label() const;

  private:
    std::atomic<float> fraction_{-1};
    std::atomic<double> mib_{0};
    std::atomic<bool> writing_{false};
};

// A branch's newest commit, fetched and not used yet.
struct Newer {
    bool moved = false; // it is another than the folder's
    Head head;
    std::string commit;
};

// Each call that can fail gives false or none, with `why` a sentence.
class Fetched {
  public:
    // In the package cache (packages.hpp).
    Fetched();
    explicit Fetched(std::filesystem::path folder);

    const std::filesystem::path&
    folder() const {
        return folder_;
    }

    // Where the autana in `folder` was fetched from; none for a folder that is not this folder's.
    std::optional<Source> source(const std::filesystem::path& folder) const;
    // The folder of what `address` names, fetched before; empty for none.
    std::filesystem::path find(const GitAddress& address) const;

    // Fetches `ref` of the remote, `by_default` when it is the default branch,
    // into a new folder here: its files at that one commit, no history, no
    // submodule (a renderer needs none), Git LFS files as pointers. An autana
    // whose renderer this Loupe cannot load is refused before its files are
    // fetched, one with a file that cannot be written after. Stopped or failed, it leaves nothing. The folder's name is one
    // `trust` does not hold.
    std::filesystem::path fetch(const Remote& remote, const Ref& ref, bool by_default, const RendererTrust& trust,
                                std::string* why) const;

    // Fetches the newest commit of `folder`'s branch and moves nothing. None
    // also when that commit does not fit this Loupe, or own_work() is not empty.
    std::optional<Newer> newest(const std::filesystem::path& folder, const Remote& remote, std::string* why) const;
    // Puts `folder` at `commit`, which newest() fetched; back where it was,
    // with `why` naming the file, when one cannot be written or deleted.
    bool move_to(const std::filesystem::path& folder, const std::string& commit, const Remote& remote,
                 std::string* why) const;

    // Finishes a move_to() that ended part way, as Loupe did, or takes it back;
    // false when neither can be done yet, or would overwrite a file changed
    // since. True for any other folder, at the cost of reading its record.
    bool finish_move(const std::filesystem::path& folder, std::string* why) const;

    // What is in `folder` that Loupe did not fetch, "changes in src/a.c and 2
    // more" or "commits of your own"; empty for nothing.
    std::string own_work(const std::filesystem::path& folder, const std::filesystem::path& scratch) const;

    // Takes `folder` out of there whole, for erase() or put_back(); empty when a program holds it.
    std::filesystem::path take_out(const std::filesystem::path& folder, std::string* why) const;
    bool put_back(const std::filesystem::path& taken, const std::filesystem::path& folder) const;
    // Deletes what take_out() gave.
    bool erase(const std::filesystem::path& taken) const;
    // Deletes what a Loupe that ended early left half fetched or half deleted.
    void sweep() const;

  private:
    // Puts `folder` at `commit`, over what is in it with `force`, or back at
    // its record's. The record says so until its files and it agree again.
    bool move(const Remote& remote, const std::filesystem::path& folder, const std::string& commit, bool force,
              std::string* why) const;

    std::filesystem::path folder_;
};

} // namespace loupe::packages
