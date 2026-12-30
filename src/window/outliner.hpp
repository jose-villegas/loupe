// The Outliner tree indexes the scene's objects. A source file uses just the leaf rows.
#pragma once

#include <cstddef>
#include <span>
#include <string>
#include <vector>

#include "editor/doc.hpp"
#include "imgui.h"
#include "window/outliner_menu.hpp"

namespace loupe::window {

struct ObjectTree {
    std::vector<std::vector<size_t>> children;
    std::vector<size_t> roots;
    std::vector<bool> ambiguous; // a missing or repeated name cannot identify a row or an edit
};

ObjectTree object_tree(std::span<const editor::Object> objects);
void draw_objects(const ObjectTree& tree, std::span<const editor::Object> objects, OutlinerMenu& menu,
                  std::string& selected, std::string* frame);
bool mesh_row(const std::string& name, bool selected);
bool mesh_matches(const ImGuiTextFilter& filter, const std::string& name);
void component_names(std::span<const std::string> components);

} // namespace loupe::window
