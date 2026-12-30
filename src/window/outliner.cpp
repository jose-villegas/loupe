#include "window/outliner.hpp"

#include <algorithm>
#include <array>
#include <format>
#include <map>
#include <string_view>

#include "imgui_internal.h"
#include "window/flow.hpp"
#include "window/icons.hpp"
#include "window/theme.hpp"

namespace loupe::window {

namespace {

using icon::Component;

constexpr float SECONDARY_SCALE = 0.9F;

Component
primary(std::span<const std::string> components) {
    for (const Component& part : icon::COMPONENTS) {
        if (part.primary && std::ranges::find(components, part.key) != components.end()) {
            return part;
        }
    }
    return icon::GROUP;
}

bool
matches(const ImGuiTextFilter& filter, const std::string& name, std::span<const std::string> components, bool baked) {
    std::string text = name;
    if (!primary(components).primary) {
        text += std::format(" {}", icon::GROUP.name);
    }
    for (const auto& key : components) {
        text += std::format(" {} {}", key, icon::component(key).name);
    }
    if (baked) {
        text += std::format(" {}", icon::BAKED.name);
    }
    return filter.PassFilter(text.c_str());
}

void
tooltip(ImVec2 at, float width, const char* text) {
    if (ImGui::IsItemHovered() && ImGui::IsMouseHoveringRect(at, {at.x + width, at.y + ImGui::GetTextLineHeight()})) {
        ImGui::SetTooltip("%s", text);
    }
}

// Draw the extra icons over the tree item so its whole width still takes the click.
bool
row(const std::string& name, std::span<const std::string> components, bool baked, bool selected, bool edited,
    ImGuiTreeNodeFlags flags) {
    const Component front = primary(components);
    const ImVec2 at = ImGui::GetCursorScreenPos();
    const float gap = ImGui::GetStyle().FramePadding.x;
    const float width = text_width(front.glyph);
    // The arrow's own cell already leaves a gap before the icon.
    ImGui::PushStyleVarX(ImGuiStyleVar_FramePadding, 0.0F);
    const float start = at.x + ImGui::GetTreeNodeToLabelSpacing();
    const float end = at.x + ImGui::GetContentRegionAvail().x - gap;
    const size_t count = components.size() - static_cast<size_t>(front.primary) + static_cast<size_t>(baked);
    const float step = width * SECONDARY_SCALE + gap;
    const float extras = end - static_cast<float>(count) * step;
    const float room = extras - start - width - text_width(" ");
    const std::string shown = edited || room < text_width("...") ? "" : cut_to(name, room);
    if (!edited) {
        flags |= ImGuiTreeNodeFlags_SpanAvailWidth;
    }
    begin_tree_row(selected);
    const char* id = name.empty() ? "##unnamed" : name.c_str();
    // manual: data, the object's name
    const bool open = ImGui::TreeNodeEx(id, flags, "%s %s", front.glyph, shown.c_str());
    end_tree_row(selected);
    ImGui::PopStyleVar();
    if (edited || !ImGui::IsItemVisible()) {
        return open;
    }
    tooltip({start, at.y}, width, front.name);
    if (shown != name) {
        tooltip({extras - room, at.y}, room, name.c_str());
    }
    if (count == 0) {
        return open;
    }
    float x = extras + gap;
    const float height = ImGui::GetTextLineHeight();
    ImGui::PushFont(nullptr, ImGui::GetStyle().FontSizeBase * SECONDARY_SCALE);
    const float y = at.y + (height - ImGui::GetTextLineHeight()) / 2;
    const auto draw = [&](Component part) {
        if (x >= start + width) {
            ImGui::RenderText({x, y}, part.glyph);
            tooltip({x, y}, step - gap, part.name);
        }
        x += step;
    };
    ImGui::PushStyleColor(ImGuiCol_Text, ImGui::GetStyleColorVec4(ImGuiCol_TextDisabled));
    for (const auto& key : components) {
        if (key != front.key) {
            draw(icon::component(key));
        }
    }
    if (baked) {
        draw(icon::BAKED);
    }
    ImGui::PopStyleColor();
    ImGui::PopFont();
    return open;
}

const std::array<std::string, 1> MESH = {"mesh_renderer"};

struct Rows {
    const ObjectTree& tree;
    std::span<const editor::Object> objects;
    OutlinerMenu& menu;
    std::string& selected;
    std::string* frame;
    std::vector<bool> kept;

    bool
    keep(size_t index) {
        const auto& object = objects[index];
        bool found = (!menu.renaming.empty() && menu.renaming == object.path)
                     || matches(menu.filter, object.path, object.components, object.baked);
        for (const size_t child : tree.children[index]) {
            found |= keep(child);
        }
        kept[index] = found;
        return found;
    }

    void
    actions(const std::string& path) const {
        if (ImGui::IsItemClicked() && !ImGui::IsItemToggledOpen()) {
            selected = path;
            if (frame != nullptr && ImGui::IsMouseDoubleClicked(ImGuiMouseButton_Left)) {
                *frame = path;
            }
        }
        object_menu(menu, path);
    }

    bool
    named(const editor::Object& object, ImGuiTreeNodeFlags flags) const {
        const bool edited = menu.renaming == object.path;
        const bool open =
            row(object.path, object.components, object.baked, !edited && selected == object.path, edited, flags);
        if (edited) {
            ImGui::SameLine(0.0F, 0.0F);
            draw_object_name(menu);
        } else {
            actions(object.path);
        }
        return open;
    }

    void
    node(size_t index) const {
        if (!kept.empty() && !kept[index]) {
            return;
        }
        const auto& object = objects[index];
        const auto& children = tree.children[index];
        ImGuiTreeNodeFlags flags = ImGuiTreeNodeFlags_OpenOnArrow | ImGuiTreeNodeFlags_DefaultOpen;
        if (children.empty()) {
            flags |= ImGuiTreeNodeFlags_Leaf;
        } else if (!kept.empty()) {
            ImGui::SetNextItemOpen(true);
        }
        if (tree.ambiguous[index]) {
            ImGui::PushID(static_cast<int>(index));
            row(object.path, object.components, object.baked, false, false,
                flags | ImGuiTreeNodeFlags_NoTreePushOnOpen);
            ImGui::PopID();
            return;
        }
        const bool open = named(object, flags);
        if (open) {
            for (const size_t child : children) {
                node(child);
            }
            ImGui::TreePop();
        }
    }
};

} // namespace

ObjectTree
object_tree(std::span<const editor::Object> objects) {
    ObjectTree tree;
    tree.children.resize(objects.size());
    tree.ambiguous.resize(objects.size());
    std::map<std::string_view, size_t> names;
    for (size_t i = 0; i < objects.size(); i++) {
        if (objects[i].path.empty()) {
            tree.ambiguous[i] = true;
        } else if (const auto [first, added] = names.emplace(objects[i].path, i); !added) {
            tree.ambiguous[first->second] = true;
            tree.ambiguous[i] = true;
        }
    }
    for (size_t i = 0; i < objects.size(); i++) {
        const auto parent = names.find(objects[i].parent);
        if (parent == names.end() || tree.ambiguous[parent->second]) {
            tree.roots.push_back(i);
        } else {
            tree.children[parent->second].push_back(i);
        }
    }
    return tree;
}

void
draw_objects(const ObjectTree& tree, std::span<const editor::Object> objects, OutlinerMenu& menu, std::string& selected,
             std::string* frame) {
    Rows rows{.tree = tree, .objects = objects, .menu = menu, .selected = selected, .frame = frame, .kept = {}};
    if (menu.filter.IsActive()) {
        rows.kept.resize(objects.size());
    }
    for (const size_t root : tree.roots) {
        if (rows.kept.empty() || rows.keep(root)) {
            rows.node(root);
        }
    }
    outliner_background(
        menu, selected, std::ranges::any_of(objects, [](const editor::Object& object) {
            return object.baked || std::ranges::find(object.components, "skinned_renderer") != object.components.end();
        }));
}

bool
mesh_row(const std::string& name, bool selected) {
    row(name, MESH, false, selected, false, ImGuiTreeNodeFlags_Leaf | ImGuiTreeNodeFlags_NoTreePushOnOpen);
    return ImGui::IsItemClicked();
}

bool
mesh_matches(const ImGuiTextFilter& filter, const std::string& name) {
    return matches(filter, name, MESH, false);
}

void
component_names(std::span<const std::string> components) {
    const auto show = [](Component part) { hint(std::format("{} {}", part.glyph, part.name).c_str()); };
    if (components.empty()) {
        show(icon::GROUP);
    }
    for (const auto& key : components) {
        show(icon::component(key));
    }
}

} // namespace loupe::window
