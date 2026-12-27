#include "packages/autanas.hpp"

#include <algorithm>
#include <format>
#include <fstream>
#include <system_error>
#include <utility>

#include <nlohmann/json.hpp>

#include "log/log.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr const char AUTANA_FILE[] = "autana.json";
// What a file that does not read is renamed with.
constexpr const char ASIDE[] = ".bad";
constexpr const char ADDED[] = "added";
constexpr const char PROJECTS[] = "projects";

bool
holds(const std::vector<fs::path>& folders, const fs::path& folder) {
    return std::ranges::find(folders, folder_tag(folder), folder_tag) != folders.end();
}

// The file's object, its two parts of the kind Loupe writes; none for any other text.
std::optional<nlohmann::json>
parsed(const std::string& text) {
    nlohmann::json file = nlohmann::json::parse(text, nullptr, false);
    if (!file.is_object() || !file.value(ADDED, nlohmann::json::array()).is_array()
        || !file.value(PROJECTS, nlohmann::json::object()).is_object()) {
        return std::nullopt;
    }
    return file;
}

// Renames `file`, which does not read, to the first free name beside it.
bool
set_aside(const fs::path& file) {
    std::error_code error;
    fs::path aside = fs::path(file) += ASIDE;
    for (int n = 2; fs::exists(aside, error); ++n) {
        aside = fs::path(file) += std::format("{}{}", ASIDE, n);
    }
    if (!rename_retried(file, aside, error)) {
        return false;
    }
    log::error(std::format("{} does not read: kept as {}, and Loupe starts another", utf8(file), utf8(aside)));
    return true;
}

} // namespace

Autanas::Autanas(fs::path config) : config_(std::move(config)) {
    std::string why;
    if (std::optional<Kept> kept = read(&why)) {
        kept_ = std::move(*kept);
    } else {
        log::error(why);
    }
}

std::optional<Autanas::Kept>
Autanas::read(std::string* why) const {
    const fs::path path = config_ / AUTANA_FILE;
    std::error_code error;
    if (config_.empty() || !fs::exists(path, error)) {
        return Kept{};
    }
    // Opened or not is asked apart from what it holds: one locked for a moment is not corrupt.
    if (!fs::is_regular_file(path, error) || !std::ifstream(path)) {
        *why = std::format("cannot read {}", utf8(path));
        return std::nullopt;
    }
    const std::optional<nlohmann::json> file = parsed(read_text(path));
    if (!file) {
        if (!set_aside(path)) {
            *why = std::format("{} does not read, and cannot be moved aside", utf8(path));
            return std::nullopt;
        }
        return Kept{};
    }
    Kept kept;
    for (const auto& folder : file->value(ADDED, nlohmann::json::array())) {
        if (folder.is_string()) {
            kept.added.push_back(from_utf8(folder.get<std::string>()));
        }
    }
    const nlohmann::json projects = file->value(PROJECTS, nlohmann::json::object());
    for (const auto& [project, folder] : projects.items()) {
        if (folder.is_string()) {
            kept.choices.push_back({.project = from_utf8(project), .folder = from_utf8(folder.get<std::string>())});
        }
    }
    return kept;
}

bool
Autanas::keep(Kept kept, std::string* why) {
    nlohmann::json added = nlohmann::json::array();
    for (const fs::path& folder : kept.added) {
        added.push_back(utf8(folder));
    }
    nlohmann::json projects = nlohmann::json::object();
    for (const Choice& choice : kept.choices) {
        projects[utf8(choice.project)] = utf8(choice.folder);
    }
    const nlohmann::json file = {{ADDED, std::move(added)}, {PROJECTS, std::move(projects)}};
    std::string text;
    try {
        text = file.dump(2);
    } catch (const nlohmann::json::type_error&) {
        *why = "Loupe cannot keep a path that is not UTF-8";
        return false;
    }
    if (config_.empty() || !write_lines(config_ / AUTANA_FILE, {text})) {
        *why = std::format("cannot write {}", utf8(config_ / AUTANA_FILE));
        return false;
    }
    kept_ = std::move(kept);
    return true;
}

std::optional<fs::path>
Autanas::choice(const fs::path& project) const {
    // Asked on every tick, so by name alone: the disk is not read.
    const auto found = std::ranges::find(kept_.choices, folder_tag(project),
                                         [](const Choice& choice) { return folder_tag(choice.project); });
    return found == kept_.choices.end() ? std::nullopt : std::optional(found->folder);
}

bool
Autanas::add(const fs::path& folder, std::string* why) {
    std::optional<Kept> kept = read(why);
    if (!kept) {
        return false;
    }
    if (!holds(kept->added, folder)) {
        kept->added.push_back(folder);
    }
    return keep(std::move(*kept), why);
}

bool
Autanas::remove(const fs::path& folder, std::string* why) {
    std::optional<Kept> kept = read(why);
    if (!kept) {
        return false;
    }
    const std::string tag = folder_tag(folder);
    std::erase_if(kept->added, [&](const fs::path& each) { return folder_tag(each) == tag; });
    for (Choice& choice : kept->choices) {
        if (!choice.folder.empty() && folder_tag(choice.folder) == tag) {
            choice.folder.clear();
        }
    }
    return keep(std::move(*kept), why);
}

bool
Autanas::choose(const fs::path& project, // NOLINT(bugprone-easily-swappable-parameters): the project, then its autana
                const fs::path& folder, std::string* why) {
    std::optional<Kept> kept = read(why);
    if (!kept) {
        return false;
    }
    std::erase_if(kept->choices,
                  [tag = folder_tag(project)](const Choice& choice) { return folder_tag(choice.project) == tag; });
    kept->choices.push_back({.project = project, .folder = folder});
    if (!folder.empty() && !holds(kept->added, folder)) {
        kept->added.push_back(folder);
    }
    return keep(std::move(*kept), why);
}

std::optional<fs::path>
autana_at(std::string_view text, std::string* why) {
    constexpr std::string_view AROUND = " \t\"'";
    const size_t first = text.find_first_not_of(AROUND);
    if (first == std::string_view::npos) {
        *why = "Give the folder of an autana.";
        return std::nullopt;
    }
    text = text.substr(first, text.find_last_not_of(AROUND) - first + 1);
    if (text.find("://") != std::string_view::npos || text.starts_with("git@")) {
        *why = "Loupe cannot fetch a git address yet: clone it, then add its folder.";
        return std::nullopt;
    }
    const fs::path folder = from_utf8(text);
    const std::string named = shown(text);
    std::error_code error;
    if (!folder.is_absolute()) {
        *why = std::format("{} is not a whole path: start it at the disk.", named);
    } else if (!fs::is_directory(folder, error)) {
        *why = std::format("There is no folder {}.", named);
    } else if (!fs::is_regular_file(folder / fs::path(PACK_TOOL), error)) {
        *why = std::format("{} is not an autana: it has no {}.", named, PACK_TOOL);
    } else {
        return real_path(folder);
    }
    return std::nullopt;
}

} // namespace loupe::packages
