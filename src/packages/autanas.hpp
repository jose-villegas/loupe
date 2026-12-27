// The autana folders the user added and the one each project runs: the user's
// own settings, kept in <config>/autana.json and never in a project file.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace loupe::packages {

class Autanas {
  public:
    // What `config`, the settings folder, keeps; nothing when it is empty.
    explicit Autanas(std::filesystem::path config);

    const std::vector<std::filesystem::path>&
    added() const {
        return kept_.added;
    }

    // The autana chosen for the project file `project`: a folder, empty for the
    // bundled one, none while the user has not chosen.
    std::optional<std::filesystem::path> choice(const std::filesystem::path& project) const;

    // Each changes what is kept, and is false with `why` set when that cannot be written.
    bool add(const std::filesystem::path& folder, std::string* why);
    // Takes `folder` off the list, and its projects back to the bundled autana. The folder stays.
    bool remove(const std::filesystem::path& folder, std::string* why);
    // `folder` empty for the bundled autana; another is added too.
    bool choose(const std::filesystem::path& project, const std::filesystem::path& folder, std::string* why);

  private:
    struct Choice {
        std::filesystem::path project, folder;
    };

    struct Kept {
        std::vector<std::filesystem::path> added;
        std::vector<Choice> choices;
    };

    Kept read() const;
    bool write(std::string* why) const;

    std::filesystem::path config_;
    Kept kept_;
};

// The folder an Add... field's `text` names, spaces and quotes around it
// dropped; none, with `why` saying in one sentence what is missing, for one
// that is no folder of this disk or holds no autana.
std::optional<std::filesystem::path> autana_at(std::string_view text, std::string* why);

} // namespace loupe::packages
