#include "window/autana_choice.hpp"

#include <format>
#include <utility>

#include "log/log.hpp"
#include "paths.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

FolderLook
look_at(const packages::RendererTrust& trust, const fs::path& folder) {
    FolderLook look{.spelled = folder, .real = real_path(folder), .trusted = false, .unfit = {}};
    if (folder.empty() || packages::is_bundled(look.real)) {
        look.real.clear();
        return look;
    }
    look.trusted = trust.contains(look.real);
    look.unfit = packages::renderer_error(look.real);
    if (utf8(look.real).find_first_of("\r\n") != std::string::npos) {
        look.unfit = "Loupe cannot use a folder with a line break in its name";
    }
    return look;
}

AutanaChoice::AutanaChoice(const fs::path& config, Look look)
    : trust_{.config = config}, autanas_(config), look_(std::move(look)) {}

void
AutanaChoice::open(const project::Project& project) {
    close();
    open_ = true;
    name_ = project.name;
    file_ = project.file;
    line_ = project.autana;
    look();
}

void
AutanaChoice::close() {
    open_ = false;
    name_.clear();
    file_.clear();
    line_.clear();
    unfiled_.reset();
    ticked = false;
    job_.stop();
    chosen_ = {};
    named_ = {};
    followed_.clear();
    run_from({});
}

void
AutanaChoice::run_from(const fs::path& folder) {
    tools_ = folder;
    set_tool_checkout(folder);
}

bool
AutanaChoice::saved_as(const fs::path& file, std::string* why) {
    const auto choice = this->choice();
    file_ = file;
    ticked = false;
    const bool kept = !choice || autanas_.choose(file, *choice, why);
    forget_line();
    return kept;
}

std::optional<fs::path>
AutanaChoice::choice() const {
    if (!open_) {
        return std::nullopt;
    }
    return file_.empty() ? unfiled_ : autanas_.choice(file_);
}

bool
AutanaChoice::chose_folder() const {
    return !choice().value_or(fs::path{}).empty();
}

void
AutanaChoice::look() {
    const fs::path chosen = choice().value_or(fs::path{});
    if (chosen.empty() && line_.empty()) {
        job_.stop();
        chosen_ = {};
        named_ = {};
        settle();
        return;
    }
    job_.start([look = look_, trust = trust_, chosen, named = line_] {
        return Looks{.chosen = chosen.empty() ? FolderLook{} : look(trust, chosen),
                     .named = named.empty() ? FolderLook{} : look(trust, named)};
    });
}

bool
AutanaChoice::poll() {
    std::optional<Looks> got = job_.take();
    if (!got) {
        return false;
    }
    chosen_ = std::move(got->chosen);
    named_ = std::move(got->named);
    settle();
    return true;
}

bool
AutanaChoice::looking() const {
    const auto choice = this->choice();
    return job_.running() && !(choice && choice->empty());
}

bool
AutanaChoice::ready() const {
    return !looking() && !question() && unfit().empty();
}

void
AutanaChoice::settle() {
    changed_ = true;
    const fs::path chosen = choice().value_or(fs::path{});
    if (chosen.empty()) {
        chosen_ = {};
        run_from({});
    } else if (chosen_.spelled != chosen) {
        // Another window's choice, read with the last change.
        look();
    } else {
        run_from(chosen_.trusted ? chosen_.real : fs::path{});
    }
}

bool
AutanaChoice::changed() {
    return std::exchange(changed_, false);
}

bool
AutanaChoice::moved() {
    return std::exchange(followed_, tools_) != tools_;
}

std::optional<AutanaQuestion>
AutanaChoice::question() const {
    if (!open_ || looking()) {
        return std::nullopt;
    }
    const auto choice = this->choice();
    const FolderLook& look = choice ? chosen_ : named_;
    if (look.real.empty() || (choice && look.trusted)) {
        return std::nullopt;
    }
    return AutanaQuestion{
        .folder = look.real, .spelled = look.spelled, .named = !choice, .trusted = look.trusted, .unfit = look.unfit};
}

bool
AutanaChoice::trust(const fs::path& folder, std::string* why) {
    if (real_path(folder) != folder) {
        *why = std::format("{} now leads to another folder: look again", shown(folder));
        look();
        return false;
    }
    if (!trust_.add(folder)) {
        *why = "cannot keep your trust in " + utf8(trust_.config);
        return false;
    }
    for (FolderLook* look : {&chosen_, &named_}) {
        look->trusted |= look->real == folder;
    }
    settle();
    return true;
}

bool
AutanaChoice::choose(const fs::path& folder, bool drop_line, std::string* why) {
    if (!open_) {
        return false;
    }
    if (!file_.empty()) {
        if (!autanas_.choose(file_, folder, why)) {
            return false;
        }
    } else {
        if (!folder.empty() && !autanas_.add(folder, why)) {
            return false;
        }
        unfiled_ = folder;
    }
    ticked = false;
    if (!folder.empty()) {
        // Its renderer has just been built or found, so it fits.
        chosen_ = {.spelled = folder, .real = folder, .trusted = trust_.contains(folder), .unfit = {}};
    }
    if (job_.running()) {
        look();
    }
    settle();
    return !drop_line || this->drop_line(why);
}

bool
AutanaChoice::drop_line(std::string* why) {
    if (line_.empty()) {
        return true;
    }
    if (!file_.empty() && !project::drop_autana(file_, why)) {
        return false;
    }
    log::info(std::format("{} names no autana any more", utf8(file_)));
    forget_line();
    return true;
}

void
AutanaChoice::forget_line() {
    line_.clear();
    named_ = {};
    if (job_.running()) {
        look(); // the one under way knows the line's folder
    }
    settle();
}

bool
AutanaChoice::add(const fs::path& folder, std::string* why) {
    const bool kept = autanas_.add(folder, why);
    settle();
    return kept;
}

bool
AutanaChoice::remove(const fs::path& folder, std::string* why) {
    if (!autanas_.remove(folder, why)) {
        return false;
    }
    if (unfiled_ == folder) {
        unfiled_->clear();
    }
    const bool forgotten = trust_.remove(folder);
    if (!forgotten) {
        *why = "cannot forget your trust in " + utf8(trust_.config);
    } else if (named_.real == folder) {
        named_.trusted = false;
    }
    settle();
    return forgotten;
}

packages::Known
AutanaChoice::known(const std::vector<project::Project>& others) const {
    packages::Known known{.added = autanas_.added(), .uses = {}, .named = {}};
    const auto note = [&](const std::string& project, const std::optional<fs::path>& choice, const fs::path& named) {
        if (choice || named.empty()) {
            known.uses.push_back({.project = project, .checkout = choice.value_or(fs::path{})});
        }
        if (!named.empty() && !packages::is_bundled(named)) {
            known.named.push_back({.project = project, .checkout = named});
        }
    };
    if (open_) {
        note(name_, choice(), line_);
    }
    for (const project::Project& other : others) {
        if (!open_ || other.file != file_) {
            note(other.name, autanas_.choice(other.file), other.autana);
        }
    }
    return known;
}

} // namespace loupe::window
