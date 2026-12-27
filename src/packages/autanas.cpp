#include "packages/autanas.hpp"

#include <algorithm>
#include <format>
#include <fstream>
#include <system_error>
#include <utility>

#include <nlohmann/json.hpp>

#include "packages/packages.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr const char AUTANA_FILE[] = "autana.json";
constexpr const char ADDED[] = "added";
constexpr const char PROJECTS[] = "projects";

fs::path
whole(const fs::path& path) {
    std::error_code error;
    const fs::path normal = fs::absolute(path, error).lexically_normal();
    return normal.has_filename() ? normal : normal.parent_path();
}

bool
holds(const std::vector<fs::path>& folders, const fs::path& folder) {
    return std::ranges::any_of(folders, [&](const fs::path& each) { return same_folder(each, folder); });
}

} // namespace

Autanas::Autanas(fs::path config) : config_(std::move(config)), kept_(read()) {}

Autanas::Kept
Autanas::read() const {
    Kept kept;
    if (config_.empty()) {
        return kept;
    }
    std::ifstream in(config_ / AUTANA_FILE);
    const nlohmann::json file = nlohmann::json::parse(in, nullptr, false);
    if (!file.is_object()) {
        return kept;
    }
    for (const auto& folder : file.value(ADDED, nlohmann::json::array())) {
        if (folder.is_string()) {
            kept.added.push_back(from_utf8(folder.get<std::string>()));
        }
    }
    const nlohmann::json projects = file.value(PROJECTS, nlohmann::json::object());
    for (const auto& [project, folder] : projects.items()) {
        if (folder.is_string()) {
            kept.choices.push_back({.project = from_utf8(project), .folder = from_utf8(folder.get<std::string>())});
        }
    }
    return kept;
}

bool
Autanas::write(std::string* why) const {
    nlohmann::json added = nlohmann::json::array();
    for (const fs::path& folder : kept_.added) {
        added.push_back(utf8(folder));
    }
    nlohmann::json projects = nlohmann::json::object();
    for (const Choice& choice : kept_.choices) {
        projects[utf8(choice.project)] = utf8(choice.folder);
    }
    const nlohmann::json file = {{ADDED, std::move(added)}, {PROJECTS, std::move(projects)}};
    if (config_.empty() || !write_lines(config_ / AUTANA_FILE, {file.dump(2)})) {
        *why = std::format("cannot write {}", utf8(config_ / AUTANA_FILE));
        return false;
    }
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
    // Another Loupe window may have written since.
    if (!config_.empty()) {
        kept_ = read();
    }
    if (!holds(kept_.added, folder)) {
        kept_.added.push_back(whole(folder));
    }
    return write(why);
}

bool
Autanas::remove(const fs::path& folder, std::string* why) {
    if (!config_.empty()) {
        kept_ = read();
    }
    std::erase_if(kept_.added, [&](const fs::path& each) { return same_folder(each, folder); });
    for (Choice& choice : kept_.choices) {
        if (same_folder(choice.folder, folder)) {
            choice.folder.clear();
        }
    }
    return write(why);
}

bool
Autanas::choose(const fs::path& project, // NOLINT(bugprone-easily-swappable-parameters): the project, then its autana
                const fs::path& folder, std::string* why) {
    if (!config_.empty()) {
        kept_ = read();
    }
    std::erase_if(kept_.choices,
                  [tag = folder_tag(project)](const Choice& choice) { return folder_tag(choice.project) == tag; });
    kept_.choices.push_back({.project = whole(project), .folder = folder.empty() ? folder : whole(folder)});
    if (!folder.empty() && !holds(kept_.added, folder)) {
        kept_.added.push_back(whole(folder));
    }
    return write(why);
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
    std::error_code error;
    if (!folder.is_absolute()) {
        *why = std::format("{} is not a whole path: start it at the disk.", text);
    } else if (!fs::is_directory(folder, error)) {
        *why = std::format("There is no folder {}.", text);
    } else if (!fs::is_regular_file(folder / fs::path(PACK_TOOL), error)) {
        *why = std::format("{} is not an autana: it has no {}.", text, PACK_TOOL);
    } else {
        return whole(folder);
    }
    return std::nullopt;
}

} // namespace loupe::packages
