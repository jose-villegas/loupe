#include "window/files.hpp"

#include <SDL3/SDL.h>

#include <cstdint>
#include <format>
#include <mutex>
#include <string>
#include <string_view>
#include <utility>

#include "log/log.hpp"
#include "pack.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "source/source_mesh.hpp"

namespace loupe::window {

namespace {

// SDL_GetPrefPath's organization and application: the config folder's two names.
constexpr const char CONFIG_ORG[] = "autana";
constexpr const char CONFIG_APP[] = "loupe";

// The scene files and recordings loupe opens, as one dialog filter: extensions without
// the dot, ";" between them. SDL reads it until the callback, so it lives as
// long as the program.
const SDL_DialogFileFilter&
scene_filter() {
    const std::string_view scene_extension = SCENE_SUFFIX.substr(SCENE_SUFFIX.rfind('.') + 1);
    static const std::string pattern = [&scene_extension] {
        std::string all = std::string(PACK_SUFFIX.substr(1)) + ";" + std::string(scene_extension) + ";"
                          + std::string(RECORDING_SUFFIX.substr(1));
        for (const std::string_view suffix : source::suffixes()) {
            all.append(";").append(suffix.substr(1));
        }
        return all;
    }();
    static const SDL_DialogFileFilter filter = {.name = "Scenes, recordings and source meshes",
                                                .pattern = pattern.c_str()};
    return filter;
}

// A source mesh, by its extension.
const SDL_DialogFileFilter&
source_filter() {
    static const SDL_DialogFileFilter filter = {.name = "Source meshes", .pattern = "fbx;obj;glb;gltf"};
    return filter;
}

// A project file, by its extension: the dialogs' filter for Open Project... and Save Project As....
const SDL_DialogFileFilter&
project_filter() {
    static const SDL_DialogFileFilter filter = {.name = "Loupe projects", .pattern = "toml"};
    return filter;
}

// What the dialog's thread hands the window's.
struct Pending {
    std::mutex lock;
    bool showing = false;
    std::optional<std::filesystem::path> answer; // answer_next()'s
    std::optional<Browsed> picked;
};

Pending pending;

// `userdata` is the Dialog shown, as a number.
void SDLCALL
on_picked(void* userdata, const char* const* files, int /*filter*/) {
    const std::scoped_lock hold(pending.lock);
    pending.showing = false;
    if (files == nullptr) {
        log::error(std::format("no file dialog: {}", SDL_GetError()));
    } else if (files[0] != nullptr) {
        pending.picked =
            Browsed{.dialog = static_cast<Dialog>(reinterpret_cast<uintptr_t>(userdata)), .file = from_utf8(files[0])};
    }
}

} // namespace

void
browse(SDL_Window* window, Dialog dialog, const std::filesystem::path& at) {
    {
        const std::scoped_lock hold(pending.lock);
        if (pending.showing) {
            return;
        }
        if (std::optional<std::filesystem::path> answer = std::exchange(pending.answer, std::nullopt)) {
            pending.picked = Browsed{.dialog = dialog, .file = std::move(*answer)};
            return;
        }
        pending.showing = true;
    }
    // SDL copies the location before it returns.
    const std::string location = utf8(at);
    const char* start = location.empty() ? nullptr : location.c_str();
    // NOLINTNEXTLINE(performance-no-int-to-ptr): SDL hands the dialog back through a pointer.
    void* userdata = reinterpret_cast<void*>(static_cast<uintptr_t>(dialog));
    switch (dialog) {
        case Dialog::Scene:
            SDL_ShowOpenFileDialog(on_picked, userdata, window, &scene_filter(), 1, start, false);
            break;
        case Dialog::Project:
            SDL_ShowOpenFileDialog(on_picked, userdata, window, &project_filter(), 1, start, false);
            break;
        case Dialog::Reference:
            SDL_ShowOpenFileDialog(on_picked, userdata, window, &source_filter(), 1, start, false);
            break;
        case Dialog::SaveProject:
            SDL_ShowSaveFileDialog(on_picked, userdata, window, &project_filter(), 1, start);
            break;
        case Dialog::ProjectFolder:
        case Dialog::DemoFolder:
        case Dialog::AutanaFolder:
        case Dialog::TextureFolder: SDL_ShowOpenFolderDialog(on_picked, userdata, window, start, false); break;
    }
}

void
answer_next(const std::filesystem::path& file) {
    const std::scoped_lock hold(pending.lock);
    pending.answer = file;
}

std::optional<Browsed>
browsed() {
    const std::scoped_lock hold(pending.lock);
    return std::exchange(pending.picked, std::nullopt);
}

Folders
folders() {
    Folders found = {.exe_dir = exe_path().parent_path(), .config = {}};
    if (char* pref = SDL_GetPrefPath(CONFIG_ORG, CONFIG_APP)) {
        found.config = from_utf8(pref);
        SDL_free(pref);
    }
    return found;
}

} // namespace loupe::window
