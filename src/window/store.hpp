// What Loupe remembers between runs, in one JSON file of its settings folder:
// a value for each place, such as "/loupe/window". A file that is missing,
// damaged or of another version gives nothing, and the log says so.
#pragma once

#include <filesystem>
#include <optional>
#include <string>

#include <nlohmann/json.hpp>

#include "window/background_job.hpp"

namespace loupe::window {

class Store {
  public:
    // Remembers nothing: a scripted window's.
    Store() = default;
    // Reads `file`, at once: the window opens with what it says.
    explicit Store(std::filesystem::path file);
    Store(const Store&) = delete;
    Store& operator=(const Store&) = delete;
    Store(Store&&) = delete;
    Store& operator=(Store&&) = delete;

    ~Store() { finish(); }

    // Whether what it is given is kept.
    bool
    keeps() const {
        return !file_.empty();
    }

    // What is remembered at `place`, a JSON pointer; none when there is none of T's shape.
    template <typename T>
    std::optional<T>
    read(const std::string& place) const {
        try {
            return kept_.at(nlohmann::json::json_pointer(place)).get<T>();
        } catch (const nlohmann::json::exception&) {
            return std::nullopt;
        }
    }

    // Remembers `value` at `place`; tick() writes it when it is another than before.
    void keep(const std::string& place, const nlohmann::json& value);
    // Starts writing what changed, off this thread, once the write before is done.
    void tick();
    // Writes what is left and waits for it.
    void finish();

  private:
    std::filesystem::path file_;
    nlohmann::json kept_;
    nlohmann::json changed_; // by place, not written yet
    BackgroundJob<bool> job_;
};

} // namespace loupe::window
