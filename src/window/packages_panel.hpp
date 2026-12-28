// The Packages panel (Window > Packages, Ctrl+Shift+P): a row per copy of a
// package Loupe runs the tools of (packages/packages.hpp), with where it comes
// from, its branch and last commit, how its pack formats stand against this
// Loupe's and the projects that use it; Add..., which takes a folder; and the
// selected copy's details, Use for this project, Refresh and Remove. Refresh
// runs off the window's thread; the panel says it is running and, after, what
// it did.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

#include "engine/renderer.hpp"
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "window/background_job.hpp"

namespace loupe::window {

// What a listing, or a Refresh and the listing after it, brought.
struct Listed {
    std::vector<packages::Copy> copies;
    std::string refreshed;        // what Refresh did, or why it did not; empty for a listing alone
    bool moved = false;           // Refresh moved `folder`
    std::filesystem::path folder; // the checkout Refresh was pressed on
};

struct Prepared {
    std::filesystem::path folder;
    std::string why;
    RendererPtr renderer;
    bool drop_line = false; // once in use, its line leaves the project's file
};

// How long an Add... field's text may be.
inline constexpr size_t ADDRESS_SIZE = 1024;

// Add...'s field while it shows, why its last try was refused, and what was
// pressed this tick.
struct AddAutana {
    bool shown = false;
    std::array<char, ADDRESS_SIZE> address = {};
    std::string why;
    bool looking = false; // Add was pressed, and the folder is being looked at
    bool browse = false, add = false;
};

// The open project's side of the panel. Its folders are as the rows have them,
// links followed, so the panel compares names and reads no disk.
struct ProjectAutana {
    std::filesystem::path tools; // the folder its tools run from; empty for the bundled autana
    std::filesystem::path named; // the folder its file names; empty for none
    bool asked = false;          // which one to use waits for the user's answer, or a look at it
};

struct Packages {
    bool open = false;
    AddAutana adding;
    std::filesystem::path select; // the folder whose row is selected once it is listed; empty for none
    std::vector<packages::Copy> copies;
    bool listed = false;       // the rows are listed, or being listed; false asks for a listing
    BackgroundJob<Listed> job; // a listing or a Refresh, off the window's thread
    packages::BuildProgress progress;
    BackgroundJob<Prepared> preparing;
    std::filesystem::path renderer_folder;
    FormatVersions reader;
    std::filesystem::path confirm;
    bool confirm_refresh = false;
    std::filesystem::path failed;
    std::string failure;
    std::string status; // the renderer notice drawn above the rows
    bool confirmed = false;
    bool refreshing = false;        // `job` is a Refresh
    bool opening = false;           // a scene's pack builds on the tools Refresh and Use would change
    std::string refreshed;          // what the last Refresh did, or why it did not
    std::optional<size_t> selected; // the row the details show
    bool refresh = false;           // Refresh was pressed on the selected row this tick
    bool use = false;               // Use for this project was pressed on the selected row this tick
    bool remove = false;            // Remove was pressed on the selected row this tick
    bool drop_line = false;         // Remove the line, from the project's file, was pressed this tick
};

// Runs `job` as the panel's listing, or as a Refresh with the listing after it
// (`refreshing`). A listing asked for while it runs (`listed` set false)
// starts once it lands: the job read the uses before that change.
void start_listing(Packages& panel, std::function<Listed(std::stop_token)> work, bool refreshing);
// Whether a listing is asked for and no job runs.
bool listing_due(const Packages& panel);
// The job's result once it has landed, its rows now the panel's and the
// folder selected before still selected; none while it runs or with none running.
std::optional<Listed> take_listing(Packages& panel);

// What a row offers the open project: nothing (no project), Use for this
// project, or that its tools run from it already.
enum class UseOffer : uint8_t { None, Use, InUse };
// Its name for a recipe: empty, "use" or "in use".
std::string_view name(UseOffer offer);
// What `copy`'s row offers the open project (none with no project open).
UseOffer use_offer(const packages::Copy& copy, const std::optional<ProjectAutana>& project);
// The same build and Cancel control in Packages and a waiting viewport.
std::string draw_renderer_wait(Packages& panel);
// The window's width and height when it first opens, its panels drawn at
// `scale`: its rows, Add...'s field and the selected row's details, inside `room`.
std::array<float, 2> first_size(float scale, const std::array<float, 2>& room);
// The panel's contents, inside its window; `project` none with no project open.
void draw_packages(Packages& panel, const std::optional<ProjectAutana>& project);

} // namespace loupe::window
