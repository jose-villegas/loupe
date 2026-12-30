// The Inspector's asset mode, shown while the one selection is an asset of
// the Project panel: its name, kind and path, then, for an import or a source
// an import names, the import's settings as autana's import_edit.py reads
// them, read-only: a validity line, a row per key under each table in
// the file's order, and the scenes that use it, each a link that opens it.
#pragma once

#include <filesystem>
#include <optional>
#include <string>

#include "window/project_panel.hpp"

namespace loupe::window {

// The selected asset in the Inspector, its import read into `folder` (its log
// and JSON) off the window's thread the first time it shows after a scan, a bar
// in its rows' place meanwhile. A row clicked copies its value. The scene a
// Used by link asked to open, if any.
std::optional<std::filesystem::path> draw_asset_inspector(ProjectView& view, const std::filesystem::path& folder);
// The import shown for the selected asset, its file's name and `reading`,
// `read` or `failed`; empty for none.
std::string import_read_state(const ProjectView& view);

} // namespace loupe::window
