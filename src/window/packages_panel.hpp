// The Packages panel (Window > Packages, Ctrl+Shift+P): a row per copy of a
// package Loupe runs the tools of (packages/packages.hpp), with its commit,
// how its pack formats stand against this Loupe's, whether its tree is clean,
// the projects that use it; under it, the selected copy's details, its
// Refresh, Use for this project and Use bundled for this project, as Unity's Package Manager. Refresh runs off the window's thread;
// the panel says it is running and, after, what it did.
#pragma once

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
};

struct Packages {
    bool open = false;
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
    bool use_bundled = false;       // Use bundled for this project was pressed on the selected row this tick
};

// Runs `job` as the panel's listing, or as a Refresh with the listing after it
// (`refreshing`). A listing asked for while it runs (`listed` set false)
// starts once it lands: the job read the uses before that change.
void start_listing(Packages& panel, std::function<Listed(std::stop_token)> work, bool refreshing);
// Whether a listing is asked for and no job runs.
bool listing_due(const Packages& panel);
// The job's result once it has landed, its rows now the panel's; none while
// it runs or with none running.
std::optional<Listed> take_listing(Packages& panel);

// What a row offers the open project: nothing (the bundled copy, or no
// project), Use for this project (another checkout), or that its tools run
// from it already.
enum class UseOffer : uint8_t { None, Use, InUse };
// Its name for a recipe: empty, "use" or "in use".
std::string_view name(UseOffer offer);
// What `copy`'s row offers the open project, whose tools run from `project`
// (none with no project open).
UseOffer use_offer(const packages::Copy& copy, const std::optional<std::filesystem::path>& project);
// Whether `copy`'s row offers Use bundled for this project: the row of the
// checkout the open project's tools run from (`project`).
bool offers_bundled(const packages::Copy& copy, const std::optional<std::filesystem::path>& project);
// The same build and Cancel control in Packages and a waiting viewport.
std::string draw_renderer_wait(Packages& panel);
// The panel's contents, inside its window; `project` the checkout the open
// project's tools run from, none with no project open.
void draw_packages(Packages& panel, const std::optional<std::filesystem::path>& project);

} // namespace loupe::window
