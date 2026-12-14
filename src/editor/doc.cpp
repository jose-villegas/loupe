#include "editor/doc.hpp"

#include <algorithm>
#include <utility>

namespace loupe::editor {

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

SetKeys::SetKeys(std::string camera, std::vector<CameraKey> before, std::vector<CameraKey> after)
    : camera_(std::move(camera)), before_(std::move(before)), after_(std::move(after)) {}

void
SetKeys::set(Docs& docs, const std::vector<CameraKey>& keys) const {
    if (const auto path = docs.paths.find(camera_); path != docs.paths.end()) {
        path->second.keys = keys;
    }
}

void
SetKeys::apply(Docs& docs) {
    set(docs, after_);
}

void
SetKeys::undo(Docs& docs) {
    set(docs, before_);
}

SetTracks::SetTracks(std::string director, std::vector<Track> before, std::vector<Track> after)
    : director_(std::move(director)), before_(std::move(before)), after_(std::move(after)) {}

void
SetTracks::set(Docs& docs, const std::vector<Track>& tracks) const {
    if (const auto timeline = docs.timelines.find(director_); timeline != docs.timelines.end()) {
        timeline->second.tracks = tracks;
    }
}

void
SetTracks::apply(Docs& docs) {
    set(docs, after_);
}

void
SetTracks::undo(Docs& docs) {
    set(docs, before_);
}

SetCheckout::SetCheckout(std::filesystem::path before, std::filesystem::path after)
    : before_(std::move(before)), after_(std::move(after)) {}

void
SetCheckout::apply(Docs& docs) {
    docs.project.autana = after_;
}

void
SetCheckout::undo(Docs& docs) {
    docs.project.autana = before_;
}

void
EditStack::drop_scene() {
    const auto done = std::ranges::count_if(edits_.begin(), edits_.begin() + static_cast<std::ptrdiff_t>(done_),
                                            [](const std::unique_ptr<Edit>& edit) { return !edit->on_scene(); });
    std::erase_if(edits_, [](const std::unique_ptr<Edit>& edit) { return edit->on_scene(); });
    done_ = static_cast<size_t>(done);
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

} // namespace loupe::editor
