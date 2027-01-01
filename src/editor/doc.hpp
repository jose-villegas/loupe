// What the editor holds and saves: the project, the scene file's objects, each
// placed as the file authors it, and its cameras' paths. Engine state is never
// saved. Every change is an Edit on the project's one EditStack, so undo and
// redo cross every panel, with a scene open or none.
#pragma once

#include <algorithm>
#include <array>
#include <cstddef>
#include <filesystem>
#include <map>
#include <memory>
#include <optional>
#include <stdexcept>
#include <string>
#include <utility>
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

// One scene object. `baked` marks a renderer with bake = true.
// `locked` is why its transform may not be placed, as autana's scene_edit.py
// says, empty when it may. `saved` is the placement the file holds, so a save
// writes only the fields that moved. `path_source` is the path of the
// timeline a director binds the camera to, none for any other object.
struct Object {
    std::string path, parent;
    std::vector<std::string> components;
    Placement local, saved;
    bool baked = false;
    bool sun = false; // a directional light
    std::string locked;
    std::optional<PathSource> path_source;
};

// Whether the editor may move `object`: scene_edit.py gave no reason it may not.
bool placeable(const Object& object);

// A director as scene_edit.py read gives it: its object, the keys file its
// timeline plays (empty for one from a .glb), its roles' objects, and whether
// it plays from the scene's start, so on the scene's time, and loops.
struct DirectorSource {
    std::string director;
    std::filesystem::path keys;
    std::map<std::string, std::string> bind;
    bool plays = false, loops = false;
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

// Empty values leave the key out. `packed` stays with the displayed grid
// when a save advances `saved`.
using ProbeValues = std::map<std::string, std::string>;

struct ProbeSettings {
    std::filesystem::path toml;
    ProbeValues defaults, values, saved, packed;
    bool baked = false;

    bool
    unsaved() const {
        return values != saved;
    }
};

// Every document the editor has open: the project, the scene (none when no
// scene is open), each camera path it can write, by camera name, and each
// track-form timeline, by director.
struct Docs {
    project::Project project;
    SceneDoc scene;
    std::map<std::string, CameraPath> paths;
    std::map<std::string, Timeline> timelines;
    std::map<std::string, ProbeSettings> probes;

    // Whether the scene, a camera path or a timeline holds other than its file.
    bool
    unsaved() const {
        const auto differs = [](const auto& entry) { return entry.second.unsaved(); };
        return scene.unsaved() || std::ranges::any_of(paths, differs) || std::ranges::any_of(timelines, differs)
               || std::ranges::any_of(probes, differs);
    }
};

// What drives a field of an object: a director's track; none for a field nothing drives.
struct Driver {
    std::string director;
    const Track* track = nullptr; // in the documents
};

// What drives the field `field` (PLACEMENT_FIELDS) of `object`. The one place that decides it: a driven field is shown
// as the timeline has it at every time, so no edit of it moves the object.
Driver driver_of(const Docs& docs, const std::string& object, const std::string& field);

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

    // The file it writes as it is done and undone; empty for an edit of the documents alone.
    virtual std::filesystem::path
    file() const {
        return {};
    }

    // Hears that a save took its file from the text `from` to `to`.
    virtual void
    saved(const std::string& /*from*/, const std::string& /*to*/) {}

    // Gives up what saves changed after it, as the step that follows it; none when none did.
    virtual std::unique_ptr<Edit>
    take_saves() {
        return nullptr;
    }

    // Hears where a file or a folder went by a rename.
    virtual void
    moved(const project::Renamed& /*renamed*/) {}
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

// Sets the whole list `List` of the Doc that `Map` holds under one name, from
// `before` to `after`: a camera's keys, or a director's tracks, each change to
// them (a key moved, retimed, added or deleted, a tangent or a block moved) alike.
template <class Doc, class ItemList, std::map<std::string, Doc> Docs::* Map, ItemList Doc::* List>
class SetList final : public Edit {
  public:
    using Items = ItemList;

    // `name`'s list as the docs hold it; none when they hold no `name`.
    static const Items*
    held(const Docs& docs, const std::string& name) {
        const auto found = (docs.*Map).find(name);
        return found == (docs.*Map).end() ? nullptr : &(found->second.*List);
    }

    // NOLINTNEXTLINE(bugprone-easily-swappable-parameters): before, then after, as every Edit's
    SetList(std::string name, Items before, Items after)
        : name_(std::move(name)), before_(std::move(before)), after_(std::move(after)) {}

    void
    apply(Docs& docs) override {
        set(docs, after_);
    }

    void
    undo(Docs& docs) override {
        set(docs, before_);
    }

    bool
    on_scene() const override {
        return true;
    }

  private:
    void
    set(Docs& docs, const Items& items) const {
        if (const auto found = (docs.*Map).find(name_); found != (docs.*Map).end()) {
            found->second.*List = items;
        }
    }

    std::string name_;
    Items before_, after_;
};

// A camera's keys, by the camera's name.
using SetKeys = SetList<CameraPath, std::vector<CameraKey>, &Docs::paths, &CameraPath::keys>;
// A director's tracks, by the director's name.
using SetTracks = SetList<Timeline, std::vector<Track>, &Docs::timelines, &Timeline::tracks>;
using SetProbes = SetList<ProbeSettings, ProbeValues, &Docs::probes, &ProbeSettings::values>;

// The one undo history. A push applies the edit and drops whatever was
// undone past it.
class EditStack {
  public:
    void push(std::unique_ptr<Edit> edit, Docs& docs);
    // Forgets every edit on the scene, which is closing; the others keep
    // their order, done or undone. What of them was saved stays, as a step
    // where they were.
    void drop_scene();
    // False when there is nothing to undo or redo.
    bool undo(Docs& docs);
    bool redo(Docs& docs);
    bool can_undo() const;
    bool can_redo() const;
    // Whether the next redo is the open scene's own, which drop_scene() drops.
    bool redo_on_scene() const;
    // The file the next undo, or redo, writes; empty for none.
    std::filesystem::path undo_file() const;
    std::filesystem::path redo_file() const;
    // Tells the last edit done to `file` that a save took its text from
    // `from` to `to`, so undoing that edit finds the text it knows.
    bool saved(const std::filesystem::path& file, const std::string& from, const std::string& to);
    // Tells every edit where a file or a folder went by a rename.
    void moved(const project::Renamed& renamed);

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

// A SetList's list edited over many frames (a handle dragged, a field typed)
// as one edit: whose list, the list when it began, and now.
template <class Set> class ListEdit {
  public:
    using Items = typename Set::Items;

    // `name`'s list as shown: this edit's while it is on `name`, else the docs';
    // std::out_of_range when they hold no `name`, as std::map::at.
    const Items&
    shown(const Work& work, const std::string& name) const {
        if (open_ && open_->name == name) {
            return open_->now;
        }
        const Items* held = Set::held(work.docs, name);
        if (held == nullptr) {
            throw std::out_of_range("no document named " + name);
        }
        return *held;
    }

    // Makes `now` `name`'s list, an edit on another name ended first; nothing
    // when the docs hold no `name`.
    void
    set(Work& work, const std::string& name, Items now) {
        const Items* held = Set::held(work.docs, name);
        if (held == nullptr) {
            return;
        }
        if (open_ && open_->name != name) {
            end(work);
        }
        if (!open_) {
            open_ = Open{.name = name, .before = *held, .now = {}};
        }
        open_->now = std::move(now);
    }

    // Pushes the edit as one Set, or nothing when it came back to where it began.
    void
    end(Work& work) {
        if (open_ && open_->now != open_->before) {
            work.push(std::make_unique<Set>(open_->name, open_->before, open_->now));
        }
        open_.reset();
    }

    bool
    open() const {
        return open_.has_value();
    }

  private:
    struct Open {
        std::string name;
        Items before, now;
    };

    std::optional<Open> open_;
};

} // namespace loupe::editor
