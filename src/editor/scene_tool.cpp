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
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::editor {

namespace {

constexpr const char* SCENE_EDIT = "scene/scene_edit.py";
constexpr const char* BAKE = "bake/bake.py";

// The script read_all() runs, on scene_edit.py, a scene and where to write: the
// scene's read, then the read of its form on each keys file the scene's
// directors play, as {scene, keys: [{file, tracks, read or why}]}. It fails when
// the scene does not read; a keys file that does not only says `why`.
constexpr const char READ_ALL_SCRIPT[] = "scene_edit_read.py";
constexpr const char READ_ALL[] = R"py(import contextlib, io, json, os, runpy, sys, tomllib
script, scene, out = sys.argv[1:]
sys.path.insert(0, os.path.dirname(script))
def read(command, file):
    sys.argv = [script, command, file]
    with contextlib.redirect_stdout(io.StringIO()) as said:
        try:
            runpy.run_path(script, run_name='__main__')
        except SystemExit as end:
            if end.code:
                raise
    return json.loads(said.getvalue())
def read_keys(file):
    tracks, why = False, io.StringIO()
    try:
        with open(file, 'rb') as text:
            tracks = 'tracks' in tomllib.load(text)
    except (OSError, ValueError):
        pass  # the read below says why
    try:
        with contextlib.redirect_stderr(why):
            return dict(file=file, tracks=tracks, read=read('read-tracks' if tracks else 'read-keys', file))
    except (Exception, SystemExit) as error:
        return dict(file=file, tracks=tracks, why=why.getvalue().strip() or repr(error))
objects = read('read', scene)
files = [item['components'].get('director', {}).get('keys_file') for item in objects['objects']]
with open(out, 'w', encoding='utf-8') as file:
    json.dump(dict(scene=objects, keys=[read_keys(name) for name in dict.fromkeys(files) if name]), file)
)py";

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
    const std::optional<uint32_t> row = file_row(path.saved, key.id);
    const std::string from = row ? std::to_string(*row) : std::string(NEW_KEY);
    return std::format("{}:{}:{}:{}", from, number_text(key.t), vector_text(key.eye), vector_text(key.look_at));
}

// scene_edit.py `command` on `toml`, `args` after it, its log and temporary files in `folder`; a request on `stop`
// ends it, which leaves those files there.
bool
scene_edit(const char* command, const fs::path& toml, std::vector<std::string> args, const fs::path& folder,
           std::string* why, const std::stop_token& stop = {}) {
    args.insert(args.begin(), {command, utf8(toml)});
    return autana_tool(SCENE_EDIT, args, folder / "scene_edit.log", why, stop, {{"TMPDIR", utf8(folder)}}).has_value();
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

// What scene_edit.py read's objects say beyond each one:
// the directors, and which objects are cameras.
struct Roles {
    std::vector<DirectorSource> directors;
    std::set<std::string> cameras;
};

// A director component of scene_edit.py read's JSON.
DirectorSource
read_director(const std::string& object, const nlohmann::json& fields) {
    const nlohmann::json& keys = fields.at("keys_file");
    DirectorSource director{.director = object,
                            .keys = keys.is_null() ? fs::path() : from_utf8(keys.get<std::string>()),
                            .bind = {},
                            .plays = fields.value("play", false),
                            .loops = fields.value("wrap", "") == "loop"};
    for (const auto& [track, target] : fields.at("bind").items()) {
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
                  .components = {},
                  .local = {.position = read_vector(transform.at("position")),
                            .rotation_deg = read_vector(transform.at("rotation")),
                            .scale = read_vector(transform.at("scale"))},
                  .saved = {},
                  .baked = false,
                  .locked = locked.contains(TRANSFORM) ? locked.at(TRANSFORM).get<std::string>() : std::string(),
                  .path_source = std::nullopt};
    for (const auto& [name, fields] : item.at("components").items()) {
        object.components.push_back(name);
        object.baked |= fields.is_object() && fields.contains("bake") && fields.at("bake").get<bool>();
        if (name == CAMERA) {
            roles.cameras.insert(object.path);
        }
        if (name == DIRECTOR) {
            roles.directors.push_back(read_director(object.path, fields));
        }
    }
    object.saved = object.local;
    return object;
}

// Gives each camera a director binds the path of that director's timeline.
void
bind_paths(SceneDoc& doc, const Roles& roles) {
    for (const DirectorSource& director : roles.directors) {
        for (const auto& [track, name] : director.bind) {
            if (Object* object = doc.find(name); object != nullptr && roles.cameras.contains(name)) {
                object->path_source = PathSource{.keys = director.keys, .director = director.director};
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
    doc.directors = std::move(roles.directors);
    return doc;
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
    CameraPath path{.keys_toml = keys_toml, .keys = {}, .saved = {}};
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
    return path;
}

std::optional<ProbeSettings>
read_probes(const ProbeAsk& ask, std::string* why, const std::stop_token& stop) {
    const auto& [toml, pack, folder] = ask;
    // Let the same autana that reads the settings look up the grid in the pack.
    constexpr const char SCRIPT[] = R"py(import json, pathlib, runpy, sys
script, command, settings, pack, out = sys.argv[1:]
sys.argv = [script, command, settings, '-o', out]
sys.path.insert(0, str(pathlib.Path(script).parent))
try:
    runpy.run_path(script, run_name='__main__')
except SystemExit as end:
    if end.code:
        raise
if pack:
    from asset.asset_pack import parse_pack
    from r3d.sh_probe_settings import REQUEST_SUFFIX, SUFFIX
    grid = pathlib.Path(settings).name.removesuffix(REQUEST_SUFFIX) + SUFFIX
    path = pathlib.Path(out)
    data = json.loads(path.read_text(encoding='utf-8'))
    data['baked'] = grid in parse_pack(pathlib.Path(pack).read_bytes())
    path.write_text(json.dumps(data), encoding='utf-8')
)py";
    const fs::path script = folder / "read_probes.py", json = folder / "probes.json";
    std::error_code error;
    fs::create_directories(folder, error);
    if (error || !write_lines(script, {SCRIPT}, &error)) {
        *why = "Cannot read probe settings: " + error.message();
        return std::nullopt;
    }
    const fs::path tools = tool_checkout();
    const std::vector<std::string> args = {utf8(tools / "launcher" / "tools" / SCENE_EDIT), "read-probes", utf8(toml),
                                           utf8(pack), utf8(json)};
    if (!autana_tool(tools, script, args, folder / "probes.log", why, stop)) {
        return std::nullopt;
    }
    ProbeSettings probes;
    probes.toml = toml;
    try {
        const auto read = nlohmann::json::parse(read_text(json));
        if (!read.at("valid").get<bool>()) {
            *why = read.at("error").get<std::string>();
            return std::nullopt;
        }
        probes.baked = read.value("baked", false);
        for (const auto& item : read.at("keys")) {
            const auto key = item.at("key").get<std::string>();
            const auto& value = item.at("value");
            const auto& fallback = item.at("default");
            probes.defaults[key] = fallback.is_string() ? fallback.get<std::string>() : fallback.dump();
            probes.values[key] = value.is_null() ? "" : value.dump();
        }
    } catch (const nlohmann::json::exception& e) {
        *why = std::string("Cannot read probe settings: ") + e.what();
        return std::nullopt;
    }
    if (!probes.values.contains("spacing") || !probes.values.contains("directions") || !probes.values.contains("spp")) {
        *why = "Missing probe settings in read-probes";
        return std::nullopt;
    }
    probes.saved = probes.values;
    probes.packed = probes.values;
    return probes;
}

bool
save_probes(ProbeSettings& probes, const fs::path& folder, std::string* why) {
    std::vector<std::string> args;
    for (const auto& [key, value] : probes.values) {
        if (value != probes.saved.at(key)) {
            args.emplace_back(value.empty() ? "--remove" : "--set");
            args.push_back(value.empty() ? key : std::format("{}={}", key, value));
        }
    }
    return save_with("set-probes", probes.toml, std::move(args), folder, why,
                     [&probes] { probes.saved = probes.values; });
}

std::optional<CameraPath>
read_path(const fs::path& keys_toml, const fs::path& folder, std::string* why) {
    const std::optional<std::string> json =
        autana_read({.script = SCENE_EDIT, .command = "read-keys", .file = keys_toml, .folder = folder}, why);
    return json ? parse_path(*json, keys_toml, why) : std::nullopt;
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

// A tangent as read-tracks gives it: a number or a list, `width` wide.
Value
read_tangent(const nlohmann::json& value, size_t width) {
    Value out{};
    if (value.is_number()) {
        out[0] = value.get<float>();
        return out;
    }
    for (size_t i = 0; i < width; i++) {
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

// A track whose keys read-tracks gives as numbers, or, for a name track,
// the track as it is, kept to be written back so.
Track
read_track(const nlohmann::json& item) {
    Track track;
    track.track = item.at("track").get<std::string>();
    track.path = item.value("path", std::string());
    track.field = item.at("field").get<std::string>();
    const nlohmann::json keys = item.value("keys", nlohmann::json::array());
    if (std::ranges::any_of(keys, [](const nlohmann::json& key) { return key.at("v").is_string(); })) {
        track.kept = item.dump();
        for (const nlohmann::json& key : keys) {
            track.keys.push_back({.t = key.at("t").get<float>(), .v = {}, .in = {}, .out = {}, .id = next_key_id()});
        }
        return track;
    }
    if (item.contains("interp")) {
        const std::string interp = item.at("interp").get<std::string>();
        const auto found = std::ranges::find(INTERPS, interp);
        track.interp = found == INTERPS.end() ? Interp::Linear : static_cast<Interp>(found - INTERPS.begin());
    }
    if (item.contains("offset")) {
        track.offset = read_offset(item.at("offset"));
    }
    for (const nlohmann::json& key : keys) {
        TrackKey read;
        read.t = key.at("t").get<float>();
        read.v = read_value(key.at("v"), track);
        read.id = next_key_id();
        if (key.contains("in")) {
            track.tangents = true;
            read.in = read_tangent(key.at("in"), track.width);
            read.out = read_tangent(key.at("out"), track.width);
        }
        track.keys.push_back(read);
    }
    for (const nlohmann::json& block : item.value("blocks", nlohmann::json::array())) {
        track.blocks.push_back(read_block(block));
    }
    return track;
}

// Gives a row its `from` when the file holds a row with its id: that row's place in its list.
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

// The JSON set-tracks and trck take for the timeline's tracks: read-tracks'
// shape, each row with its `from` when the file holds it (file_row), a kept
// track as it was read.
std::string
tracks_json(const Timeline& timeline) {
    nlohmann::json list = nlohmann::json::array();
    for (const Track& track : timeline.tracks) {
        if (!track.editable()) {
            list.push_back(nlohmann::json::parse(track.kept));
            continue;
        }
        const Track* saved = timeline.saved_as(track);
        const auto from = [saved](auto rows) {
            return [saved, rows](nlohmann::json& row, uint32_t id) {
                if (const std::optional<uint32_t> at = saved != nullptr ? file_row((*saved).*rows, id) : std::nullopt) {
                    row["from"] = *at;
                }
            };
        };
        nlohmann::json item = {{"track", track.track}, {"field", track.field}};
        if (!track.path.empty()) {
            item["path"] = track.path;
        }
        if (track.is_blocks()) {
            item["blocks"] = block_rows(track, from(&Track::blocks));
        } else {
            item["interp"] = INTERPS[static_cast<size_t>(track.interp)];
            item["keys"] = key_rows(track, from(&Track::keys));
        }
        if (const std::optional<Offset>& offset = track.offset) {
            item["offset"] = {{"position", nums(offset->position.data(), offset->position.size())},
                              {"rotation", nums(offset->rotation.data(), offset->rotation.size())}};
        }
        list.push_back(item);
    }
    return nlohmann::json{{"tracks", list}}.dump();
}

// `tracks_json(timeline)` written to `folder`/tracks.json; its path, empty with `why` set.
fs::path
write_tracks(const Timeline& timeline, const fs::path& folder, std::string* why) {
    fs::path file = folder / "tracks.json";
    std::ofstream out(file, std::ios::binary);
    out << tracks_json(timeline);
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
        for (const nlohmann::json& item : parsed.at("tracks")) {
            timeline.tracks.push_back(read_track(item));
        }
    } catch (const nlohmann::json::exception& error) {
        *why = std::string("scene_edit.py read-tracks gave tracks without their fields: ") + error.what();
        return std::nullopt;
    }
    timeline.saved = timeline.tracks;
    return timeline;
}

namespace {

// A keys file that read, as READ_ALL gives it: its form, and its read's JSON.
struct KeysRead {
    bool tracks = false;
    std::string json;
};

// READ_ALL's `keys` that read, by file; the others' reasons go to `unread`.
std::map<fs::path, KeysRead>
parse_keys(const nlohmann::json& keys, std::string& unread) {
    std::map<fs::path, KeysRead> read;
    for (const nlohmann::json& item : keys) {
        if (item.contains("read")) {
            read[from_utf8(item.at("file").get<std::string>())] = {.tracks = item.at("tracks").get<bool>(),
                                                                   .json = item.at("read").dump()};
        } else {
            unread += (unread.empty() ? "" : "; ") + item.at("why").get<std::string>();
        }
    }
    return read;
}

// Adds `doc` to `docs` as `name`, or, when it did not parse, `why` to `unread`.
template <class Doc>
void
take_doc(const std::string& name, std::optional<Doc> doc, std::map<std::string, Doc>& docs, const std::string& why,
         std::string& unread) {
    if (doc) {
        docs.insert_or_assign(name, std::move(*doc));
    } else {
        unread += (unread.empty() ? "" : "; ") + why;
    }
}

} // namespace

SceneRead
parse_all(const std::string& json, const fs::path& toml) {
    SceneRead read;
    std::map<fs::path, KeysRead> keys;
    try {
        const nlohmann::json parsed = nlohmann::json::parse(json);
        read.scene = parse_scene(parsed.at("scene").dump(), toml, &read.why);
        keys = parse_keys(parsed.at("keys"), read.unread);
    } catch (const nlohmann::json::exception& error) {
        read.scene.reset();
        read.why = std::string("scene_edit.py's reads gave no scene: ") + error.what();
    }
    if (!read.scene) {
        return read;
    }
    for (const DirectorSource& source : read.scene->directors) {
        if (const auto found = keys.find(source.keys); found != keys.end() && found->second.tracks) {
            std::string why;
            std::optional<Timeline> timeline = parse_timeline(found->second.json, source, &why);
            take_doc(source.director, std::move(timeline), read.timelines, why, read.unread);
        }
    }
    for (const Object& object : read.scene->objects) {
        const auto found = object.path_source ? keys.find(object.path_source->keys) : keys.end();
        if (found != keys.end() && !found->second.tracks) {
            std::string why;
            std::optional<CameraPath> path = parse_path(found->second.json, found->first, &why);
            take_doc(object.path, std::move(path), read.paths, why, read.unread);
        }
    }
    return read;
}

SceneRead
read_all(const SceneAsk& ask, const std::stop_token& stop) {
    SceneRead read;
    const fs::path script = ask.folder / READ_ALL_SCRIPT, json = ask.folder / "scene.json";
    if (std::error_code error; !write_lines(script, {READ_ALL}, &error)) {
        read.why = "cannot write " + utf8(script) + ": " + error.message();
        return read;
    }
    const std::vector<std::string> args = {utf8(ask.tools / "launcher" / "tools" / SCENE_EDIT), utf8(ask.toml),
                                           utf8(json)};
    if (!autana_tool(ask.tools, script, args, ask.folder / "scene_edit.log", &read.why, stop)) {
        return read;
    }
    return parse_all(read_text(json), ask.toml);
}

bool
save_timeline(Timeline& timeline, const fs::path& folder, std::string* why) {
    if (!timeline.unsaved()) {
        return true;
    }
    const fs::path given = write_tracks(timeline, folder, why);
    return !given.empty() && save_with("set-tracks", timeline.keys_toml, {"--tracks", utf8(given)}, folder, why, [&] {
        // The file now holds each row at its place in its list.
        timeline.saved = timeline.tracks;
    });
}

std::optional<std::vector<uint8_t>>
timeline_trck(const Timeline& timeline, const fs::path& folder, std::string* why, const std::stop_token& stop) {
    const fs::path given = write_tracks(timeline, folder, why);
    const fs::path out = folder / "edited.trck";
    if (given.empty()
        || !scene_edit("trck", timeline.keys_toml, {"--tracks", utf8(given), "--out", utf8(out)}, folder, why, stop)) {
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
