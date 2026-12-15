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

namespace loupe::editor {

// The scene's objects as scene_edit.py reads them; none with `why` set.
std::optional<SceneDoc> read_scene(const std::filesystem::path& toml, const std::filesystem::path& folder,
                                   std::string* why);
// The moved fields written into `doc.toml`, then every object's `saved` set
// to its `local`. False with `why` set, the file and `doc` untouched.
bool save_scene(SceneDoc& doc, const std::filesystem::path& folder, std::string* why);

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
// read_scene's parse of scene_edit.py read's JSON; none with `why` set.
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
// Whether `keys_toml` is a track-form keys file (it has a tracks list), which
// read_timeline reads; a camera-form one is read_path's. False with `why` set
// when it does not parse.
bool is_track_form(const std::filesystem::path& keys_toml, std::string* why);
// The track-form timeline of `source`, a director, as scene_edit.py read-tracks
// reads its keys file; none with `why` set, as for a camera-form file, which
// read_path reads.
std::optional<Timeline> read_timeline(const DirectorSource& source, const std::filesystem::path& folder,
                                      std::string* why);
// `timeline`'s tracks written into its file through scene_edit.py set-tracks
// when they changed, then `saved` set to them. False with `why` set, the file
// and `timeline` untouched.
bool save_timeline(Timeline& timeline, const std::filesystem::path& folder, std::string* why);

// Saves each of `docs` (camera paths or timelines, by name) with `save`;
// false with `why` naming the first that failed, the rest unsaved.
template <class Doc>
bool
save_each(std::map<std::string, Doc>& docs, bool (*save)(Doc&, const std::filesystem::path&, std::string*),
          const std::filesystem::path& folder, std::string* why) {
    for (auto& [name, doc] : docs) {
        if (!save(doc, folder, why)) {
            *why = name + ": " + *why;
            return false;
        }
    }
    return true;
}

// The TRCK entry a pack would hold for `timeline`'s tracks (scene_edit.py
// trck), for Frames::set_tracks; none with `why` set.
std::optional<std::vector<uint8_t>> timeline_trck(const Timeline& timeline, const std::filesystem::path& folder,
                                                  std::string* why);
// read_timeline's parse of read-tracks' JSON; none with `why` set.
std::optional<Timeline> parse_timeline(const std::string& json, const DirectorSource& source, std::string* why);
// rebuild's parse of bake.py list's output: the first column of each
// tab-separated row; other lines are notes.
std::vector<std::string> rebake_rows(const std::string& listing);

} // namespace loupe::editor
