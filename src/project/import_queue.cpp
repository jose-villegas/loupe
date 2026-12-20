#include "project/import_queue.hpp"

#include <algorithm>
#include <utility>

#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "project/new_import.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// Whether a change to `file` can change what `source`, made with `materials`,
// is imported as: itself, an import of it, or one of those. A folder stands for
// all in it, and case is passed over: the stamps tell what did change.
bool
touches(const fs::path& file, const Asset& source, const std::vector<fs::path>& materials) {
    if (within(file, source.path) || std::ranges::find(source.imports, file) != source.imports.end()) {
        return true;
    }
    const fs::path heard = from_utf8(lowered(utf8(file)));
    return std::ranges::any_of(materials, [&heard](const fs::path& each) {
        return within(heard, from_utf8(lowered(utf8(each.lexically_normal()))));
    });
}

bool
touched(const Asset& source, const std::vector<fs::path>& changed) {
    const std::vector<fs::path> materials = materials_of(source.path);
    return std::ranges::any_of(changed, [&](const fs::path& file) { return touches(file, source, materials); });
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
ImportQueue::follow_source(const Asset& asset, bool fresh) {
    if (asset.imports.empty() && !fresh) {
        return;
    }
    // Windows reports a folder for any change in it, an import's own too.
    const auto last = made_from_.find(asset.path);
    if (last != made_from_.end() && last->second == import_stamps(asset.path, asset.imports)) {
        return;
    }
    if (const std::string why = asset.imports.empty() ? import_lacks(asset.path) : ""; !why.empty()) {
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
        const bool followed = takes_new_ || asked_.contains(asset.path);
        if ((fresh || (followed && touched(asset, changed))) && !locked(asset.path)) {
            follow_source(asset, fresh);
        }
    }
    const auto gone = [&there](const fs::path& source) { return !there.contains(source); };
    std::erase_if(fresh_, gone);
    std::erase_if(asked_, gone);
    std::erase_if(waiting_, gone);
    std::erase_if(made_from_, [&gone](const auto& made) { return gone(made.first); });
    std::erase_if(states_, [&](const auto& state) { return gone(state.first) && state.first != running_; });
    known_ = std::move(there);
}

void
ImportQueue::want(const fs::path& source) {
    known_.insert(source);
    asked_.insert(source);
    queue(source);
}

bool
ImportQueue::renamed(const Renamed& renamed) {
    known_ = moved_all(known_, renamed);
    fresh_ = moved_all(fresh_, renamed);
    asked_ = moved_all(asked_, renamed);
    states_ = moved_all(states_, renamed);
    made_from_ = moved_all(made_from_, renamed);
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
    if (end.no_import) {
        fresh_.insert(*source);
    }
    if (const auto again = std::ranges::find(waiting_, *source); again != waiting_.end()) {
        const auto asset = std::ranges::find(assets, *source, &Asset::path);
        if (asset == assets.end() || import_stamps(*source, asset->imports) != end.made_from) {
            states_[*source] = {.stage = ImportStage::Waiting, .why = {}};
            return;
        }
        waiting_.erase(again);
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
