#include "editor/scene_tool.hpp"

#include <algorithm>
#include <array>
#include <cctype>
#include <charconv>
#include <cstddef>
#include <format>
#include <functional>
#include <optional>
#include <set>
#include <sstream>
#include <string>
#include <system_error>
#include <utility>
#include <vector>

#include <nlohmann/json.hpp>

#include "paths.hpp"
#include "project/toml_file.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::editor {

namespace {

constexpr const char* SCENE_EDIT = "scene/scene_edit.py";
constexpr const char* BAKE = "bake/bake.py";

// set-keys' FROM for a key added since the file was read.
constexpr const char* NEW_KEY = "new";

// The component scene_edit.py places an object by, and its lock's key.
constexpr const char* TRANSFORM = "transform";
// The component that plays a timeline on the objects it binds.
constexpr const char* DIRECTOR = "director";
// The component a timeline's path is shown on.
constexpr const char* CAMERA = "camera";
// A timeline's file beside the scene, and the source a path is edited in.
constexpr const char* ANIM_SUFFIX = ".anim.toml";
constexpr const char* KEYS_SUFFIX = ".keys.toml";

// `value` as the shortest text that reads back as the same float.
std::string
number_text(float value) {
    std::array<char, 32> digits{};
    const auto [end, error] = std::to_chars(digits.data(), digits.data() + digits.size(), value);
    return {digits.data(), error == std::errc{} ? end : digits.data()};
}

// `values` as X,Y,Z, each number_text.
std::string
vector_text(const std::array<float, 3>& values) {
    std::string text;
    for (size_t i = 0; i < values.size(); i++) {
        text += (i > 0 ? "," : "") + number_text(values[i]);
    }
    return text;
}

std::array<float, 3>
read_vector(const nlohmann::json& value) {
    return {value.at(0).get<float>(), value.at(1).get<float>(), value.at(2).get<float>()};
}

// The path a director's timeline plays, read from the .anim.toml the scene's
// folder holds as TIMELINE.anim.toml (autana's load_scene_clip): its
// .keys.toml source, empty for a clip from a .glb or .fbx. None, with `why`
// set, when that file does not read or names no source.
std::optional<PathSource>
timeline_source(const fs::path& toml, const std::string& timeline, std::string* why) {
    const fs::path anim = toml.parent_path() / from_utf8(timeline + ANIM_SUFFIX);
    const std::optional<toml::table> table = project::parse_file(anim, why);
    if (!table) {
        return std::nullopt;
    }
    const std::optional<std::string> source = (*table)["source"].value<std::string>();
    if (!source) {
        *why = std::format("{}: names no source", utf8(anim));
        return std::nullopt;
    }
    // autana matches the source's suffix in any case (tracks_asset.SOURCE).
    std::string lower = *source;
    std::ranges::transform(lower, lower.begin(), [](unsigned char c) { return static_cast<char>(std::tolower(c)); });
    if (!lower.ends_with(KEYS_SUFFIX)) {
        return PathSource{.keys = {}};
    }
    return PathSource{.keys = anim.parent_path() / from_utf8(*source)};
}

// A path key's set-keys argument: FROM:T:EX,EY,EZ:LX,LY,LZ, FROM the place in
// the file of the table with the key's id.
std::string
key_text(const CameraPath& path, const CameraKey& key) {
    const auto at = std::ranges::find(path.file_ids, key.id);
    const std::string from =
        at == path.file_ids.end() ? std::string(NEW_KEY) : std::to_string(at - path.file_ids.begin());
    return std::format("{}:{}:{}:{}", from, number_text(key.t), vector_text(key.eye), vector_text(key.look_at));
}

// The ids of `keys`, in order.
std::vector<uint32_t>
ids(const std::vector<CameraKey>& keys) {
    std::vector<uint32_t> out;
    out.reserve(keys.size());
    for (const CameraKey& key : keys) {
        out.push_back(key.id);
    }
    return out;
}

// scene_edit.py `command` on `toml`, `args` after it, logged in `folder`.
bool
scene_edit(const char* command, const fs::path& toml, std::vector<std::string> args, const fs::path& folder,
           std::string* why) {
    args.insert(args.begin(), {command, utf8(toml)});
    return autana_tool(SCENE_EDIT, args, folder / "scene_edit.log", why).has_value();
}

// `toml` read by scene_edit.py `command` and its JSON parsed by `parse`; none with `why` set.
template <typename Doc>
std::optional<Doc>
read_with(const char* command, const fs::path& toml, const fs::path& folder, std::string* why,
          std::optional<Doc> (*parse)(const std::string&, const fs::path&, std::string*)) {
    const std::optional<std::string> json =
        autana_read({.script = SCENE_EDIT, .command = command, .file = toml, .folder = folder}, why);
    if (!json) {
        return std::nullopt;
    }
    return parse(*json, toml, why);
}

// scene_edit.py `command` on `toml` with `args`, then `saved` to mark the
// document saved; true at once when `args` is empty, as nothing changed.
bool
save_with(const char* command, const fs::path& toml, std::vector<std::string> args, const fs::path& folder,
          std::string* why, const std::function<void()>& saved) {
    if (args.empty()) {
        return true;
    }
    if (!scene_edit(command, toml, std::move(args), folder, why)) {
        return false;
    }
    saved();
    return true;
}

// Calls `each` on every item of the array `list` in scene_edit.py `command`'s
// JSON; false with `why` set when it has no such array or an item lacks a field.
bool
each_item(const std::string& json, const char* list, const char* command,
          const std::function<void(const nlohmann::json&)>& each, std::string* why) {
    const nlohmann::json parsed = nlohmann::json::parse(json, nullptr, false);
    if (parsed.is_discarded() || !parsed.contains(list) || !parsed[list].is_array()) {
        *why = std::format("scene_edit.py {} gave no {}: {}", command, list, json);
        return false;
    }
    try {
        for (const nlohmann::json& item : parsed[list]) {
            each(item);
        }
    } catch (const nlohmann::json::exception& error) {
        *why = std::format("scene_edit.py {} gave {} without their fields: {}", command, list, error.what());
        return false;
    }
    return true;
}

// A director's timeline and the objects it binds.
struct Director {
    std::string timeline;
    std::vector<std::string> bound;
};

// What scene_edit.py read's objects say beyond each one:
// the directors, and which objects are cameras.
struct Roles {
    std::vector<Director> directors;
    std::set<std::string> cameras;
};

// One object of scene_edit.py read's JSON, its components noted in `roles`.
Object
read_object(const nlohmann::json& item, Roles& roles) {
    const nlohmann::json& transform = item.at("transform");
    const nlohmann::json& locked = item.at("locked");
    Object object{.path = item.at("name").get<std::string>(),
                  .parent = item.at("parent").is_null() ? std::string() : item.at("parent").get<std::string>(),
                  .kind = {},
                  .local = {.position = read_vector(transform.at("position")),
                            .rotation_deg = read_vector(transform.at("rotation")),
                            .scale = read_vector(transform.at("scale"))},
                  .saved = {},
                  .baked = false,
                  .locked = locked.contains(TRANSFORM) ? locked.at(TRANSFORM).get<std::string>() : std::string(),
                  .path_source = std::nullopt};
    for (const auto& [name, fields] : item.at("components").items()) {
        object.kind += (object.kind.empty() ? "" : ", ") + name;
        object.baked |= fields.is_object() && fields.contains("bake") && fields.at("bake").get<bool>();
        if (name == CAMERA) {
            roles.cameras.insert(object.path);
        }
        if (name == DIRECTOR) {
            Director director{.timeline = fields.at("timeline").get<std::string>(), .bound = {}};
            for (const auto& [track, target] : fields.at("bind").items()) {
                director.bound.push_back(target.get<std::string>());
            }
            roles.directors.push_back(std::move(director));
        }
    }
    object.saved = object.local;
    return object;
}

// Gives each camera a director binds the path of that director's timeline;
// false, with `why` set, when a timeline does not read.
bool
bind_paths(SceneDoc& doc, const Roles& roles, std::string* why) {
    for (const Director& director : roles.directors) {
        const std::optional<PathSource> source = timeline_source(doc.toml, director.timeline, why);
        if (!source) {
            return false;
        }
        for (const std::string& name : director.bound) {
            if (Object* object = doc.find(name); object != nullptr && roles.cameras.contains(name)) {
                object->path_source = source;
            }
        }
    }
    return true;
}

} // namespace

std::optional<SceneDoc>
parse_scene(const std::string& json, const fs::path& toml, std::string* why) {
    SceneDoc doc{.toml = toml, .objects = {}};
    Roles roles;
    const auto add = [&doc, &roles](const nlohmann::json& item) { doc.objects.push_back(read_object(item, roles)); };
    if (!each_item(json, "objects", "read", add, why) || !bind_paths(doc, roles, why)) {
        return std::nullopt;
    }
    return doc;
}

std::optional<SceneDoc>
read_scene(const fs::path& toml, const fs::path& folder, std::string* why) {
    return read_with<SceneDoc>("read", toml, folder, why, &parse_scene);
}

std::vector<std::string>
save_args(const SceneDoc& doc) {
    std::vector<std::string> args;
    for (const Object& object : doc.objects) {
        for (const PlacementField& field : PLACEMENT_FIELDS) {
            if (object.local.*field.values != object.saved.*field.values) {
                args.emplace_back("--set");
                args.push_back(std::format("{}.{}.{}={}", object.path, TRANSFORM, field.name,
                                           vector_text(object.local.*field.values)));
            }
        }
    }
    return args;
}

bool
save_scene(SceneDoc& doc, const fs::path& folder, std::string* why) {
    return save_with("set", doc.toml, save_args(doc), folder, why, [&doc] {
        for (Object& object : doc.objects) {
            object.saved = object.local;
        }
    });
}

std::optional<CameraPath>
parse_path(const std::string& json, const fs::path& keys_toml, std::string* why) {
    CameraPath path{.keys_toml = keys_toml, .keys = {}, .saved = {}, .file_ids = {}};
    const auto add = [&path](const nlohmann::json& item) {
        path.keys.push_back({.t = item.at("t").get<float>(),
                             .eye = read_vector(item.at("eye")),
                             .look_at = read_vector(item.at("look_at")),
                             .id = next_key_id()});
    };
    if (!each_item(json, "keys", "read-keys", add, why)) {
        return std::nullopt;
    }
    path.saved = path.keys;
    path.file_ids = ids(path.keys);
    return path;
}

std::optional<CameraPath>
read_path(const fs::path& keys_toml, const fs::path& folder, std::string* why) {
    return read_with<CameraPath>("read-keys", keys_toml, folder, why, &parse_path);
}

std::vector<std::string>
path_args(const CameraPath& path) {
    if (!path.unsaved()) {
        return {};
    }
    std::vector<std::string> args;
    for (const CameraKey& key : path.keys) {
        args.emplace_back("--key");
        args.push_back(key_text(path, key));
    }
    return args;
}

bool
save_path(CameraPath& path, const fs::path& folder, std::string* why) {
    return save_with("set-keys", path.keys_toml, path_args(path), folder, why, [&path] {
        // The file now holds the keys' tables in this order.
        path.saved = path.keys;
        path.file_ids = ids(path.keys);
    });
}

std::vector<std::string>
rebake_rows(const std::string& listing) {
    // A row is tab-separated: output, kind, key, the file that asks for it.
    std::vector<std::string> rows;
    std::istringstream lines(listing);
    for (std::string line; std::getline(lines, line);) {
        if (const size_t tab = line.find('\t'); tab != std::string::npos) {
            rows.push_back(line.substr(0, tab));
        }
    }
    return rows;
}

Rebuild
rebuild(const fs::path& toml, const fs::path& folder, const std::stop_token& stop) {
    Rebuild result;
    const std::optional<std::string> listing =
        autana_tool(BAKE, {"list", utf8(toml), "--missing"}, folder / "bake_list.log", &result.why, stop);
    result.ok = listing.has_value();
    if (listing) {
        result.rebake_rows = rebake_rows(*listing);
    }
    return result;
}

} // namespace loupe::editor
