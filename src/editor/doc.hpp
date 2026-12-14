// What the editor holds and saves: the project, the scene file's objects, each
// placed as the file authors it, and its cameras' paths. Engine state is never
// saved. Every change is an Edit on the project's one EditStack, so undo and
// redo cross every panel, with a scene open or none.
#pragma once

#include <array>
#include <cstddef>
#include <filesystem>
#include <map>
#include <memory>
#include <optional>
#include <string>
#include <vector>

#include "editor/camera_path.hpp"
#include "editor/tracks.hpp"
#include "project/project.hpp"

namespace loupe::editor {

// A placement as the .scene.toml writes it: position, rotation as Euler
// degrees [pitch, yaw, roll] in autana's convention (editor/placement.hpp),
// and scale.
struct Placement {
    std::array<float, 3> position{0.0F, 0.0F, 0.0F};
    std::array<float, 3> rotation_deg{0.0F, 0.0F, 0.0F};
    std::array<float, 3> scale{1.0F, 1.0F, 1.0F};
    bool operator==(const Placement&) const = default;
};

// A placement's three fields by the names the .scene.toml gives them, in the
// file's order.
struct PlacementField {
    const char* name;
    std::array<float, 3> Placement::* values;
};

constexpr std::array<PlacementField, 3> PLACEMENT_FIELDS = {{
    {.name = "position", .values = &Placement::position},
    {.name = "rotation", .values = &Placement::rotation_deg},
    {.name = "scale", .values = &Placement::scale},
}};

// Where a camera's path comes from: its .keys.toml, empty for a clip from a
// .glb, which the editor cannot write.
struct PathSource {
    std::filesystem::path keys;
};

// One scene object. `kind` names its components, comma-separated (a camera
// with a director: camera, director); `baked` a renderer with bake = true.
// `locked` is why its transform may not be placed, as autana's scene_edit.py
// says, empty when it may. `saved` is the placement the file holds, so a save
// writes only the fields that moved. `path_source` is the path of the
// timeline a director binds the camera to, none for any other object.
struct Object {
    std::string path, parent;
    std::string kind;
    Placement local, saved;
    bool baked = false;
    std::string locked;
    std::optional<PathSource> path_source;
};

// Whether the editor may move `object`: scene_edit.py gave no reason it may not.
bool placeable(const Object& object);

// A director as scene_edit.py read gives it: its object, the keys file its
// timeline plays (empty for one from a .glb) and its roles' objects.
struct DirectorSource {
    std::string director;
    std::filesystem::path keys;
    std::map<std::string, std::string> bind;
};

// The scene file, its objects in the file's order, and its directors.
struct SceneDoc {
    std::filesystem::path toml;
    std::vector<Object> objects;
    std::vector<DirectorSource> directors;

    Object* find(const std::string& path);
    const Object* find(const std::string& path) const;
    // Whether any object is placed other than as the file holds it.
    bool unsaved() const;
};

// Every document the editor has open: the project, the scene (none when no
// scene is open), each camera path it can write, by camera name, and each
// track-form timeline, by director.
struct Docs {
    project::Project project;
    SceneDoc scene;
    std::map<std::string, CameraPath> paths;
    std::map<std::string, Timeline> timelines;
};

struct Edit {
    Edit() = default;
    Edit(const Edit&) = delete;
    Edit& operator=(const Edit&) = delete;
    Edit(Edit&&) = delete;
    Edit& operator=(Edit&&) = delete;
    virtual ~Edit() = default;
    virtual void apply(Docs& docs) = 0;
    virtual void undo(Docs& docs) = 0;
    // Whether it changes the open scene's documents, which close with it.
    virtual bool on_scene() const = 0;
};

// Where a Place takes an object from and to.
struct Move {
    Placement before, after;
};

// Moves one object from `move.before` to `move.after`.
class Place final : public Edit {
  public:
    Place(std::string object, const Move& move);
    void apply(Docs& docs) override;
    void undo(Docs& docs) override;

    bool
    on_scene() const override {
        return true;
    }

  private:
    void set(Docs& docs, const Placement& placement) const;
    std::string object_;
    Move move_;
};

// Sets one camera's whole key list from `before` to `after`: a key moved,
// retimed, added or deleted alike.
class SetKeys final : public Edit {
  public:
    SetKeys(std::string camera, std::vector<CameraKey> before, std::vector<CameraKey> after);
    void apply(Docs& docs) override;
    void undo(Docs& docs) override;

    bool
    on_scene() const override {
        return true;
    }

  private:
    void set(Docs& docs, const std::vector<CameraKey>& keys) const;
    std::string camera_;
    std::vector<CameraKey> before_, after_;
};

// Sets one director's whole track list from `before` to `after`: a key or a
// tangent moved, a key added or deleted, a block retimed alike.
class SetTracks final : public Edit {
  public:
    SetTracks(std::string director, std::vector<Track> before, std::vector<Track> after);
    void apply(Docs& docs) override;
    void undo(Docs& docs) override;

    bool
    on_scene() const override {
        return true;
    }

  private:
    void set(Docs& docs, const std::vector<Track>& tracks) const;
    std::string director_;
    std::vector<Track> before_, after_;
};

// Sets the autana checkout the project's tools run from, its `autana`, from
// `before` to `after`.
class SetCheckout final : public Edit {
  public:
    SetCheckout(std::filesystem::path before, std::filesystem::path after);
    void apply(Docs& docs) override;
    void undo(Docs& docs) override;

    bool
    on_scene() const override {
        return false;
    }

  private:
    std::filesystem::path before_, after_;
};

// The one undo history. A push applies the edit and drops whatever was
// undone past it.
class EditStack {
  public:
    void push(std::unique_ptr<Edit> edit, Docs& docs);
    // Forgets every edit on the scene, which is closing; the others keep
    // their order, done or undone.
    void drop_scene();
    // False when there is nothing to undo or redo.
    bool undo(Docs& docs);
    bool redo(Docs& docs);
    bool can_undo() const;
    bool can_redo() const;

  private:
    std::vector<std::unique_ptr<Edit>> edits_;
    size_t done_ = 0; // edits_[0, done_) are applied
};

// A project's documents and the one undo history their edits share.
struct Work {
    Docs docs;
    EditStack edits;

    // EditStack's push, undo and redo on these documents.
    void
    push(std::unique_ptr<Edit> edit) {
        edits.push(std::move(edit), docs);
    }

    bool
    undo() {
        return edits.undo(docs);
    }

    bool
    redo() {
        return edits.redo(docs);
    }
};

} // namespace loupe::editor
