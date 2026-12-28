// The New Project dialog: a name and the folder it goes in. The files are
// project/authoring.hpp's.
#pragma once

#include <array>
#include <cstddef>
#include <filesystem>
#include <string>

namespace loupe::window {

// The longest name and folder the dialog's fields hold, in UTF-8 bytes.
constexpr size_t PROJECT_NAME_SIZE = 128;
constexpr size_t PROJECT_LOCATION_SIZE = 1024;

struct NewProject {
    bool ask = false;   // to be opened this tick
    bool close = false; // its project opened: it closes
    std::array<char, PROJECT_NAME_SIZE> name = {};
    std::array<char, PROJECT_LOCATION_SIZE> location = {};
    std::string why;                 // why its last try failed
    bool browse = false, go = false; // what was asked of it this tick
};

// Opens the dialog at the next draw_new_project(), its name one no project in Documents/Loupe has.
void ask_new_project(NewProject& dialog);
// Puts `folder`, what Browse... picked, in its Location.
void set_location(NewProject& dialog, const std::filesystem::path& folder);
// The folder the project goes in: Location's folder by its name.
std::filesystem::path new_project_folder(const NewProject& dialog);
// The dialog while it is open: Name, Location, Browse..., Create and Cancel,
// and the folder it makes or why it cannot.
void draw_new_project(NewProject& dialog);

} // namespace loupe::window
