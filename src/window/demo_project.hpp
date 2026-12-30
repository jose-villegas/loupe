// The demo project in the window: the dialog that copies autana's demo scenes
// to a folder a person picks, the copy and the refresh of one off the window's
// thread, and what a refresh could not do, said in the Viewport. The files are
// project/demos.hpp's.
#pragma once

#include <array>
#include <filesystem>
#include <optional>
#include <string>

#include "options.hpp"
#include "project/demos.hpp"
#include "window/background_job.hpp"

namespace loupe::window {

// The longest folder the dialog's field holds, in UTF-8 bytes.
constexpr size_t FOLDER_TEXT_SIZE = 1024;

struct DemoProject {
    // The dialog: to be opened this tick, its folder as typed, why its last
    // try failed, and what was asked of it this tick.
    bool ask = false;
    std::array<char, FOLDER_TEXT_SIZE> folder = {};
    std::string why;
    bool browse = false, go = false;
    bool close = false; // its project opened: it closes

    // A folder being made a copy, when it is none, then refreshed; `why` says
    // why there is no copy to open.
    struct Landed {
        std::filesystem::path folder;
        std::string why;
        project::DemosOpened opened;
    };

    BackgroundJob<Landed> job;
    // Keep a finished copy until the current close has an answer.
    std::optional<Landed> take(bool closing);
    bool from_dialog = false;     // the job is the dialog's, which says its refusal
    std::optional<Options> scene; // what opens once the copy has: a scene of it, when one was asked for

    // The open project's copy as it opened; none for another project.
    std::optional<project::DemosOpened> opened;
};

// The folder a demo project is offered in: Documents/Loupe/Autana demos, or
// under the home folder where the system names no Documents.
std::filesystem::path demos_folder();
// Opens the dialog on `folder` at the next draw_demo_dialog().
void ask_folder(DemoProject& demos, const std::filesystem::path& folder);
// The folder the dialog holds.
std::filesystem::path asked_folder(const DemoProject& demos);
// Starts making `folder` a copy, when it is none, and refreshing it.
void start_demos(DemoProject& demos, const std::filesystem::path& folder, bool from_dialog);
// The dialog while it is open: a folder, Browse..., and Copy and open, or Open
// for a folder that holds a copy already. It closes once the project opens.
void draw_demo_dialog(DemoProject& demos);
// Why the open demo project is not at this Loupe's demos: the edits that kept
// it, or what refused its refresh; nothing for one that is. True when Open a
// fresh copy was pressed.
bool draw_demo_notice(const project::DemosOpened& opened);
// The three scene shortcuts in an open demo project, before choosing a scene.
std::optional<std::filesystem::path> draw_demo_scenes(const std::filesystem::path& root);

} // namespace loupe::window
