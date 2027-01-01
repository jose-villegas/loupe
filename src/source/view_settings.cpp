#include "source/view_settings.hpp"

#include <algorithm>
#include <format>
#include <fstream>
#include <map>

#include <nlohmann/json.hpp>

#include "paths.hpp"

namespace loupe::source {

namespace fs = std::filesystem;

namespace {

constexpr const char SOURCES_FILE[] = "sources.json";
constexpr const char UP[] = "up";
constexpr const char TEXTURES[] = "textures";
constexpr const char TEXTURED[] = "textured";
constexpr const char MARKS[] = "marks";
constexpr const char ORIGIN[] = "origin";

// The kept file; an empty object when there is none, or it does not parse.
nlohmann::json
read_kept(const fs::path& config) {
    std::ifstream in(config / SOURCES_FILE);
    const nlohmann::json kept = nlohmann::json::parse(in, nullptr, false);
    return kept.is_object() ? kept : nlohmann::json::object();
}

std::string
key_of(const fs::path& file) {
    return utf8(fs::absolute(file).lexically_normal());
}

// What is kept for `file`; null for nothing.
nlohmann::json
kept_of(const fs::path& config, const fs::path& file) { // NOLINT(bugprone-easily-swappable-parameters): folder, file
    return config.empty() ? nlohmann::json() : read_kept(config).value(key_of(file), nlohmann::json());
}

} // namespace

ViewSettings
view_settings(
    const fs::path& config, // NOLINT(bugprone-easily-swappable-parameters): the settings folder, then the file
    const fs::path& file) {
    ViewSettings settings;
    const nlohmann::json kept = kept_of(config, file);
    const auto text = [&kept](const char* key) {
        const auto value = kept.find(key);
        return value != kept.end() && value->is_string() ? value->get<std::string>() : std::string();
    };
    const auto named = std::ranges::find(UP_NAMES, text(UP));
    if (named != UP_NAMES.end()) {
        settings.up = static_cast<Up>(named - UP_NAMES.begin());
    }
    settings.textures = from_utf8(text(TEXTURES));
    return settings;
}

SceneSwitches
older_switches(const fs::path& config, // NOLINT(bugprone-easily-swappable-parameters): as view_settings()
               const fs::path& scene) {
    const nlohmann::json kept = kept_of(config, scene);
    const auto flag = [&kept](const char* key, bool otherwise) {
        const auto on = kept.find(key);
        return on != kept.end() && on->is_boolean() ? on->get<bool>() : otherwise;
    };
    SceneSwitches switches;
    switches.textured = flag(TEXTURED, switches.textured);
    switches.marks = flag(MARKS, switches.marks);
    switches.origin = flag(ORIGIN, switches.origin);
    return switches;
}

bool
keep_view_settings(const fs::path& config, // NOLINT(bugprone-easily-swappable-parameters): as view_settings()
                   const fs::path& file, const ViewSettings& settings, std::string* why) {
    nlohmann::json kept = read_kept(config);
    kept[key_of(file)] = {{UP, UP_NAMES.at(static_cast<size_t>(settings.up))}, {TEXTURES, utf8(settings.textures)}};
    if (!write_lines(config / SOURCES_FILE, {kept.dump(2)})) {
        *why = std::format("cannot write {}", utf8(config / SOURCES_FILE));
        return false;
    }
    return true;
}

mat4f_t
upright(Up up) {
    // Each row is the file's axis that becomes the view's right, up and back.
    switch (up) {
        case Up::PlusY: return {{{1, 0, 0, 0}, {0, 1, 0, 0}, {0, 0, 1, 0}, {0, 0, 0, 1}}};
        case Up::MinusY: return {{{1, 0, 0, 0}, {0, -1, 0, 0}, {0, 0, -1, 0}, {0, 0, 0, 1}}};
        case Up::PlusZ: return {{{1, 0, 0, 0}, {0, 0, 1, 0}, {0, -1, 0, 0}, {0, 0, 0, 1}}};
        case Up::MinusZ: return {{{1, 0, 0, 0}, {0, 0, -1, 0}, {0, 1, 0, 0}, {0, 0, 0, 1}}};
        case Up::PlusX: return {{{0, -1, 0, 0}, {1, 0, 0, 0}, {0, 0, 1, 0}, {0, 0, 0, 1}}};
        case Up::MinusX: return {{{0, 1, 0, 0}, {-1, 0, 0, 0}, {0, 0, 1, 0}, {0, 0, 0, 1}}};
    }
    return mat4f_identity();
}

int
locate_images(SourceMesh& mesh, const fs::path& folder) {
    std::map<std::string, fs::path> by_name;
    std::error_code error;
    for (fs::recursive_directory_iterator it(folder, fs::directory_options::skip_permission_denied, error), end;
         !error && it != end; it.increment(error)) {
        std::error_code unread;
        if (it->is_regular_file(unread)) {
            by_name.try_emplace(lowered(utf8(it->path().filename())), it->path());
        }
    }
    int found = 0;
    for (SourceImage& image : mesh.images) {
        std::error_code unread;
        if (!image.bytes.empty() || fs::is_regular_file(image.file, unread)) {
            continue;
        }
        if (const auto named = by_name.find(lowered(utf8(image.file.filename()))); named != by_name.end()) {
            image.file = named->second;
            found++;
        }
    }
    mesh.images_missing -= found;
    return found;
}

std::optional<SourceMesh>
read_located(const std::filesystem::path& file, // NOLINT(bugprone-easily-swappable-parameters): file, then folder
             const std::filesystem::path& textures, std::string* why, const std::stop_token& stop) {
    std::optional<SourceMesh> mesh = read_source(file, why, stop);
    if (mesh && mesh->images_missing > 0 && !textures.empty()) {
        (void)locate_images(*mesh, textures);
    }
    return mesh;
}

} // namespace loupe::source
