#include "window/fetched_row.hpp"

#include <format>
#include <utility>

#include "failure.hpp"
#include "imgui.h"
#include "log/log.hpp"
#include "paths.hpp"
#include "scratch.hpp"
#include "ui/draw_failure.hpp"
#include "ui/flow.hpp"
#include "ui/wait_notice.hpp"
#include "window/panels.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

// The scrollbar the answers bring wraps the lines above them, a frame later.
constexpr int REVEAL_FRAMES = 3;

} // namespace

bool
draw_fetch_notice(const packages::FetchProgress& progress, double elapsed_s, bool cancelled) {
    return ui::draw_wait_notice(ui::wait_notice(cancelled ? "Cancelling" : progress.label(), elapsed_s,
                                                cancelled ? std::nullopt : progress.fraction()),
                                !cancelled);
}

void
FetchedRow::remove(const fs::path& folder) {
    folder_ = folder;
    remove_ = true;
    said_.clear();
    newer_.reset();
}

bool
FetchedRow::busy() const {
    return look_.running() || own_work_.running();
}

void
FetchedRow::stop() {
    look_.stop();
    own_work_.stop();
}

FetchedRow::Act
FetchedRow::step(const packages::Fetched& store) {
    const Pressed pressed = std::exchange(pressed_, Pressed::None);
    if (std::exchange(remove_, false)) {
        own_work_.start([store, folder = folder_](const std::stop_token&) {
            const Scratch scratch("git-");
            return OwnWork{store.own_work(folder, scratch.path())};
        });
    } else if (pressed == Pressed::Look) {
        said_.clear();
        newer_.reset();
        source_ = store.source(folder_).value_or(packages::Source{});
        progress_.reset();
        look_.start(
            [store, folder = folder_, address = source_.address, &progress = progress_](const std::stop_token& stop) {
                const Scratch scratch("git-");
                Found found;
                found.newer = store.newest(folder,
                                           {.address = address,
                                            .scratch = scratch.path(),
                                            .stop = stop,
                                            .observe = [&progress](std::string_view line) { progress.read(line); }},
                                           &found.why);
                return found;
            });
    }
    if (pressed == Pressed::Delete || pressed == Pressed::Keep) {
        own_.clear();
        newer_.reset();
    }
    if (std::optional<Found> found = look_.take()) {
        if (found->newer && found->newer->moved) {
            newer_ = std::move(found->newer);
            commit_ = newer_->commit;
            reveal_ = REVEAL_FRAMES;
        } else if (found->newer) {
            failed_ = false;
            said_ = std::format("{} is at the newest commit of {}.", shown(folder_.filename()),
                                shown(std::string_view(source_.address.ref)));
        } else if (!look_.cancelled()) {
            failed_ = true;
            said_ = std::move(found->why);
            log::error(said_);
        }
    }
    if (std::optional<OwnWork> own = own_work_.take()) {
        own_ = std::move(own->what);
        return own_.empty() ? Act::Remove : Act::None;
    }
    if (pressed == Pressed::Take) {
        newer_.reset();
        return Act::Move;
    }
    return pressed == Pressed::Delete ? Act::Remove : Act::None;
}

std::string
FetchedRow::newer_text(const packages::Newer& newer) const {
    return std::format("{} is now at {} {}\n{}\nThis copy stays at {} until you update it. The new code will then run "
                       "with your permissions, if you trust this copy.",
                       shown(std::string_view(source_.address.ref)), packages::short_hash(newer.commit),
                       newer.head.date, shown(std::string_view(newer.head.subject)),
                       packages::short_hash(source_.commit));
}

std::string
FetchedRow::removal_text() const {
    return std::format("{} has {}. Remove deletes them with the folder, {}.", shown(folder_.filename()), own_,
                       shown(folder_));
}

std::string
FetchedRow::notice() const {
    return !own_.empty() ? removal_text() : newer_ ? newer_text(*newer_) : said_;
}

void
FetchedRow::draw_newer(const packages::Newer& newer, bool held) {
    ImGui::TextWrapped("%s", newer_text(newer).c_str());
    ImGui::BeginDisabled(held);
    if (ImGui::Button(std::format("Update to {}###Take", packages::short_hash(newer.commit)).c_str())) {
        pressed_ = Pressed::Take;
    }
    ImGui::EndDisabled();
    ui::flow(ui::button_width("Not now"));
    if (ImGui::Button("Not now")) {
        pressed_ = Pressed::Keep;
    }
    if (reveal_ > 0) {
        --reveal_;
        ImGui::SetScrollHereY(1);
    }
}

void
FetchedRow::draw_update(const packages::Copy& copy, bool held) {
    const packages::RefKind kind = copy.source ? copy.source->kind : packages::RefKind::Commit;
    if (kind != packages::RefKind::Branch) {
        ImGui::TextDisabled("%s",
                            kind == packages::RefKind::Tag ? "A tag stays at its commit" : "A commit stays as it is");
        return;
    }
    const bool here = folder_ == copy.folder;
    if (here && look_.running()) {
        if (draw_fetch_notice(progress_, look_.elapsed_s(), look_.cancelled())) {
            look_.cancel();
        }
        return;
    }
    if (here && newer_) {
        draw_newer(*newer_, held);
        return;
    }
    ImGui::BeginDisabled(held || busy());
    if (ImGui::Button("Update")) {
        folder_ = copy.folder;
        pressed_ = Pressed::Look;
    }
    ImGui::EndDisabled();
    ImGui::SetItemTooltip("Fetches the branch's newest commit and says what it is. This copy moves once you say so.");
}

void
FetchedRow::draw_said(const packages::Copy& copy) const {
    if (said_.empty() || folder_ != copy.folder) {
        return;
    }
    if (failed_) {
        ui::draw_failure(headline(said_), detail(said_));
    } else {
        ImGui::TextWrapped("%s", said_.c_str());
    }
}

void
FetchedRow::draw_removal() {
    ImGui::TextWrapped("%s", removal_text().c_str());
    if (ImGui::Button("Delete it all")) {
        pressed_ = Pressed::Delete;
    }
    ui::flow(ui::button_width("Keep it"));
    if (ImGui::Button("Keep it")) {
        pressed_ = Pressed::Keep;
    }
}

} // namespace loupe::window
