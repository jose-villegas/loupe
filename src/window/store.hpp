// What Loupe remembers between runs, in one JSON file of its settings folder:
// a value for each place, such as "/loupe/window". A file that is missing,
// damaged or of another version gives nothing, and the log says so. What is
// remembered of a project or a scene is in window/left.hpp, which says how to
// add to it; anything of Loupe itself gets a place of its own, as the panels.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <string_view>

#include <nlohmann/json.hpp>

#include "window/background_job.hpp"

namespace loupe::window {

class Store {
  public:
    // How many projects and how many scenes the file keeps: those `opened` last, by the number of that name in each.
    static constexpr size_t KEPT_EACH = 200;
    // `file`'s place among the "projects" or the "scenes".
    static std::string place(std::string_view level, const std::filesystem::path& file);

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
