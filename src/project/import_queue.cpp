#include "project/import_queue.hpp"

#include <algorithm>
#include <utility>

#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "project/new_import.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// `file` as the changes heard are looked up: in lower case, as a material may
// name it in any. The stamps tell what did change.
std::string
key(const fs::path& file) {
    return lowered(utf8(file.lexically_normal()));
}

// Whether `file` is among `changed`, by their keys, or a folder it is in, which stands for all in it.
bool
heard(const std::set<std::string>& changed, const fs::path& file) {
    for (fs::path at = from_utf8(key(file));; at = at.parent_path()) {
        if (changed.contains(utf8(at))) {
            return true;
        }
        if (at == at.parent_path()) {
            return false;
        }
    }
}

// Whether a change to `changed` can change what `source` is imported as: itself, an import of it, or its materials.
bool
touched(const Asset& source, const std::set<std::string>& changed) {
    const auto hit = [&changed](const fs::path& file) { return heard(changed, file); };
    return hit(source.path) || std::ranges::any_of(source.imports, hit)
           || std::ranges::any_of(materials_of(source.path), hit);
}

// `from`, its sources where they are after `renamed`.
std::set<fs::path>
moved_all(const std::set<fs::path>& from, const Renamed& renamed) {
    std::set<fs::path> to;
    for (const fs::path& source : from) {
        to.insert(moved(source, renamed));
    }
    return to;
}

template <typename T>
std::map<fs::path, T>
moved_all(const std::map<fs::path, T>& from, const Renamed& renamed) {
    std::map<fs::path, T> to;
    for (const auto& [source, value] : from) {
        to.insert_or_assign(moved(source, renamed), value);
    }
    return to;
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

std::string
import_stamps(const fs::path& source, std::vector<fs::path> imports) {
    std::ranges::sort(imports);
    std::string all = file_stamp(source);
    for (const std::vector<fs::path>& files : {materials_of(source), imports}) {
        for (const fs::path& file : files) {
            const fs::path at = file.lexically_normal();
            const fs::path beside = at.lexically_relative(source.parent_path());
            all += "\n" + utf8(beside.empty() ? at : beside) + " " + file_stamp(file);
        }
    }
    return all;
}

void
ImportQueue::open(const std::vector<Asset>& assets, bool takes_new) {
    *this = {};
    takes_new_ = takes_new;
    for (const Asset& asset : assets) {
        if (asset.kind != AssetKind::Source) {
            continue;
        }
        known_.insert(asset.path);
        if (!asset.imports.empty()) {
            made_from_[asset.path] = import_stamps(asset.path, asset.imports);
        }
    }
}

void
ImportQueue::take_new() {
    takes_new_ = true;
}

void
ImportQueue::follow_source(const Asset& asset, bool fresh, Clock::time_point now) {
    // One with no import is followed only while it waits or runs: its change times its wait anew.
    if (asset.imports.empty() && !fresh && !settling_.contains(asset.path)) {
        return;
    }
    // Windows reports a folder for any change in it, an import's own too.
    std::string stamps = import_stamps(asset.path, asset.imports);
    if (const auto last = made_from_.find(asset.path); last != made_from_.end() && last->second == stamps) {
        return;
    }
    if (const std::string why = asset.imports.empty() ? import_lacks(asset.path) : ""; !why.empty()) {
        fresh_.insert(asset.path); // until what it lacks comes
        states_[asset.path] = {.stage = ImportStage::Refused, .why = why};
        return;
    }
    if (Settling& settling = settling_[asset.path]; settling.stamps != stamps) {
        settling = {.stamps = std::move(stamps), .imports = asset.imports, .since = now};
    }
    queue(asset.path);
}

void
ImportQueue::follow(const std::vector<Asset>& assets, const std::vector<fs::path>& changed, Clock::time_point now) {
    std::set<std::string> keys;
    for (const fs::path& file : changed) {
        keys.insert(key(file));
    }
    std::set<fs::path> there;
    for (const Asset& asset : assets) {
        if (asset.kind != AssetKind::Source) {
            continue;
        }
        there.insert(asset.path);
        const bool came = takes_new_ && !known_.contains(asset.path);
        const bool fresh = came || fresh_.contains(asset.path);
        const bool followed = takes_new_ || asked_.contains(asset.path);
        if ((fresh || (followed && touched(asset, keys))) && !locked(asset.path)) {
            follow_source(asset, fresh, now);
        }
    }
    const auto gone = [&there](const fs::path& source) { return !there.contains(source); };
    std::erase_if(fresh_, gone);
    std::erase_if(asked_, gone);
    std::erase_if(waiting_, gone);
    std::erase_if(made_from_, [&gone](const auto& made) { return gone(made.first); });
    std::erase_if(settling_, [&gone](const auto& settling) { return gone(settling.first); });
    std::erase_if(states_, [&](const auto& state) { return gone(state.first) && state.first != running_; });
    known_ = std::move(there);
}

void
ImportQueue::want(const fs::path& source) {
    known_.insert(source);
    asked_.insert(source);
    fresh_.insert(source); // still to settle if its files are heard to change before it runs
    queue(source);
}

bool
ImportQueue::renamed(const Renamed& renamed) {
    known_ = moved_all(known_, renamed);
    fresh_ = moved_all(fresh_, renamed);
    asked_ = moved_all(asked_, renamed);
    states_ = moved_all(states_, renamed);
    made_from_ = moved_all(made_from_, renamed);
    settling_ = moved_all(settling_, renamed);
    for (fs::path& source : waiting_) {
        source = moved(source, renamed);
    }
    const std::optional<fs::path> was = running_;
    if (running_) {
        running_ = moved(*running_, renamed);
    }
    return running_ != was;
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

bool
ImportQueue::settled(const fs::path& source, Clock::time_point now) {
    const auto settling = settling_.find(source);
    if (settling == settling_.end()) {
        return true;
    }
    if (now - settling->second.since < SETTLE) {
        return false;
    }
    std::string stamps = import_stamps(source, settling->second.imports);
    if (stamps == settling->second.stamps) {
        return true;
    }
    settling->second.stamps = std::move(stamps);
    settling->second.since = now;
    return false;
}

std::optional<fs::path>
ImportQueue::next(Clock::time_point now) {
    if (running_) {
        return std::nullopt;
    }
    const auto next = std::ranges::find_if(waiting_, [&](const fs::path& source) { return settled(source, now); });
    if (next == waiting_.end()) {
        return std::nullopt;
    }
    running_ = *next;
    waiting_.erase(next);
    fresh_.erase(*running_);
    states_[*running_] = {.stage = ImportStage::Importing, .why = {}};
    return running_;
}

void
ImportQueue::landed(const ImportEnd& end, const std::vector<Asset>& assets) {
    const std::optional<fs::path> source = std::exchange(running_, std::nullopt);
    if (!source) {
        return;
    }
    if (!known_.contains(*source)) { // it went meanwhile
        states_.erase(*source);
        return;
    }
    made_from_[*source] = end.made_from;
    // One with no import is not followed while it runs: whether it changed is asked here.
    const auto again = std::ranges::find(waiting_, *source);
    const auto asset = std::ranges::find(assets, *source, &Asset::path);
    const bool changed = asset == assets.end() || import_stamps(*source, asset->imports) != end.made_from;
    if (changed && (again != waiting_.end() || end.no_import)) {
        fresh_.insert(*source);
        queue(*source);
        return;
    }
    if (again != waiting_.end()) {
        waiting_.erase(again);
    }
    settling_.erase(*source);
    if (end.no_import) {
        fresh_.insert(*source);
    } else {
        fresh_.erase(*source);
    }
    const ImportStage failed = end.no_import ? ImportStage::Refused : ImportStage::Failed;
    states_[*source] = {.stage = end.why.empty() ? ImportStage::Imported : failed, .why = end.why};
}

void
ImportQueue::put_back() {
    const std::optional<fs::path> source = std::exchange(running_, std::nullopt);
    if (!source) {
        return;
    }
    if (!known_.contains(*source)) {
        states_.erase(*source);
        return;
    }
    std::erase(waiting_, *source);
    waiting_.push_front(*source);
    fresh_.insert(*source);
    states_[*source] = {.stage = ImportStage::Waiting, .why = {}};
}

const std::optional<fs::path>&
ImportQueue::running() const {
    return running_;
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
