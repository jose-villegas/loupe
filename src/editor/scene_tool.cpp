#include "editor/scene_tool.hpp"

#include <algorithm>
#include <array>
#include <charconv>
#include <cstddef>
#include <cstdlib>
#include <format>
#include <fstream>
#include <functional>
#include <iterator>
#include <map>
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

// The path a director's timeline plays, as scene_edit.py read resolves it,
// and its roles' objects.
struct Director {
    PathSource source;
    std::vector<std::string> bound;
    std::map<std::string, std::string> bind;
};

// What scene_edit.py read's objects say beyond each one:
// the directors, and which objects are cameras.
struct Roles {
    std::vector<Director> directors;
    std::vector<std::string> director_objects; // each director's object, in step with `directors`
    std::set<std::string> cameras;
};

// A director component of scene_edit.py read's JSON.
Director
read_director(const nlohmann::json& fields) {
    const nlohmann::json& keys = fields.at("keys_file");
    Director director{
        .source = {.keys = keys.is_null() ? fs::path() : from_utf8(keys.get<std::string>())}, .bound = {}, .bind = {}};
    for (const auto& [track, target] : fields.at("bind").items()) {
        director.bound.push_back(target.get<std::string>());
        director.bind[track] = target.get<std::string>();
    }
    return director;
}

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
            roles.directors.push_back(read_director(fields));
            roles.director_objects.push_back(object.path);
        }
    }
    object.saved = object.local;
    return object;
}

// Gives each camera a director binds the path of that director's timeline.
void
bind_paths(SceneDoc& doc, const Roles& roles) {
    for (const Director& director : roles.directors) {
        for (const std::string& name : director.bound) {
            if (Object* object = doc.find(name); object != nullptr && roles.cameras.contains(name)) {
                object->path_source = director.source;
            }
        }
    }
}

} // namespace

std::optional<SceneDoc>
parse_scene(const std::string& json, const fs::path& toml, std::string* why) {
    SceneDoc doc{.toml = toml, .objects = {}, .directors = {}};
    Roles roles;
    const auto add = [&doc, &roles](const nlohmann::json& item) { doc.objects.push_back(read_object(item, roles)); };
    if (!each_item(json, "objects", "read", add, why)) {
        return std::nullopt;
    }
    bind_paths(doc, roles);
    for (size_t i = 0; i < roles.directors.size(); i++) {
        doc.directors.push_back({.director = roles.director_objects[i],
                                 .keys = roles.directors[i].source.keys,
                                 .bind = roles.directors[i].bind});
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

namespace {

constexpr std::array<const char*, 3> INTERPS = {"step", "linear", "cubic"};

// `value` as the double its shortest text reads as, so the JSON, and the file
// set-tracks writes from it, carry 0.1 and not the float's binary expansion.
double
num(float value) {
    return std::strtod(number_text(value).c_str(), nullptr);
}

std::vector<double>
nums(const float* values, size_t count) {
    std::vector<double> out;
    out.reserve(count);
    for (size_t i = 0; i < count; i++) {
        out.push_back(num(values[i]));
    }
    return out;
}

Value
read_value(const nlohmann::json& value, Track& track) {
    Value out{};
    if (value.is_number()) {
        track.scalar = true;
        track.width = 1;
        out[0] = value.get<float>();
        return out;
    }
    track.width = static_cast<uint8_t>(std::min<size_t>(value.size(), out.size()));
    for (size_t i = 0; i < track.width; i++) {
        out[i] = value.at(i).get<float>();
    }
    return out;
}

nlohmann::json
value_json(const Track& track, const Value& value) {
    if (track.scalar) {
        return num(value[0]);
    }
    return nums(value.data(), track.width);
}

// A track's offset as read-tracks gives it: a position and a rotation, each optional.
Offset
read_offset(const nlohmann::json& offset) {
    Offset read;
    if (offset.contains("position")) {
        read.position = read_vector(offset.at("position"));
    }
    if (offset.contains("rotation")) {
        const nlohmann::json& q = offset.at("rotation");
        read.rotation = {q.at(0).get<float>(), q.at(1).get<float>(), q.at(2).get<float>(), q.at(3).get<float>()};
    }
    return read;
}

// A clip block as read-tracks gives it; speed and blend_ms only when the file has them.
ClipBlock
read_block(const nlohmann::json& block) {
    ClipBlock read;
    read.t = block.at("t").get<float>();
    read.clip = block.at("clip").get<std::string>();
    read.id = next_key_id();
    if (block.contains("speed")) {
        read.speed = block.at("speed").get<float>();
    }
    if (block.contains("blend_ms")) {
        read.blend_ms = block.at("blend_ms").get<float>();
    }
    return read;
}

Track
read_track(const nlohmann::json& item, std::map<uint32_t, uint32_t>& file_rows) {
    Track track;
    track.track = item.at("track").get<std::string>();
    track.path = item.value("path", std::string());
    track.field = item.at("field").get<std::string>();
    if (item.contains("interp")) {
        const std::string interp = item.at("interp").get<std::string>();
        const auto found = std::ranges::find(INTERPS, interp);
        track.interp = found == INTERPS.end() ? Interp::Linear : static_cast<Interp>(found - INTERPS.begin());
    }
    if (item.contains("offset")) {
        track.offset = read_offset(item.at("offset"));
    }
    for (const nlohmann::json& key : item.value("keys", nlohmann::json::array())) {
        TrackKey read;
        read.t = key.at("t").get<float>();
        read.v = read_value(key.at("v"), track);
        read.id = next_key_id();
        if (key.contains("in")) {
            track.tangents = true;
            Track scratch = track;
            read.in = read_value(key.at("in"), scratch);
            read.out = read_value(key.at("out"), scratch);
        }
        file_rows[read.id] = key.at("from").get<uint32_t>();
        track.keys.push_back(read);
    }
    for (const nlohmann::json& block : item.value("blocks", nlohmann::json::array())) {
        track.blocks.push_back(read_block(block));
        file_rows[track.blocks.back().id] = block.at("from").get<uint32_t>();
    }
    return track;
}

// Each row's `from` when `file_rows` has its id: the place in its list the file holds it at.
using FromFn = std::function<void(nlohmann::json& row, uint32_t id)>;

nlohmann::json
block_rows(const Track& track, const FromFn& from) {
    nlohmann::json blocks = nlohmann::json::array();
    for (const ClipBlock& block : track.blocks) {
        nlohmann::json row = {{"t", num(block.t)}, {"clip", block.clip}};
        if (block.speed) {
            row["speed"] = num(*block.speed);
        }
        if (block.blend_ms) {
            row["blend_ms"] = num(*block.blend_ms);
        }
        from(row, block.id);
        blocks.push_back(row);
    }
    return blocks;
}

nlohmann::json
key_rows(const Track& track, const FromFn& from) {
    nlohmann::json keys = nlohmann::json::array();
    for (const TrackKey& key : track.keys) {
        nlohmann::json row = {{"t", num(key.t)}, {"v", value_json(track, key.v)}};
        if (track.tangents) {
            row["in"] = value_json(track, key.in);
            row["out"] = value_json(track, key.out);
        }
        from(row, key.id);
        keys.push_back(row);
    }
    return keys;
}

// The JSON set-tracks and trck take for `tracks`: read-tracks' shape, each
// row with its `from` when `file_rows` has its id.
std::string
tracks_json(const std::vector<Track>& tracks, const std::map<uint32_t, uint32_t>& file_rows) {
    const FromFn from = [&file_rows](nlohmann::json& row, uint32_t id) {
        if (const auto found = file_rows.find(id); found != file_rows.end()) {
            row["from"] = found->second;
        }
    };
    nlohmann::json list = nlohmann::json::array();
    for (const Track& track : tracks) {
        nlohmann::json item = {{"track", track.track}, {"field", track.field}};
        if (!track.path.empty()) {
            item["path"] = track.path;
        }
        if (track.is_blocks()) {
            item["blocks"] = block_rows(track, from);
        } else {
            item["interp"] = INTERPS[static_cast<size_t>(track.interp)];
            item["keys"] = key_rows(track, from);
        }
        if (const std::optional<Offset>& offset = track.offset) {
            item["offset"] = {{"position", nums(offset->position.data(), offset->position.size())},
                              {"rotation", nums(offset->rotation.data(), offset->rotation.size())}};
        }
        list.push_back(item);
    }
    return nlohmann::json{{"tracks", list}}.dump();
}

// `tracks_json(tracks)` written to `folder`/tracks.json; its path, empty with `why` set.
fs::path
write_tracks(const Timeline& timeline, const fs::path& folder, std::string* why) {
    fs::path file = folder / "tracks.json";
    std::ofstream out(file, std::ios::binary);
    out << tracks_json(timeline.tracks, timeline.file_rows);
    if (!out) {
        *why = "cannot write " + utf8(file);
        return {};
    }
    return file;
}

} // namespace

std::optional<Timeline>
parse_timeline(const std::string& json, const DirectorSource& source, std::string* why) {
    Timeline timeline;
    timeline.director = source.director;
    timeline.bind = source.bind;
    timeline.keys_toml = source.keys;
    const nlohmann::json parsed = nlohmann::json::parse(json, nullptr, false);
    if (parsed.is_discarded() || !parsed.contains("tracks")) {
        *why = "scene_edit.py read-tracks gave no tracks: " + json;
        return std::nullopt;
    }
    try {
        timeline.animation = parsed.value("animation", std::string());
        for (const nlohmann::json& item : parsed.at("tracks")) {
            timeline.tracks.push_back(read_track(item, timeline.file_rows));
        }
    } catch (const nlohmann::json::exception& error) {
        *why = std::string("scene_edit.py read-tracks gave tracks without their fields: ") + error.what();
        return std::nullopt;
    }
    timeline.saved = timeline.tracks;
    return timeline;
}

bool
is_track_form(const fs::path& keys_toml, std::string* why) {
    const std::optional<toml::table> keys = project::parse_file(keys_toml, why);
    return keys && keys->contains("tracks");
}

std::optional<Timeline>
read_timeline(const DirectorSource& source, const fs::path& folder, std::string* why) {
    const std::optional<std::string> json =
        autana_read({.script = SCENE_EDIT, .command = "read-tracks", .file = source.keys, .folder = folder}, why);
    if (!json) {
        return std::nullopt;
    }
    return parse_timeline(*json, source, why);
}

bool
save_timeline(Timeline& timeline, const fs::path& folder, std::string* why) {
    if (!timeline.unsaved()) {
        return true;
    }
    const fs::path given = write_tracks(timeline, folder, why);
    if (given.empty() || !scene_edit("set-tracks", timeline.keys_toml, {"--tracks", utf8(given)}, folder, why)) {
        return false;
    }
    // The file now holds each row at its place in the list.
    timeline.file_rows.clear();
    for (const Track& track : timeline.tracks) {
        for (size_t i = 0; i < track.keys.size(); i++) {
            timeline.file_rows[track.keys[i].id] = static_cast<uint32_t>(i);
        }
        for (size_t i = 0; i < track.blocks.size(); i++) {
            timeline.file_rows[track.blocks[i].id] = static_cast<uint32_t>(i);
        }
    }
    timeline.saved = timeline.tracks;
    return true;
}

std::optional<std::vector<uint8_t>>
timeline_trck(const Timeline& timeline, const fs::path& folder, std::string* why) {
    const fs::path given = write_tracks(timeline, folder, why);
    const fs::path out = folder / "edited.trck";
    if (given.empty()
        || !scene_edit("trck", timeline.keys_toml, {"--tracks", utf8(given), "--out", utf8(out)}, folder, why)) {
        return std::nullopt;
    }
    std::ifstream in(out, std::ios::binary);
    std::vector<uint8_t> bytes((std::istreambuf_iterator<char>(in)), std::istreambuf_iterator<char>());
    if (bytes.empty()) {
        *why = "scene_edit.py trck wrote nothing to " + utf8(out);
        return std::nullopt;
    }
    return bytes;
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
