// Read the text ImGui drew, and the extents of the two colours of ink in a narrow row.
#include <algorithm>
#include <cstdio>
#include <set>
#include <string>

#include "IconsLucide.h"
#include "checks.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "window/editor.hpp"
#include "window/fonts.hpp"

namespace {

const loupe::test::Checks check{"outliner"};
constexpr float WIDTH = 190.0F;
constexpr float HEIGHT = 600.0F;

std::string
logged() {
    const std::string text = ImGui::GetCurrentContext()->LogBuffer.c_str();
    ImGui::LogFinish();
    return text;
}

void
start(float scale) {
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = {HEIGHT, HEIGHT};
    loupe::window::load_fonts();
    ImGui::GetStyle().FontScaleDpi = scale;
    ImGui::NewFrame();
}

bool
rows(float scale) {
    start(scale);
    ImGui::SetNextWindowSize({WIDTH, HEIGHT});
    ImGui::Begin("rows", nullptr, ImGuiWindowFlags_NoDecoration);
    loupe::editor::Work work;
    loupe::editor::Object object;
    object.path = "a_very_long_name_for_a_renderer";
    object.components = {"mesh_renderer"};
    object.baked = true;
    loupe::editor::SceneDoc doc;
    doc.objects.push_back(object);
    auto editor = loupe::window::editor_over(work, doc);
    loupe::window::FoldedLists folded;
    loupe::window::OutlinerMenu menu;
    const ImVec2 at = ImGui::GetCursorScreenPos();
    const float end = at.x + ImGui::GetContentRegionAvail().x;
    const auto& ink = ImGui::GetWindowDrawList()->VtxBuffer;
    const int first = ink.Size;
    ImGui::LogToBuffer();
    loupe::window::draw_outliner(editor, menu);
    const std::string row = logged();
    bool ok =
        check(row.find(ICON_LC_BOX) < row.find("a_") && row.find("a_") != std::string::npos
                  && row.find(ICON_LC_STAMP) != std::string::npos && row.find("mesh_renderer") == std::string::npos,
              "the mesh precedes the name and a stamp marks baked lighting");
    float front = end, right = at.x, left = end, last = at.x;
    for (int i = first; i < ink.Size; i++) {
        if (ink[i].col == ImGui::GetColorU32(ImGuiCol_Text)) {
            front = std::min(front, ink[i].pos.x);
            right = std::max(right, ink[i].pos.x);
        }
        if (ink[i].col == ImGui::GetColorU32(ImGuiCol_TextDisabled)) {
            left = std::min(left, ink[i].pos.x);
            last = std::max(last, ink[i].pos.x);
        }
    }
    ok &= check(front >= at.x && front <= at.x + ImGui::GetFontSize() + ImGui::GetStyle().ItemInnerSpacing.x,
                "the first icon leaves just the arrow's cell");
    ok &= check(right > at.x && right < left && last > end - ImGui::GetFontSize() && last <= end,
                "the name stops before the secondary icon at the right");
    ok &= check(ImGui::GetCursorScreenPos().y <= at.y + ImGui::GetTextLineHeightWithSpacing(),
                "one row at scale " + std::to_string(scale));
    ImGui::End();
    ImGui::EndFrame();
    ImGui::GetIO().AddMousePosEvent((left + last) / 2, at.y + scale * 5);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, true);
    ImGui::NewFrame();
    ImGui::Begin("rows", nullptr, ImGuiWindowFlags_NoDecoration);
    ImGui::LogToBuffer();
    loupe::window::draw_outliner(editor, menu);
    ok &= check(logged().find("Baked lighting: locked") != std::string::npos && editor.selected == object.path,
                "hover explains the stamp and clicking it selects the object");
    ImGui::LogToBuffer();
    loupe::window::draw_inspector(editor, folded);
    ok &= check(logged().find(ICON_LC_STAMP " Baked lighting: locked") != std::string::npos,
                "the Inspector identifies baked lighting with the same stamp");
    ImGui::End();
    ImGui::EndFrame();
    ImGui::NewFrame();
    ImGui::Begin("rows", nullptr, ImGuiWindowFlags_NoDecoration);
    auto& item = work.docs.scene.objects.front();
    item.path = "eye";
    item.baked = false;
    item.components = {"light", "camera", "director", "future"};
    ImGui::LogToBuffer();
    loupe::window::draw_outliner(editor, menu);
    const std::string mixed = logged();
    ok &= check(mixed.find(ICON_LC_VIDEO) < mixed.find("eye") && mixed.find(ICON_LC_SUN) != std::string::npos
                    && mixed.find(ICON_LC_CLAPPERBOARD) != std::string::npos
                    && mixed.find(ICON_LC_COMPONENT) != std::string::npos,
                "camera takes precedence, retaining the light, director and unknown component");
    editor.selected = item.path;
    ImGui::LogToBuffer();
    loupe::window::draw_inspector(editor, folded);
    const std::string details = logged();
    ok &= check(details.find(ICON_LC_VIDEO " Camera") != std::string::npos
                    && details.find(ICON_LC_COMPONENT " future") != std::string::npos,
                "the Inspector pairs icons with plain names, including an unknown one");
    loupe::editor::Track track;
    track.track = "rider";
    track.field = "position";
    track.keys.resize(1);
    work.docs.timelines["route"].bind = {{"rider", "eye"}};
    work.docs.timelines["route"].tracks = {track};
    ImGui::LogToBuffer();
    loupe::window::draw_inspector(editor, folded);
    ok &= check(logged().find("route's timeline drives position") != std::string::npos,
                "the Inspector says which timeline drives a field");
    ImGui::End();
    ImGui::EndFrame();
    ImGui::DestroyContext();
    return ok;
}

bool
search() {
    start(1.0F);
    ImGui::SetNextWindowSize({HEIGHT, HEIGHT});
    ImGui::Begin("search");
    loupe::editor::Work work;
    loupe::window::OutlinerMenu menu;
    bool ok = true;
    loupe::editor::SceneDoc scene;
    scene.objects.resize(3);
    scene.objects[0].path = "landscape";
    scene.objects[1].path = "rock";
    scene.objects[1].parent = "landscape";
    scene.objects[1].components = {"mesh_renderer"};
    scene.objects[2].path = "calf";
    scene.objects[2].components = {"animator", "skinned_renderer"};
    auto herd = loupe::window::editor_over(work, scene);
    const auto find = [&](const char* query) {
        std::snprintf(menu.filter.InputBuf, sizeof menu.filter.InputBuf, "%s", query);
        menu.filter.Build();
        ImGui::PushID(query);
        ImGui::LogToBuffer();
        loupe::window::draw_outliner(herd, menu);
        ImGui::PopID();
        return logged();
    };
    const auto child = find("ROCK");
    ok &= check(child.find(ICON_LC_FOLDER " landscape") != std::string::npos
                    && child.find(ICON_LC_BOX " rock") != std::string::npos && child.find("calf") == std::string::npos,
                "a matching child keeps its parent");
    for (const char* query : {"animated model", "skinned_renderer", "animator", "mesh,calf,-rock"}) {
        const auto text = find(query);
        ok &= check(text.find(ICON_LC_PAW_PRINT " calf") != std::string::npos
                        && text.find(ICON_LC_ACTIVITY) != std::string::npos && text.find("rock") == std::string::npos
                        && text.find("landscape") == std::string::npos,
                    std::string("only the animated model for ") + query);
    }
    menu.renaming = "rock";
    loupe::window::edit_name(menu.field, menu.renaming);
    const auto editing = find("calf");
    ok &= check(editing.find("landscape") != std::string::npos && menu.renaming == "rock",
                "the name field and its parent survive a filter that excludes the object");
    ImGui::End();
    ImGui::EndFrame();
    ImGui::DestroyContext();
    return ok;
}

// A hand-edited scene without a mesh opens before the pack tool checks its names.
bool
unchecked_names() {
    start(1.0F);
    std::vector<loupe::editor::Object> objects(4);
    objects[1].path = "same";
    objects[2].path = "same";
    objects[3].path = "eye";
    objects[3].components = {"camera"};
    const auto tree = loupe::window::object_tree(objects);
    loupe::window::OutlinerMenu menu;
    std::string selected;
    std::set<ImGuiID> ids;
    for (size_t i = 0; i <= objects.size(); i++) {
        ImGui::SetNextWindowSize({WIDTH, HEIGHT});
        ImGui::Begin("empty", nullptr, ImGuiWindowFlags_NoDecoration);
        const auto start = ImGui::GetCursorScreenPos();
        const float step = ImGui::GetTextLineHeightWithSpacing();
        loupe::window::draw_objects(tree, objects, menu, selected, nullptr);
        if (i > 0) {
            ids.insert(ImGui::GetCurrentContext()->HoveredId);
        }
        ImGui::End();
        ImGui::EndFrame();
        if (i < objects.size()) {
            ImGui::GetIO().AddMousePosEvent(start.x + WIDTH / 2, start.y + (static_cast<float>(i) + 0.5F) * step);
            ImGui::NewFrame();
        }
    }
    ImGui::DestroyContext();
    return check(ids.size() == objects.size() && !ids.contains(0) && menu.renaming.empty() && !menu.field.active,
                 "a nameless object, two names alike and a camera each draw a distinct row");
}

} // namespace

int
main() {
    bool ok = search();
    ok &= unchecked_names();
    for (const float scale : {1.0F, 1.5F, 2.0F}) {
        ok &= rows(scale);
    }
    return ok ? 0 : 1;
}
