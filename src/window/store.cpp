#include "window/store.hpp"

#include <algorithm>
#include <chrono>
#include <cstdint>
#include <format>
#include <fstream>
#include <sstream>
#include <string_view>
#include <system_error>
#include <thread>
#include <utility>
#include <vector>

#include "log/log.hpp"
#include "paths.hpp"
#include "process.hpp"

namespace loupe::window {

namespace fs = std::filesystem;
using nlohmann::json;

namespace {

// Goes up when a place's value changes its shape or meaning.
constexpr int VERSION = 1;
constexpr const char VERSION_KEY[] = "version";
constexpr const char KEPT_KEY[] = "kept";
// The tag of what is kept: a file changed by anything else is damaged.
constexpr const char CHECK_KEY[] = "check";

constexpr int OPEN_TRIES = 20;
constexpr auto OPEN_AGAIN_AFTER = std::chrono::milliseconds(10);

// The whole of `file`; none when it is not there. Windows does not open one
// while another is renamed over it, so that is tried again.
std::optional<std::string>
read_whole(const fs::path& file) {
    for (int tries = 1;; tries++) {
        if (const std::ifstream in(file, std::ios::binary); in) {
            std::ostringstream text;
            text << in.rdbuf();
            return text.str();
        }
        std::error_code error;
        if (!fs::exists(file, error) && !error) {
            return std::nullopt;
        }
        if (tries == OPEN_TRIES) {
            return "";
        }
        std::this_thread::sleep_for(OPEN_AGAIN_AFTER);
    }
}

std::string
tag_of(const json& kept) {
    return path_tag(kept.dump());
}

// What `text`, a file's, keeps; none, with `why` set, when it cannot be used.
std::optional<json>
parse(std::string_view text, std::string* why) {
    const json whole = json::parse(text, nullptr, false);
    if (!whole.is_object() || !whole.contains(VERSION_KEY)) {
        *why = "it is damaged";
        return std::nullopt;
    }
    if (whole[VERSION_KEY] != VERSION) {
        *why = "another version of Loupe wrote it";
        return std::nullopt;
    }
    json kept = whole.value(KEPT_KEY, json());
    if (!kept.is_object() || whole.value(CHECK_KEY, json()) != tag_of(kept)) {
        *why = "it is damaged";
        return std::nullopt;
    }
    return kept;
}

// Leaves the KEPT_EACH of `kept`'s `level` that were opened last.
void
drop_oldest(json& kept, const char* level) {
    const auto found = kept.find(level);
    if (found == kept.end() || found->size() <= Store::KEPT_EACH) {
        return;
    }
    std::vector<std::pair<int64_t, std::string>> by_age;
    for (const auto& [tag, value] : found->items()) {
        by_age.emplace_back(value.is_object() ? value.value("opened", int64_t{0}) : 0, tag);
    }
    std::ranges::sort(by_age);
    by_age.resize(by_age.size() - Store::KEPT_EACH);
    for (const auto& [opened, tag] : by_age) {
        found->erase(tag);
    }
}

// Puts `changed` into `file`, over what another Loupe wrote there since, or
// over `kept` when it cannot be used. Written under a name of this process's
// own, then renamed over it, so it is whole whoever else writes.
bool
write(const fs::path& file, json kept, // NOLINT(bugprone-easily-swappable-parameters): what was, then what is new
      const json& changed) {
    std::string unused;
    if (std::optional<json> there = parse(read_whole(file).value_or(""), &unused)) {
        kept = std::move(*there);
    }
    for (const auto& [place, value] : changed.items()) {
        kept[json::json_pointer(place)] = value;
    }
    for (const char* level : {"projects", "scenes"}) {
        drop_oldest(kept, level);
    }
    const json whole = {{VERSION_KEY, VERSION}, {CHECK_KEY, tag_of(kept)}, {KEPT_KEY, kept}};
    const fs::path own = fs::path(file) += std::format(".{}", own_process());
    std::error_code error;
    if (write_text(own, whole.dump(2) + '\n', &error) && rename_retried(own, file, error)) {
        return true;
    }
    std::error_code ignored;
    fs::remove(own, ignored);
    log::warn(std::format("cannot write {}: {}", utf8(file), short_reason(error)));
    return false;
}

} // namespace

std::string
Store::place(std::string_view level, const fs::path& file) {
    // The letter: a tag of digits alone would be an index into an array.
    return std::format("/{}/t{}", level, folder_tag(file));
}

Store::Store(fs::path file) : file_(std::move(file)) {
    if (!keeps()) {
        return;
    }
    std::string why = "there is none yet";
    std::optional<json> kept;
    if (const std::optional<std::string> text = read_whole(file_)) {
        kept = parse(*text, &why);
    }
    if (kept) {
        kept_ = std::move(*kept);
    } else {
        log::info(std::format("starting from the defaults, not {}: {}", utf8(file_), why));
    }
}

void
Store::keep(const std::string& place, const json& value) {
    if (!keeps()) {
        return;
    }
    json& kept = kept_[json::json_pointer(place)];
    if (kept != value) {
        kept = value;
        changed_[place] = value;
    }
}

void
Store::tick() {
    (void)job_.take();
    if (!job_.running() && !changed_.empty()) {
        job_.start([file = file_, kept = kept_, changed = std::exchange(changed_, json())](const std::stop_token&) {
            return write(file, kept, changed);
        });
    }
}

void
Store::finish() {
    job_.stop();
    tick();
    job_.stop();
}

} // namespace loupe::window
