// Shared ImGui controls and layout for panels and dialogs.
#pragma once

#include <cstdint>
#include <initializer_list>
#include <string>
#include <string_view>

struct ImTextureData;

namespace loupe::ui {

enum class Modal : uint8_t { Closed, Open, Dismissed };
enum class DialogType : uint8_t { Error, Warning, Success, Information, None };

// Only Open needs modal_actions() and EndPopup(). Escape and the title bar's x dismiss.
Modal begin_modal(const char* title, DialogType type, ImTextureData* logo = nullptr);
// A wrapped message aligned with the large icon.
void modal_message(const char* text, float width);
// A wrapped note in its own box, with the dialog kind's icon and colour.
void message_box(DialogType type, std::string_view text);
// Ends the body and positions the footer's first button. Pass all labels in the row.
void modal_actions(std::initializer_list<const char*> labels);
// Escape outside a text field or dialog.
bool clear_selection_key();

// Puts the next item, `width` pixels wide, beside the last item when it fits
// before the panel's right edge, else on the next line.
void flow(float width);
// How wide ImGui draws a button labelled `label`.
float button_width(const char* label);
// How wide ImGui draws a checkbox or radio button labelled `label`.
float check_width(const char* label);
// How wide ImGui draws `text` as plain text.
float text_width(const char* text);
// `text`, its end cut for "..." when it is wider than `width`.
std::string cut_to(const std::string& text, float width);
// `text` from outside as a widget's label: ImGui takes what follows ## for an
// ID and hides it, so a folder "bundled##x" would read as "bundled".
std::string label_of(std::string text);
// `text` in the disabled colour, wrapped at the panel's edge.
void hint(const char* text);

} // namespace loupe::ui
