// The autana folders the user added and the one each project runs: the user's
// own settings, kept in <config>/autana.json and never in a project file.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

#include "git_address.hpp"

namespace loupe::packages {

class Autanas {
  public:
    // What `config`, the settings folder, keeps. A file there that does not
    // read is moved aside, said in the log, and counts as none.
    explicit Autanas(std::filesystem::path config);

    const std::vector<std::filesystem::path>&
    added() const {
        return kept_.added;
    }

    // The autana chosen for the project file `project`: a folder, empty for the
    // bundled one, none while the user has not chosen.
    std::optional<std::filesystem::path> choice(const std::filesystem::path& project) const;

    // Each takes up what another window wrote, changes it, and writes it. False
    // with `why` set when that cannot be done, everything then as it was. A
    // folder is given as real_path() has it.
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

    // None, with `why` set, for a file that is there and can neither be read nor moved aside.
    std::optional<Kept> read(std::string* why) const;
    // Writes `kept`, then holds it.
    bool keep(Kept kept, std::string* why);

    std::filesystem::path config_;
    Kept kept_;
};

// What an Add... field's text names: an autana's folder, as real_path() has
// it, or a repository for Git to look at; else `why` says in one sentence what
// is missing.
struct Named {
    std::filesystem::path folder;
    std::optional<GitAddress> address;
    std::string why; // with an address: why its folder is no autana, should Git know no repository there
};

// `text` without the spaces and quotes around it. An address is not looked at
// here; a folder on this disk without an autana in it may be a repository
// that holds one, and so may one with #REF after it.
Named named_autana(std::string_view text);

} // namespace loupe::packages
