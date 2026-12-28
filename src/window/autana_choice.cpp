#include "window/autana_choice.hpp"

#include <algorithm>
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

AutanaChoice::AutanaChoice(const fs::path& config, packages::Fetched store, Look look)
    : trust_{.config = config}, autanas_(config), store_(std::move(store)), look_(std::move(look)) {}

void
AutanaChoice::open(const project::Project& project) {
    close();
    open_ = true;
    name_ = project.name;
    file_ = project.file;
    line_ = project.autana;
    line_address_ = project.autana_address;
    look();
}

void
AutanaChoice::close() {
    open_ = false;
    name_.clear();
    file_.clear();
    line_.clear();
    line_address_.reset();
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
    if (chosen.empty() && line_.empty() && !line_address_) {
        job_.stop();
        chosen_ = {};
        named_ = {};
        settle();
        return;
    }
    job_.start([look = look_, trust = trust_, store = store_, chosen, line = line_, address = line_address_] {
        const auto at = [&](const fs::path& folder) {
            if (folder.empty()) {
                return FolderLook{};
            }
            std::string cut_short;
            (void)store.finish_move(folder, &cut_short);
            FolderLook got = look(trust, folder);
            got.source = store.source(got.real);
            if (got.unfit.empty()) {
                got.unfit = cut_short;
            }
            return got;
        };
        return Looks{.chosen = at(chosen), .named = at(address ? store.find(*address) : line)};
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
    if (!choice && line_address_ && named_.real.empty()) {
        return AutanaQuestion{
            .address = shown(*line_address_), .named = true, .unfit = shown(std::string_view(line_address_->refused))};
    }
    const FolderLook& look = choice ? chosen_ : named_;
    if (look.real.empty() || (choice && look.trusted)) {
        return std::nullopt;
    }
    return AutanaQuestion{.folder = look.real,
                          .spelled = look.spelled,
                          .source = look.source,
                          .named = !choice,
                          .trusted = look.trusted,
                          .unfit = look.unfit};
}

bool
AutanaChoice::trust(const fs::path& folder, const std::optional<packages::Source>& source, std::string* why) {
    if (store_.source(folder) != source) {
        *why = std::format("{} holds another autana, or another commit, than the one shown: look again", shown(folder));
        look();
        return false;
    }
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
        chosen_.source = store_.source(folder);
    }
    if (job_.running()) {
        look();
    }
    settle();
    return !drop_line || this->drop_line(why);
}

bool
AutanaChoice::drop_line(std::string* why) {
    if (line_.empty() && !line_address_) {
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
    line_address_.reset();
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

bool
AutanaChoice::lists(const fs::path& folder) const {
    return std::ranges::find(autanas_.added(), folder_tag(folder), folder_tag) != autanas_.added().end();
}

packages::Known
AutanaChoice::known(const std::vector<project::Project>& others) const {
    packages::Known known{.added = autanas_.added(), .uses = {}, .named = {}, .store = store_};
    const auto note = [&](const std::string& project, const std::optional<fs::path>& choice, const fs::path& line,
                          const std::optional<GitAddress>& address) {
        const fs::path named = address ? store_.find(*address) : line;
        if (choice || (line.empty() && !address)) {
            known.uses.push_back({.project = project, .checkout = choice.value_or(fs::path{})});
        }
        if (!named.empty() && !packages::is_bundled(named)) {
            known.named.push_back({.project = project, .checkout = named});
        }
    };
    if (open_) {
        note(name_, choice(), line_, line_address_);
    }
    for (const project::Project& other : others) {
        if (!open_ || other.file != file_) {
            note(other.name, autanas_.choice(other.file), other.autana, other.autana_address);
        }
    }
    return known;
}

} // namespace loupe::window
