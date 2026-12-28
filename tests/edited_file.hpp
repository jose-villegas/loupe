// A file whose text a test changes as steps of the undo stack.
#pragma once

#include <filesystem>
#include <memory>
#include <string>

#include "checks.hpp"
#include "editor/file_edit.hpp"

namespace loupe::test {

struct EditedFile {
    std::filesystem::path path;

    bool
    holds(const std::string& text) const {
        return read_file(path) == text;
    }

    // The step that changes the text `before` to `after`.
    std::unique_ptr<editor::SetFileText>
    change(const char* before,
           const char* after) const { // NOLINT(bugprone-easily-swappable-parameters): as SetFileText
        return std::make_unique<editor::SetFileText>(path, before, after);
    }
};

} // namespace loupe::test
