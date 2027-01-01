#include "window/add_autana.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include "failure.hpp"
#include "imgui.h"
#include "paths.hpp"
#include "scratch.hpp"
#include "ui/draw_failure.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/wait_notice.hpp"
#include "window/fetched_row.hpp"
#include "window/panels.hpp"

namespace fs = std::filesystem;

namespace loupe::window {

namespace {

constexpr const char FIELD[] = "Folder or git address";
constexpr const char HINT[] = "C:\\autana, https://HOST/OWNER/autana.git#BRANCH, git@HOST:OWNER/autana.git";
// After how long the credential helper's window may be what is waited for.
constexpr double SIGN_IN_S = 4;

std::string
ref_label(const packages::Ref& ref) {
    const std::string name = shown(std::string_view(ref.name));
    return ref.kind == packages::RefKind::Branch ? name
           : ref.kind == packages::RefKind::Tag  ? name + " (tag)"
                                                 : "commit " + name;
}

} // namespace

void
AddAutana::show(std::string_view text) {
    if (stage_ != Stage::Closed && stage_ != Stage::Field && stage_ != Stage::Picking) {
        return; // what is under way ends first
    }
    stage_ = Stage::Field;
    why_.clear();
    fill(text);
}

void
AddAutana::fill(std::string_view text) {
    text_ = {};
    text.copy(text_.data(), ADDRESS_SIZE - 1);
}

void
AddAutana::back(std::string why) {
    stage_ = Stage::Field;
    why_ = std::move(why);
}

void
AddAutana::stop() {
    look_.stop();
    ask_.stop();
    fetch_.stop();
}

std::string
AddAutana::offered() const {
    if (stage_ != Stage::Picking) {
        return {};
    }
    std::string text = ref_label(listing_.refs[listing_.chosen]);
    for (size_t i = 0; i < listing_.refs.size(); ++i) {
        text += i == listing_.chosen ? "" : " " + ref_label(listing_.refs[i]);
    }
    return text;
}

void
AddAutana::ask(GitAddress address, std::string no_autana) {
    if (address.login.empty() && address.url == address_.url) {
        address.login = address_.login; // typed before, and taken out of the field since
    }
    fill(shown(address)); // without the login
    address_ = address;
    stage_ = Stage::Asking;
    ask_.start([address = std::move(address), no_autana = std::move(no_autana)](const std::stop_token& stop) {
        const Scratch scratch("git-");
        Asked got;
        got.listing =
            packages::list_refs({.address = address, .scratch = scratch.path(), .stop = stop, .observe = {}}, &got.why);
        // A folder that is no repository either: what it lacks to be an autana says more.
        if (!got.listing && !no_autana.empty() && got.why.starts_with(packages::NO_REPOSITORY)) {
            got.why = no_autana;
        }
        return got;
    });
}

void
AddAutana::fetch(const packages::Fetched& store, const packages::RendererTrust& trust) {
    stage_ = Stage::Fetching;
    why_.clear();
    progress_.reset();
    fetch_.start([address = address_, ref = listing_.refs[listing_.chosen],
                  by_default = listing_.by_default && listing_.chosen == 0, store, trust,
                  &progress = progress_](const std::stop_token& stop) {
        const Scratch scratch("git-");
        Got got;
        // Fetched before, it is there already; its row has Update.
        got.folder = store.find({.url = address.url, .ref = packages::full_name(ref), .login = {}});
        if (got.folder.empty()) {
            got.folder = store.fetch({.address = address,
                                      .scratch = scratch.path(),
                                      .stop = stop,
                                      .observe = [&progress](std::string_view line) { progress.read(line); }},
                                     ref, by_default, trust, &got.why);
        }
        return got;
    });
}

void
AddAutana::press(const packages::Fetched& store, const packages::RendererTrust& trust) {
    if (stage_ == Stage::Field) {
        why_.clear();
        stage_ = Stage::Looking;
        look_.start([text = std::string(text_.data())] { return packages::named_autana(text); });
    } else if (stage_ == Stage::Picking) {
        fetch(store, trust);
    }
}

fs::path
AddAutana::take_look() {
    std::optional<packages::Named> named = look_.take();
    if (!named) {
        return {};
    }
    if (named->address) {
        ask(std::move(*named->address), std::move(named->why));
        return {};
    }
    if (named->folder.empty()) {
        back(std::move(named->why));
    }
    return std::move(named->folder);
}

void
AddAutana::take_listing() {
    std::optional<Asked> asked = ask_.take();
    if (!asked) {
        return;
    }
    if (asked->listing && !ask_.cancelled()) {
        listing_ = std::move(*asked->listing);
        stage_ = Stage::Picking;
    } else {
        back(ask_.cancelled() ? "" : std::move(asked->why));
    }
}

fs::path
AddAutana::take_fetch() {
    std::optional<Got> got = fetch_.take();
    if (!got) {
        return {};
    }
    if (got->folder.empty()) {
        back(fetch_.cancelled() ? "" : std::move(got->why));
    }
    return std::move(got->folder);
}

std::optional<fs::path>
AddAutana::step(const packages::Fetched& store, const packages::RendererTrust& trust) {
    if (std::exchange(pressed_, false)) {
        press(store, trust);
    }
    fs::path folder = take_look();
    take_listing();
    if (folder.empty()) {
        folder = take_fetch();
    }
    if (folder.empty()) {
        return std::nullopt;
    }
    stage_ = Stage::Closed;
    address_ = {};
    listing_ = {};
    return folder;
}

void
AddAutana::draw_field() {
    ImGui::SetNextItemWidth(-ui::text_width(FIELD) - ImGui::GetStyle().ItemInnerSpacing.x);
    const bool entered =
        ImGui::InputTextWithHint(FIELD, HINT, text_.data(), text_.size(), ImGuiInputTextFlags_EnterReturnsTrue);
    browse_ = ImGui::Button(ui::titled(ui::icon::OPEN, "Browse...").data());
    ui::flow(ui::button_width("Add"));
    ImGui::BeginDisabled(stage_ == Stage::Looking);
    pressed_ |= (ImGui::Button("Add") || entered) && stage_ == Stage::Field;
    ImGui::EndDisabled();
    ui::flow(ui::button_width("Cancel"));
    if (ImGui::Button("Cancel")) {
        look_.stop();
        stage_ = Stage::Closed;
        why_.clear();
        address_ = {};
    }
}

void
AddAutana::draw_picking() {
    constexpr const char LABEL[] = "Branch or tag";
    ImGui::TextWrapped("%s", shown(std::string_view(address_.url)).c_str());
    ImGui::SetNextItemWidth(-ui::text_width(LABEL) - ImGui::GetStyle().ItemInnerSpacing.x);
    if (ImGui::BeginCombo(LABEL, ref_label(listing_.refs[listing_.chosen]).c_str())) {
        ImGuiListClipper rows; // a repository can have thousands
        rows.Begin(static_cast<int>(listing_.refs.size()));
        while (rows.Step()) {
            for (int row = rows.DisplayStart; row < rows.DisplayEnd; ++row) {
                const auto i = static_cast<size_t>(row);
                ImGui::PushID(row);
                // manual: data, the repository's own branches and tags
                if (ImGui::Selectable(ui::label_of(ref_label(listing_.refs[i])).c_str(), i == listing_.chosen)) {
                    listing_.chosen = i;
                }
                ImGui::PopID();
            }
        }
        ImGui::EndCombo();
    }
    pressed_ |= ImGui::Button("Fetch");
    ui::flow(ui::button_width("Cancel"));
    if (ImGui::Button("Cancel")) {
        back({});
    }
    ui::hint("Fetching brings its files alone. Nothing of it runs until you trust it.");
}

void
AddAutana::draw_asking() {
    const std::string host = shown(std::string_view(host_of(address_)));
    const bool cancelled = ask_.cancelled();
    const auto notice =
        ui::wait_notice(cancelled ? "Cancelling" : "Asking " + (host.empty() ? "Git" : host), ask_.elapsed_s());
    if (ui::draw_wait_notice(notice, !cancelled)) {
        ask_.cancel();
    }
    if (ask_.elapsed_s() > SIGN_IN_S && !host.empty()) {
        ui::hint("Git may be waiting for you to sign in, in a window of its own.");
    }
}

void
AddAutana::draw_fetching() {
    if (draw_fetch_notice(progress_, fetch_.elapsed_s(), fetch_.cancelled())) {
        fetch_.cancel();
    }
}

void
AddAutana::draw() {
    browse_ = false;
    switch (stage_) {
        case Stage::Closed:
            if (ImGui::Button("Add...")) {
                show();
            }
            break;
        case Stage::Field:
        case Stage::Looking: draw_field(); break;
        case Stage::Asking: draw_asking(); break;
        case Stage::Picking: draw_picking(); break;
        case Stage::Fetching: draw_fetching(); break;
    }
    if (!why_.empty()) {
        ui::draw_failure(headline(why_), detail(why_));
    }
}

} // namespace loupe::window
