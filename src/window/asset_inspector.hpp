// The Inspector on a Project file: its name, kind and path, an import's
// settings and scenes, or the probe settings and their scene's debug view.
#pragma once

#include <filesystem>
#include <optional>
#include <span>
#include <string>

#include "engine/frames.hpp"
#include "ui/list.hpp"
#include "window/editor.hpp"
#include "window/project_panel.hpp"

namespace loupe::window {

struct InspectorScene {
    Editor* editor;
    const Frames* frames;
    std::span<const DebugView> views;
    std::optional<int>& pick;
    ui::FoldedLists& folded;
};

// Reads settings off the window's thread, with logs and JSON in `folder`.
// Returns the scene the Inspector asked to open, if any.
std::optional<std::filesystem::path> draw_asset_inspector(ProjectView& view, const std::filesystem::path& folder,
                                                          const InspectorScene& scene);
// The import shown for the selected asset, its file's name and `reading`,
// `read` or `failed`; empty for none.
std::string import_read_state(const ProjectView& view);

} // namespace loupe::window
