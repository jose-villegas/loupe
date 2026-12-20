#include "project/import_queue.hpp"

#include <algorithm>
#include <utility>

#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "project/new_import.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// Whether a change to `file` can change what `source` is imported as: itself,
// an import of it, or, for an .obj, materials or a texture under its folder. A
// folder stands for all in it.
bool
touches(const fs::path& file, const Asset& source) {
    if (within(file, source.path) || std::ranges::find(source.imports, file) != source.imports.end()) {
        return true;
    }
    return lowered(utf8(source.path.extension())) == ".obj" && within(source.path.parent_path(), file)
           && (kind_of(file) == AssetKind::Texture || lowered(utf8(file.extension())) == ".mtl");
}

bool
touched(const Asset& source, const std::vector<fs::path>& changed) {
    return std::ranges::any_of(changed, [&source](const fs::path& file) { return touches(file, source); });
}

// What `source` is made from by `imports`, as the files stand now.
std::string
stamps(const fs::path& source, std::vector<fs::path> imports) {
    std::ranges::sort(imports);
    std::string all = file_stamp(source);
    for (const std::vector<fs::path>& files : {materials_of(source), imports}) {
        for (const fs::path& file : files) {
            all += "\n" + utf8(file.lexically_normal()) + " " + file_stamp(file);
        }
    }
    return all;
}

} // namespace

const char*
stage_name(ImportStage stage) {
    switch (stage) {
        case ImportStage::None: break;
        case ImportStage::Waiting: return "waiting";
        case ImportStage::Importing: return "importing";
        case ImportStage::Imported: return "imported";
        case ImportStage::Failed: return "failed";
        case ImportStage::Refused: return "refused";
    }
    return "";
}

void
ImportQueue::open(const std::vector<Asset>& assets, bool takes_new) {
    *this = {};
    takes_new_ = takes_new;
    for (const Asset& asset : assets) {
        if (asset.kind == AssetKind::Source) {
            known_.insert(asset.path);
        }
    }
}

void
ImportQueue::take_new() {
    takes_new_ = true;
}

void
ImportQueue::follow_source(const Asset& asset, bool fresh) {
    if (!asset.imports.empty()) {
        fresh_.erase(asset.path);
        // Windows reports a folder for any change in it, an import's own too.
        const auto last = made_from_.find(asset.path);
        if (last == made_from_.end() || last->second != stamps(asset.path, asset.imports)) {
            queue(asset.path);
        }
        return;
    }
    if (!fresh) {
        return;
    }
    if (const std::string why = import_refused(asset.path); !why.empty()) {
        fresh_.insert(asset.path); // until what it lacks comes
        states_[asset.path] = {.stage = ImportStage::Refused, .why = why};
        return;
    }
    fresh_.erase(asset.path);
    queue(asset.path);
}

void
ImportQueue::follow(const std::vector<Asset>& assets, const std::vector<fs::path>& changed, Clock::time_point now) {
    changed_at_ = now;
    std::set<fs::path> there;
    for (const Asset& asset : assets) {
        if (asset.kind != AssetKind::Source) {
            continue;
        }
        there.insert(asset.path);
        const bool came = takes_new_ && !known_.contains(asset.path);
        const bool fresh = came || fresh_.contains(asset.path);
        if ((fresh || touched(asset, changed)) && !locked(asset.path)) {
            follow_source(asset, fresh);
        }
    }
    const auto gone = [&there](const fs::path& source) { return !there.contains(source); };
    std::erase_if(fresh_, gone);
    std::erase_if(waiting_, gone);
    std::erase_if(made_from_, [&gone](const auto& made) { return gone(made.first); });
    std::erase_if(states_, [&](const auto& state) { return gone(state.first) && state.first != running_; });
    known_ = std::move(there);
}

void
ImportQueue::want(const fs::path& source) {
    known_.insert(source);
    queue(source);
}

void
ImportQueue::renamed(const Renamed& renamed) {
    std::set<fs::path> known;
    for (const fs::path& source : known_) {
        known.insert(moved(source, renamed));
    }
    known_ = std::move(known);
}

void
ImportQueue::queue(const fs::path& source) {
    if (std::ranges::find(waiting_, source) == waiting_.end()) {
        waiting_.push_back(source);
    }
    if (running_ != source) {
        states_[source] = {.stage = ImportStage::Waiting, .why = {}};
    }
}

std::optional<fs::path>
ImportQueue::next(Clock::time_point now) {
    if (running_ || waiting_.empty() || now - changed_at_ < SETTLE) {
        return std::nullopt;
    }
    running_ = std::move(waiting_.front());
    waiting_.pop_front();
    states_[*running_] = {.stage = ImportStage::Importing, .why = {}};
    return running_;
}

void
ImportQueue::began(const std::vector<fs::path>& imports) {
    if (running_) {
        made_from_[*running_] = stamps(*running_, imports);
    }
}

void
ImportQueue::landed(const std::string& why) {
    const std::optional<fs::path> source = std::exchange(running_, std::nullopt);
    if (!source) {
        return;
    }
    const bool none = !why.empty() && !made_from_.contains(*source); // it got no import
    if (none) {
        fresh_.insert(*source); // until what it lacks comes
    }
    if (std::ranges::find(waiting_, *source) != waiting_.end()) { // it changed meanwhile
        states_[*source] = {.stage = ImportStage::Waiting, .why = {}};
    } else {
        const ImportStage stage = none ? ImportStage::Refused : ImportStage::Failed;
        states_[*source] = {.stage = why.empty() ? ImportStage::Imported : stage, .why = why};
    }
}

bool
ImportQueue::busy() const {
    return running_ || !waiting_.empty();
}

ImportQueue::State
ImportQueue::state(const fs::path& source) const {
    const auto found = states_.find(source);
    return found == states_.end() ? State{} : found->second;
}

const std::map<fs::path, ImportQueue::State>&
ImportQueue::states() const {
    return states_;
}

} // namespace loupe::project
