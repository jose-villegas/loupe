#include "editor/doc.hpp"

#include <algorithm>
#include <utility>

namespace loupe::editor {

namespace {

// What a keys file may put before a transform's field (ANIM_COMPONENT_TRANSFORM).
constexpr char TRANSFORM_TAG[] = "TRNS.";

} // namespace

Object*
SceneDoc::find(const std::string& path) {
    const auto it = std::ranges::find(objects, path, &Object::path);
    return it == objects.end() ? nullptr : &*it;
}

const Object*
SceneDoc::find(const std::string& path) const {
    const auto it = std::ranges::find(objects, path, &Object::path);
    return it == objects.end() ? nullptr : &*it;
}

bool
SceneDoc::unsaved() const {
    return std::ranges::any_of(objects, [](const Object& object) { return object.local != object.saved; });
}

Driver
driver_of(const Docs& docs, const std::string& object, const std::string& field) {
    for (const auto& [director, timeline] : docs.timelines) {
        for (const Track& track : timeline.tracks) {
            if ((track.field == field || track.field == TRANSFORM_TAG + field) && !track.keys.empty()
                && timeline.object_of(track) == object) {
                return {.director = director, .track = &track};
            }
        }
    }
    const Object* camera = docs.scene.find(object);
    if (camera == nullptr || !camera->path_source || (field != "position" && field != "rotation")) {
        return {};
    }
    // Track-form keys drive only the fields listed in their tracks.
    const auto& keys = camera->path_source->keys;
    if (keys.empty() || std::ranges::none_of(docs.timelines, [&keys](const auto& entry) {
            return entry.second.keys_toml == keys;
        })) {
        return {.director = {}, .camera_path = true};
    }
    return {};
}

bool
placeable(const Object& object) {
    return object.locked.empty();
}

Place::Place(std::string object, const Move& move) : object_(std::move(object)), move_(move) {}

void
Place::set(Docs& docs, const Placement& placement) const {
    if (Object* object = docs.scene.find(object_)) {
        object->local = placement;
    }
}

void
Place::apply(Docs& docs) {
    set(docs, move_.after);
}

void
Place::undo(Docs& docs) {
    set(docs, move_.before);
}

void
EditStack::drop_scene() {
    std::vector<std::unique_ptr<Edit>> kept;
    std::unique_ptr<Edit> saves; // of the file's last edit, until its place comes
    const auto place = [&kept, &saves] {
        if (saves != nullptr) {
            kept.push_back(std::exchange(saves, nullptr));
        }
    };
    size_t done = 0;
    for (size_t i = 0; i < edits_.size(); i++) {
        if (i == done_) { // the file holds what was saved, whether or not its edits are undone since
            place();
            done = kept.size();
        }
        std::unique_ptr<Edit> edit = std::move(edits_[i]);
        // The save's place: where the scene's own edits were, and before the file's next.
        if (edit->on_scene() || (saves != nullptr && edit->file() == saves->file())) {
            place();
        }
        if (!edit->on_scene()) {
            std::unique_ptr<Edit> taken = edit->take_saves();
            kept.push_back(std::move(edit));
            if (taken != nullptr) {
                place();
                saves = std::move(taken);
            }
        }
    }
    place();
    done_ = done_ == edits_.size() ? kept.size() : done;
    edits_ = std::move(kept);
}

void
EditStack::push(std::unique_ptr<Edit> edit, Docs& docs) {
    edits_.resize(done_);
    edit->apply(docs);
    edits_.push_back(std::move(edit));
    done_ = edits_.size();
}

bool
EditStack::undo(Docs& docs) {
    if (!can_undo()) {
        return false;
    }
    done_--;
    edits_[done_]->undo(docs);
    return true;
}

bool
EditStack::redo(Docs& docs) {
    if (!can_redo()) {
        return false;
    }
    edits_[done_]->apply(docs);
    done_++;
    return true;
}

bool
EditStack::can_undo() const {
    return done_ > 0;
}

bool
EditStack::can_redo() const {
    return done_ < edits_.size();
}

bool
EditStack::redo_on_scene() const {
    return can_redo() && edits_[done_]->on_scene();
}

std::filesystem::path
EditStack::undo_file() const {
    return can_undo() ? edits_[done_ - 1]->file() : std::filesystem::path();
}

std::filesystem::path
EditStack::redo_file() const {
    return can_redo() ? edits_[done_]->file() : std::filesystem::path();
}

void
EditStack::moved(const project::Renamed& renamed) {
    for (const std::unique_ptr<Edit>& edit : edits_) {
        edit->moved(renamed);
    }
}

bool
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): from, then to.
EditStack::saved(const std::filesystem::path& file, const std::string& from, const std::string& to) {
    for (size_t i = done_; i > 0; i--) {
        if (edits_[i - 1]->file() == file) {
            edits_[i - 1]->saved(from, to);
            return true;
        }
    }
    return false;
}

} // namespace loupe::editor
