// Packages' Add...: a field for an autana's folder on this disk or its git
// address. For an address Git is asked what is there, off the window's thread,
// one of its branches and tags is picked, and that is fetched. A password in
// the address leaves the field at once and is kept here alone, until it closes.
#pragma once

#include <array>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <string_view>

#include "packages/autanas.hpp"
#include "packages/fetched.hpp"
#include "window/background_job.hpp"
#include "window/loose_job.hpp"

namespace loupe::window {

// How long the field's text may be.
inline constexpr size_t ADDRESS_SIZE = 1024;

class AddAutana {
  public:
    // The field with `text` in it, and what was said of the last one gone.
    void show(std::string_view text = {});

    // Presses Add.
    void
    add() {
        pressed_ = true;
    }

    // Each tick, before draw(): does what was pressed and takes what has
    // landed. The folder to put in the list, once there is one; it closes then.
    std::optional<std::filesystem::path> step(const packages::Fetched& store, const packages::RendererTrust& trust);
    void draw();

    // Whether Browse... was pressed in the last draw().
    bool
    browse() const {
        return browse_;
    }

    // What the field holds.
    std::string_view
    text() const {
        return text_.data();
    }

    // Why the last Add or Fetch was refused; empty when it was not.
    const std::string&
    why() const {
        return why_;
    }

    void
    refuse(std::string why) {
        why_ = std::move(why);
    }

    // The branches and tags offered, the picked one first, a space between.
    std::string offered() const;
    // Ends Git, and waits for it.
    void stop();

  private:
    enum class Stage : uint8_t { Closed, Field, Looking, Asking, Picking, Fetching };

    struct Asked {
        std::optional<packages::Listing> listing;
        std::string why = packages::UNREADABLE;
    };

    struct Got {
        std::filesystem::path folder;
        std::string why = packages::UNREADABLE;
    };

    void fill(std::string_view text);
    // Asks Git what is at `address`; `no_autana` says what a folder at it lacks to be one.
    void ask(GitAddress address, std::string no_autana);
    void fetch(const packages::Fetched& store, const packages::RendererTrust& trust);
    void press(const packages::Fetched& store, const packages::RendererTrust& trust);
    // What each job brought, once it has: the folder to put in the list, or empty.
    std::filesystem::path take_look();
    void take_listing();
    std::filesystem::path take_fetch();
    void draw_field();
    void draw_asking();
    void draw_picking();
    void draw_fetching();
    void back(std::string why);

    Stage stage_ = Stage::Closed;
    std::array<char, ADDRESS_SIZE> text_ = {};
    std::string why_;
    bool pressed_ = false, browse_ = false;
    GitAddress address_; // the last one asked, its login too
    packages::Listing listing_;
    packages::FetchProgress progress_; // before the jobs, which write it
    LooseJob<packages::Named> look_;
    BackgroundJob<Asked> ask_;
    BackgroundJob<Got> fetch_;
};

} // namespace loupe::window
