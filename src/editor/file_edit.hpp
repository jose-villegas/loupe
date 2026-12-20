// A whole file's text changed as one step of the undo history: an object added
// to a scene, taken out, copied or renamed (scene_text.hpp). The file is
// written at once, as autana builds the scene from it, and undo writes back
// what it held.
#pragma once

#include <filesystem>
#include <memory>
#include <string>

#include "editor/doc.hpp"

namespace loupe::editor {

// Writes `text` as `file`, whole or not at all; false, with `why` set, when it cannot.
bool write_text(const std::filesystem::path& file, const std::string& text, std::string* why);

// Sets `file`'s text from `before` to `after`. A file that holds neither, as
// after an edit in another program, is left as it is, and said in the log. A
// save of the scene it holds moves `after` along, as that save's own edits are
// undone before this one; they go as the scene closes, and the save is then a
// step of its own.
class SetFileText final : public Edit {
  public:
    SetFileText(std::filesystem::path file, std::string before, std::string after);
    void apply(Docs& docs) override;
    void undo(Docs& docs) override;

    // It is kept when its scene closes: the change opens the scene again.
    bool
    on_scene() const override {
        return false;
    }

    std::filesystem::path
    file() const override {
        return file_;
    }

    void saved(const std::string& from, const std::string& to) override;
    std::unique_ptr<Edit> take_saves() override;
    void moved(const project::Renamed& renamed) override;

  private:
    void set(const std::string& from, const std::string& to) const;
    std::filesystem::path file_;
    std::string before_, after_;
    std::string made_; // what the edit itself made of the file: `after_` but for saves
};

} // namespace loupe::editor
