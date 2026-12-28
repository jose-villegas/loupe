// The window's files through SDL: the system's file dialogs for a scene, a
// project and Save Project As..., and the folders the start panel reads. A
// dialog answers on its own thread, so the window asks for the answer each tick.
#pragma once

#include <cstdint>
#include <filesystem>
#include <optional>

#include "library.hpp"

struct SDL_Window;

namespace loupe::window {

// What a dialog is for: a scene file this build opens, a project file, where
// Save Project As... writes one, the folder a new project or a demo project
// goes in, the one a source file's images are in, an autana's for Packages,
// or a source to compare the scene with.
enum class Dialog : uint8_t {
    Scene,
    Project,
    SaveProject,
    ProjectFolder,
    DemoFolder,
    TextureFolder,
    AutanaFolder,
    Reference
};

// What the viewer picked in a dialog.
struct Browsed {
    Dialog dialog;
    std::filesystem::path file;
};

// Shows `dialog` over `window`, opening at `at` when given; one at a time.
void browse(SDL_Window* window, Dialog dialog, const std::filesystem::path& at = {});
// The next browse() shows nothing and picks `file`: a recipe has no one to pick one.
void answer_next(const std::filesystem::path& file);
// The file the viewer picked since the last call, once.
std::optional<Browsed> browsed();
// The folder loupe's executable is in, and its settings folder, made if
// missing: %APPDATA%\autana\loupe or ~/.local/share/autana/loupe. Each
// empty when the system does not say.
Folders folders();

} // namespace loupe::window
