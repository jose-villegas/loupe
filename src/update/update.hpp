// Loupe keeps itself current from its GitHub releases. At each window start,
// and when About's Check now asks, it asks on its own thread what the followed
// channel offers; a newer build is downloaded, checked against GitHub's
// SHA-256 digest and staged in <config>/update/<id>/, a folder for each folder
// a copy is installed in, so copies sharing a settings folder stay apart. About
// shows each step, and its Restart to update closes the window, puts the
// staged build in this copy's place and starts it (Updater). A local build
// (Channel::None) never asks. Every step is logged to the Console and
// <config>/loupe.log; nothing pops up.
#pragma once

#include <atomic>
#include <chrono>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <mutex>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <thread>
#include <vector>

#include <nlohmann/json_fwd.hpp>

#include "process.hpp"
#include "version.hpp"

namespace loupe::update {

// What a copy follows: nothing, the official releases, or the build of main.
enum class Follow : uint8_t { Off, Releases, Main };

// A copy of loupe: its id, its running executable, and loupe's settings folder.
struct Copy {
    BuildId id;
    std::filesystem::path exe;
    std::filesystem::path config;
};

// Whether `copy` can update at all: built for a channel, with a settings folder.
bool can_update(const Copy& copy);
// Whether `copy` asks `follow`'s channel: it can update, and `follow` is not Off.
bool asks(const Copy& copy, Follow follow);

// <config>/settings.txt's `updates=` line; when unset, the channel the copy
// was built for. Off for a copy that cannot update, whatever the file says.
Follow follow(const Copy& copy);
// Writes `follow` to <config>/settings.txt, keeping its other lines; false
// when it cannot be written.
bool set_follow(const Copy& copy, Follow follow);

// What a channel offers this copy: its release's tag, its version (from a
// v<version> tag; empty for the main build), its commit (asked for the main
// build only), and the one download for this copy with its SHA-256.
struct Offer {
    std::string tag, version, commit, name, url, sha256;
    uintmax_t bytes = 0;
};

// The end of this copy's download's name: the setup for an installed copy,
// the portable archive otherwise.
std::string_view asset_suffix(const Copy& copy);
// `release`, GitHub's JSON for one release, as an offer of its asset named
// with `suffix`; none, with `why`, when it has no such asset or no digest.
std::optional<Offer> parse_offer(const nlohmann::json& release, std::string_view suffix, std::string* why);
// Whether `offer` replaces `id` on `follow`'s channel: a release of a higher
// version, or a main build of another commit. Never on Off.
bool is_newer(const Offer& offer, const BuildId& id, Follow follow);

// Fetches `url`, asking for `accept`, into `out`; false with `why` when it failed.
using Fetch = std::function<bool(const std::string& url, const std::string& accept, const std::filesystem::path& out,
                                 std::string* why)>;
// A Fetch through the system's curl, its output into `log`; a request on
// `stop` ends a fetch under way. However long it takes, only one that stalls,
// under 1 KB a second for `stalled_s`, is given up on; curl tries it twice more.
Fetch curl(const std::filesystem::path& log, const std::stop_token& stop = {}, int stalled_s = 60);

// What the release tagged `tag` (the latest one for an empty tag) offers as its
// asset named with `suffix`, asked through `fetch`, GitHub's answer kept in the
// file `answer`; none, with `why` set, when it does not say.
std::optional<Offer> ask_release(const std::string& tag, std::string_view suffix, const Fetch& fetch,
                                 const std::filesystem::path& answer, std::string* why);
// `offer`'s download as the file `out`, checked against its SHA-256; false,
// with `why` set and no file left, when it did not come whole.
bool download(const Offer& offer, const Fetch& fetch, const std::filesystem::path& out, std::string* why);

// Where an update stands, as About shows it.
enum class State : uint8_t {
    Off,         // a local build, Off, or no settings folder
    Idle,        // nothing checked yet
    Cancelled,   // Cancel ended the last check
    Checking,    // asking what the channel offers
    UpToDate,    // the channel offers nothing newer
    Downloading, // a newer build on its way
    Ready,       // a newer build staged, Restart to update puts it in
    Failed,      // a check or a restart that did not go through
};

// The state and what it is about: the build offered (its version, or its tag
// for the main build, and its commit, short, when known), or why it failed.
struct Status {
    State state = State::Off;
    std::string version, commit, why;
    uintmax_t bytes = 0;
    std::optional<float> fraction = {};
    double elapsed_s = 0;
};

// Told each step of a check: Checking, Downloading, then where it ended.
using Report = std::function<void(const Status&)>;

// One check of `follow`'s channel through `fetch`; stages a newer, verified
// build, and clears the stage when nothing is newer. What it did, as one line
// for the log.
std::string check(const Copy& copy, Follow follow, const Fetch& fetch, const Report& report = {});
// The build staged for `copy` on `follow`'s channel, by this copy and still
// newer, as Ready; none otherwise.
std::optional<Status> staged(const Copy& copy, Follow follow);

// Starts `program` with `args` without waiting: start_unwaited(), or a test's stand-in.
using Launch = std::function<bool(const std::filesystem::path& program, const std::vector<std::string>& args)>;

// Puts the staged build in place of `copy` when it is newer on `follow`'s
// channel, and clears it otherwise. A portable copy's files are replaced from
// the archive, each renamed aside first and all put back if one cannot be;
// an installed copy's setup is started through `launch`, silent and told to
// start Loupe again when done, asking Windows for elevation; it cannot be
// changed from its hash to its start (run_verified()). False with `why` empty
// when nothing is staged, or set when nothing was swapped.
bool apply_staged(const Copy& copy, Follow follow, std::string* why, const Launch& launch = start_unwaited);

// A Fetch for one check, which `stop` ends.
using MakeFetch = std::function<Fetch(const std::stop_token& stop)>;
// curl() for `copy`'s checks, its output into <config>/update/.
MakeFetch curl_checks(const Copy& copy);

// The update as the window drives it: the channel `copy` follows, and one
// check of it at a time on its own thread, its Status read from the window's
// at any time.
class Updater {
  public:
    // At first Off when `copy` does not ask (asks()); else Ready with a build
    // staged before (staged()), or Idle.
    Updater(Copy copy, MakeFetch make_fetch, Launch launch);
    Updater(const Updater&) = delete;
    Updater& operator=(const Updater&) = delete;
    Updater(Updater&&) = delete;
    Updater& operator=(Updater&&) = delete;
    // Stops a check under way.
    ~Updater();

    Status status() const;
    Follow follow() const;
    // Follows `follow` from now on: saved (set_follow()), a check under way
    // stopped, and the new channel checked; Off shows Off. False when it
    // cannot be saved.
    bool set_follow(Follow follow);
    // Checks the channel followed on its own thread, logged; nothing while a
    // check is under way, or when the copy does not ask.
    void check();
    // Asks a check under way to end, without waiting for it: Ready with a
    // build staged before, else Cancelled.
    void cancel();
    // Stops a check under way and puts the staged build in (apply_staged()),
    // then starts it: a portable copy's new executable, through `launch`; an
    // installed copy's setup starts it when done. Run once the window's loop
    // has ended. False with `why`, which the status shows as Failed and the
    // next start's settle() says.
    bool restart(std::string* why);

  private:
    void set(const Status& status);
    void stop();

    Copy copy_;
    std::filesystem::path part_;
    MakeFetch make_fetch_;
    Launch launch_;
    mutable std::mutex lock_;
    Status status_;
    std::chrono::steady_clock::time_point started_;
    Follow follow_ = Follow::Off;
    std::atomic<bool> cancelled_ = false;
    // Last: stopped and joined before the members it reads go.
    std::jthread thread_;
};

// At start: removes what the last swap set aside; "Updated to <version> (<commit>)"
// when `copy` is a build swapped in since the last start, or "The last update
// did not go in: <why>" after a Restart to update that failed or left `copy` as it was.
std::optional<std::string> settle(const Copy& copy);
// `line` in Loupe's log, from "update".
void log(const std::string& line);

} // namespace loupe::update
