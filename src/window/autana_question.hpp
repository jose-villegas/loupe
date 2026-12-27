// What an empty Viewport asks before a project's autana runs: the folder its
// file names, or one the user chose and has not trusted, what trusting it
// means, and which one to use.
#pragma once

#include <cstdint>
#include <filesystem>
#include <string>

namespace loupe::window {

struct AutanaQuestion {
    std::filesystem::path folder;  // the one trusted, links followed
    std::filesystem::path spelled; // as the project's file or the settings have it
    bool named = false;            // the project's file names it; false for the user's own choice
    bool trusted = false;          // its code may run already
    std::string unfit;             // why it cannot be used; empty when it can
};

enum class AutanaAnswer : uint8_t { None, Use, Bundled, Packages };

// The question in words, as the panel shows them.
std::string question_text(const AutanaQuestion& question);
// The question and its buttons; `drop_line` is whether the project file's line goes too.
AutanaAnswer draw_question(const AutanaQuestion& question, bool* drop_line);

} // namespace loupe::window
