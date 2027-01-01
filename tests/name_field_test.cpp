// A name edited in its row, drawn headless: what ends the editing is the
// person, not a panel that opens over it; and a row hidden lets go of its name.
#include <array>
#include <cstdio>
#include <format>
#include <string>

#include "checks.hpp"
#include "imgui.h"
#include "ui/name_field.hpp"
#include "window/outliner_menu.hpp"

namespace {

using loupe::ui::NameDone;
using loupe::ui::NameField;

constexpr const char TEST[] = "name_field_test";
constexpr loupe::test::Checks check{TEST};
constexpr float DISPLAY = 512.0F;
constexpr float FRAME_S = 1.0F / 60;
constexpr ImVec2 ROWS(256.0F, 256.0F);
constexpr ImVec2 OTHER(300.0F, 0.0F); // beside the rows
constexpr ImVec2 ON_OTHER(400.0F, 100.0F);
constexpr ImVec2 UNDER_IT(100.0F, 200.0F); // in the rows' panel
// The ticks ImGui may spread typed keys and a change of focus over.
constexpr int SETTLES = 8;

// The panel's other field, as the Project panel has its filter.
void
filter_box() {
    static std::array<char, 8> filter = {};
    ImGui::InputText("Filter", filter.data(), filter.size());
}

// The panel for SETTLES ticks with its name drawn as a name again.
void
rest() {
    for (int i = 0; i < SETTLES; i++) {
        ImGui::NewFrame();
        ImGui::Begin("Rows");
        filter_box();
        ImGui::End();
        ImGui::EndFrame();
    }
}

// One tick of a panel with `field` in it, and under it its right-click menu, and of
// the panel beside it when `other`.
loupe::ui::NameDone
tick(loupe::ui::NameField& field, bool other) {
    ImGui::NewFrame();
    ImGui::SetNextWindowPos(ImVec2(0.0F, 0.0F));
    ImGui::SetNextWindowSize(ROWS);
    ImGui::Begin("Rows");
    filter_box();
    const loupe::ui::NameDone done = loupe::ui::draw_name_field(field, "was", "");
    if (ImGui::BeginPopupContextWindow()) {
        ImGui::MenuItem("New Folder");
        ImGui::EndPopup();
    }
    ImGui::End();
    if (other) {
        ImGui::SetNextWindowPos(OTHER);
        ImGui::SetNextWindowSize(ROWS);
        ImGui::Begin("Other");
        ImGui::End();
    }
    ImGui::EndFrame();
    return done;
}

// How the field is left within SETTLES ticks; No when it is not.
loupe::ui::NameDone
settle(loupe::ui::NameField& field, bool other) {
    for (int i = 0; i < SETTLES; i++) {
        if (const loupe::ui::NameDone done = tick(field, other); done != loupe::ui::NameDone::No) {
            return done;
        }
    }
    return loupe::ui::NameDone::No;
}

loupe::ui::NameDone
press(loupe::ui::NameField& field, ImGuiKey key) {
    ImGui::GetIO().AddKeyEvent(key, true);
    ImGui::GetIO().AddKeyEvent(key, false);
    return settle(field, false);
}

// A field on "was" with `text` typed over it.
loupe::ui::NameField
typed(const char* text) {
    rest();
    loupe::ui::NameField field;
    loupe::ui::edit_name(field, "was");
    (void)settle(field, false);
    ImGui::GetIO().AddInputCharactersUTF8(text);
    (void)settle(field, false);
    return field;
}

bool
only_a_person_ends_it() {
    loupe::ui::NameField field = typed("lev");
    bool ok = check(std::string(field.text.data()) == "lev", "what is typed replaces the name");
    ok &= check(settle(field, true) == loupe::ui::NameDone::No && std::string(field.text.data()) == "lev",
                "a panel that opens gives no name");
    ok &= check(ImGui::GetIO().WantTextInput, "and the field has the keyboard again");
    ImGui::GetIO().AddMousePosEvent(ON_OTHER.x, ON_OTHER.y);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, true);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, false);
    ok &= check(settle(field, true) == loupe::ui::NameDone::Left, "a click elsewhere gives it");
    field = typed("lev");
    ok &= check(press(field, ImGuiKey_Enter) == loupe::ui::NameDone::Entered, "as does Enter");
    field = typed("lev");
    ok &= check(press(field, ImGuiKey_Tab) == loupe::ui::NameDone::Entered, "and Tab");
    rest();
    ok &= check(!ImGui::GetIO().WantTextInput, "which goes to no other field");
    field = typed("lev");
    ImGui::GetIO().AddMousePosEvent(UNDER_IT.x, UNDER_IT.y);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Right, true);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Right, false);
    const loupe::ui::NameDone clicked = settle(field, false);
    ok &= check(clicked == loupe::ui::NameDone::Left, std::format("a right-click under it gives {} too, ended {}",
                                                                  field.text.data(), static_cast<int>(clicked)));
    ok &= check(ImGui::IsPopupOpen(nullptr, ImGuiPopupFlags_AnyPopup), "and its menu stays open");
    (void)press(field, ImGuiKey_Escape);
    field = typed("lev");
    ok &= check(press(field, ImGuiKey_Escape) == loupe::ui::NameDone::Dropped, "Escape drops it");
    field = typed("was");
    ok &= check(press(field, ImGuiKey_Enter) == loupe::ui::NameDone::Dropped, "as does the name it had");
    return ok;
}

// The Outliner's name for SETTLES ticks, its row drawn or not.
std::string
outlined(bool row) {
    loupe::window::OutlinerMenu menu;
    menu.renaming = "lamp";
    loupe::ui::edit_name(menu.field, "lamp");
    for (int i = 0; i < SETTLES; i++) {
        ImGui::NewFrame();
        ImGui::Begin("Outliner");
        if (row) {
            draw_object_name(menu);
        }
        outliner_background(menu, "", false);
        ImGui::End();
        ImGui::EndFrame();
    }
    return menu.renaming;
}

} // namespace

int
main() {
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = ImVec2(DISPLAY, DISPLAY);
    io.DeltaTime = FRAME_S;
    bool ok = only_a_person_ends_it();
    ok &= check(outlined(true) == "lamp", "a row drawn keeps its field");
    ok &= check(outlined(false).empty(), "one folded away lets it go");
    ImGui::DestroyContext();
    return ok ? 0 : 1;
}
