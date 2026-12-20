// A name edited where it stands, in its row of the Outliner or the Project
// panel: the field, and how the editing ended.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <string>

namespace loupe::window {

// The longest name the field holds, in UTF-8 bytes: the 255 characters a
// file's name may have, each of up to three bytes, and the end.
constexpr size_t NAME_SIZE = 766;

struct NameField {
    bool take_keys = false; // it gets the keyboard, all its text selected, as it is next drawn
    bool active = false;    // it had the keyboard as it was last drawn
    std::array<char, NAME_SIZE> text = {};
};

// How a tick left the field: still edited, as when a panel that opened took the
// keyboard, which it takes back; Enter or Tab pressed; left by a click with the
// name changed; or dropped, by Escape or with the name as it was.
enum class NameDone : uint8_t { No, Entered, Left, Dropped };

// Starts editing `name`.
void edit_name(NameField& field, const std::string& name);
// The field, as wide as the row has room for before `after`, the dimmed text
// behind it; `was` is the name it edits. Its ID is the panel's "##Name", as
// one name is edited at a time.
NameDone draw_name_field(NameField& field, const std::string& was, const std::string& after);
// Whether F2 was pressed for the panel being drawn: what it has selected is to be renamed.
bool rename_key();

} // namespace loupe::window
