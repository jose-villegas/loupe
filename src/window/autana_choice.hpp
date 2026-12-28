// Which autana the open project runs, and what still has to be asked: the
// user's kept choice (packages/autanas.hpp), their trust, the folder the
// project's file names, and the question's checkbox. No window is needed. What
// the disk says of a folder is looked up once, off the window's thread.
#pragma once

#include <filesystem>
#include <functional>
#include <optional>
#include <string>
#include <vector>

#include "packages/autanas.hpp"
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "project/project.hpp"
#include "window/autana_question.hpp"
#include "window/loose_job.hpp"

namespace loupe::window {

// What the disk says of one autana folder.
struct FolderLook {
    std::filesystem::path spelled; // as the project's file or the settings have it; empty for none
    std::filesystem::path real;    // the folder it leads to; empty for the bundled autana
    bool trusted = false;
    std::string unfit;                                     // why it cannot be used; empty when it can
    std::optional<packages::Source> source = std::nullopt; // where Loupe fetched it from
};

FolderLook look_at(const packages::RendererTrust& trust, const std::filesystem::path& folder);

// A change that cannot be kept is false with `why` set, and changes nothing
// but what the call's comment says. The project's tools (tools.hpp) run from
// tools() from the moment it changes; changed() and moved() tell a window what to draw anew.
class AutanaChoice {
  public:
    using Look = std::function<FolderLook(const packages::RendererTrust&, const std::filesystem::path&)>;

    // What `config`, the settings folder, keeps, and `store`, the autanas Loupe
    // fetched. `look` stands in for look_at() in a test.
    explicit AutanaChoice(const std::filesystem::path& config, packages::Fetched store = packages::Fetched{},
                          Look look = look_at);

    void open(const project::Project& project);
    void close();
    // The project is now kept in `file`, which names no autana; its choice goes with it.
    bool saved_as(const std::filesystem::path& file, std::string* why);

    // Looks at the folders again, as after a Refresh.
    void look();
    // Takes a look that has landed; true when one did.
    bool poll();

    // Whether which autana to run is not known yet: no scene opens until poll() or a choice.
    bool looking() const;

    // Whether what the project runs is settled and can be used, so its tools may
    // run unasked, as an import does; not while a look or a question stands.
    bool ready() const;

    double
    looking_s() const {
        return job_.elapsed_s();
    }

    // What the user must answer before a scene opens; none while looking().
    std::optional<AutanaQuestion> question() const;
    // The question's checkbox. It lives as long as the question.
    bool ticked = false;

    // The trusted folder the project's tools run from; empty for the bundled autana.
    const std::filesystem::path&
    tools() const {
        return tools_;
    }

    // Whether a choice, a trust or a look has changed anything since this was asked last.
    bool changed();
    // Whether tools() is another than when this was asked last.
    bool moved();

    // Why the folder of tools() cannot be used; empty when it can.
    const std::string&
    unfit() const {
        return chosen_.unfit;
    }

    // Whether the user chose another autana than the bundled one.
    bool chose_folder() const;

    // The folder the project's file names, as it leads, or what was fetched of
    // the address it names; empty for none, or the bundled one.
    const std::filesystem::path&
    named() const {
        return named_.real;
    }

    // Trusts `folder`, shown with `source`, where Loupe fetched it from if it
    // did: refused when a link was swapped into its place since, or it was
    // moved to another commit or fetched anew from another address.
    bool trust(const std::filesystem::path& folder, const std::optional<packages::Source>& source, std::string* why);
    // Makes `folder`, empty for the bundled autana, the user's choice, then
    // with `drop_line` takes the line out of the project's file; the choice
    // stands when only that fails.
    bool choose(const std::filesystem::path& folder, bool drop_line, std::string* why);
    bool drop_line(std::string* why);
    bool add(const std::filesystem::path& folder, std::string* why);
    // Off the list, its projects back on the bundled autana, its trust
    // forgotten; the first two stand when only the last fails.
    bool remove(const std::filesystem::path& folder, std::string* why);

    // Whether `folder` is in the user's list.
    bool lists(const std::filesystem::path& folder) const;

    const packages::RendererTrust&
    trusted() const {
        return trust_;
    }

    const packages::Fetched&
    store() const {
        return store_;
    }

    // The user's folders, and what the open project and `others` choose and name.
    packages::Known known(const std::vector<project::Project>& others) const;

  private:
    struct Looks {
        FolderLook chosen, named;
    };

    std::optional<std::filesystem::path> choice() const;
    // Puts tools() where the choice and the looks have it, looking first when
    // the choice is of a folder not looked at.
    void settle();
    void run_from(const std::filesystem::path& folder);
    // Forgets the folder the project's file named, with what a look under way would bring of it.
    void forget_line();

    packages::RendererTrust trust_;
    packages::Autanas autanas_;
    packages::Fetched store_;
    Look look_;
    bool open_ = false;
    std::string name_;
    std::filesystem::path file_;                   // the open project's; empty for one with none
    std::filesystem::path line_;                   // the folder its file names, as spelled there
    std::optional<GitAddress> line_address_;       // or the address
    std::optional<std::filesystem::path> unfiled_; // the choice for a project with no file
    FolderLook chosen_, named_;
    LooseJob<Looks> job_;
    std::filesystem::path tools_, followed_;
    bool changed_ = false;
};

} // namespace loupe::window
