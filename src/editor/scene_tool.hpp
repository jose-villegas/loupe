// The editor's calls into autana's tools (tools.hpp's autana_tool):
// scene_edit.py reads a scene's objects and saves changed placements
// (comments and layout kept), and bake.py names the bakes a saved scene
// re-keys. Each writes its log, and the read its JSON, into `folder`. Where
// the pack tool misses a program, each call refuses, saying which.
#pragma once

#include <cstdint>
#include <filesystem>
#include <map>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

#include "editor/doc.hpp"
#include "paths.hpp"

namespace loupe::editor {

// The moved fields written into `doc.toml`, then every object's `saved` set
// to its `local`. False with `why` set, the file and `doc` untouched.
bool save_scene(SceneDoc& doc, const std::filesystem::path& folder, std::string* why);

// The settings and defaults, and whether the open pack (if any) holds the scene's grid.
struct ProbeAsk {
    std::filesystem::path toml, pack, folder;
};

std::optional<ProbeSettings> read_probes(const ProbeAsk& ask, std::string* why, const std::stop_token& stop);
bool save_probes(ProbeSettings& probes, const std::filesystem::path& folder, std::string* why);

struct Rebuild {
    bool ok = false;
    // bake.py list --missing's rows: the bakes the saved scene re-keys.
    std::vector<std::string> rebake_rows;
    std::string why;
};

// After a save: the bakes `toml` now misses. A request on `stop` ends it.
Rebuild rebuild(const std::filesystem::path& toml, const std::filesystem::path& folder,
                const std::stop_token& stop = {});

// The scene_edit.py set arguments for `doc`'s moved fields: one
// --set NAME.FIELD=X,Y,Z each, each number in the fewest digits that read
// back as the same float.
std::vector<std::string> save_args(const SceneDoc& doc);
// read_all's parse of scene_edit.py read's JSON; none with `why` set.
std::optional<SceneDoc> parse_scene(const std::string& json, const std::filesystem::path& toml, std::string* why);
// The camera path in `keys_toml` as scene_edit.py read-keys reads it, each
// key's `from` its place in the file; none with `why` set.
std::optional<CameraPath> read_path(const std::filesystem::path& keys_toml, const std::filesystem::path& folder,
                                    std::string* why);
// `path`'s keys written into its file through scene_edit.py set-keys when they
// changed, then `saved` set to them and each key's `from` to its new place.
// False with `why` set, the file and `path` untouched.
bool save_path(CameraPath& path, const std::filesystem::path& folder, std::string* why);
// The set-keys arguments for `path`: one --key FROM:T:EX,EY,EZ:LX,LY,LZ per key
// in order, FROM its place in the file or `new`, numbers as save_args writes
// them; none when the path is as saved.
std::vector<std::string> path_args(const CameraPath& path);
// read_path's parse of read-keys' JSON; none with `why` set.
std::optional<CameraPath> parse_path(const std::string& json, const std::filesystem::path& keys_toml, std::string* why);

// What the editor opens a scene with: its objects, none with `why` set; the
// path of each camera on a camera-form keys file, and the timeline of each
// director on a track-form one (it has a tracks list), by name. `unread` says of
// each keys file that did not read why, empty when all did.
struct SceneRead {
    std::optional<SceneDoc> scene;
    std::string why;
    std::map<std::string, CameraPath> paths;
    std::map<std::string, Timeline> timelines;
    std::string unread;
};

// A read of the scene `toml` by the autana in `tools`, its log and JSON in `folder`.
struct SceneAsk {
    std::filesystem::path toml, tools, folder;
};

// Reads all of a scene in one start of Python, which is most of what a read
// costs. A request on `stop` ends it, and it counts as failed.
SceneRead read_all(const SceneAsk& ask, const std::stop_token& stop = {});
// read_all's parse of what its Python writes.
SceneRead parse_all(const std::string& json, const std::filesystem::path& toml);

// `timeline`'s tracks written into its file through scene_edit.py set-tracks
// when they changed, then `saved` set to them. False with `why` set, the file
// and `timeline` untouched.
bool save_timeline(Timeline& timeline, const std::filesystem::path& folder, std::string* why);

// Saves each of `docs` with `save`;
// false with `why` naming the file of the first that failed, the rest unsaved.
template <class Doc>
bool
save_each(std::map<std::string, Doc>& docs, bool (*save)(Doc&, const std::filesystem::path&, std::string*),
          const std::filesystem::path& folder, std::string* why, std::filesystem::path Doc::* file = &Doc::keys_toml) {
    for (auto& [name, doc] : docs) {
        if (!save(doc, folder, why)) {
            *why = utf8((doc.*file).filename()) + ": " + *why;
            return false;
        }
    }
    return true;
}

// The TRCK entry a pack would hold for `timeline`'s tracks (scene_edit.py
// trck), for Frames::set_tracks; none with `why` set. A request on `stop` ends it.
std::optional<std::vector<uint8_t>> timeline_trck(const Timeline& timeline, const std::filesystem::path& folder,
                                                  std::string* why, const std::stop_token& stop = {});
// read_all's parse of read-tracks' JSON; none with `why` set.
std::optional<Timeline> parse_timeline(const std::string& json, const DirectorSource& source, std::string* why);
// rebuild's parse of bake.py list's output: the first column of each
// tab-separated row; other lines are notes.
std::vector<std::string> rebake_rows(const std::string& listing);

} // namespace loupe::editor
