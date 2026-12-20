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

void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): from, then to.
EditStack::saved(const std::filesystem::path& file, const std::string& from, const std::string& to) {
    for (size_t i = done_; i > 0; i--) {
        if (edits_[i - 1]->file() == file) {
            edits_[i - 1]->saved(from, to);
            return;
        }
    }
}

} // namespace loupe::editor
