// GitHub stood in for by a folder, for a demo's source (project/demo_source.hpp):
// it holds the release's answer as release.json and each archive by its name.
// Without release.json nothing answers, as offline. A download comes in up to
// a share of its file and goes on once more of it is let through.
#pragma once

#include <algorithm>
#include <atomic>
#include <chrono>
#include <cstddef>
#include <filesystem>
#include <fstream>
#include <ios>
#include <memory>
#include <mutex>
#include <stop_token>
#include <string>
#include <thread>
#include <utility>

#include "paths.hpp"
#include "project/demo_source.hpp"

namespace loupe::storyboard {

class ServedSources {
  public:
    // Answers from `folder` from now on, each download up to `share` of its file.
    void
    serve(std::filesystem::path folder, float share) {
        const std::scoped_lock hold(state_->lock);
        state_->folder = std::move(folder);
        state_->share = share;
    }

    // How many times it was asked.
    int
    asked() const {
        return state_->asked;
    }

    // Fetches from the folder being served; good for as long as anyone holds it.
    project::DemoSources::MakeFetch
    fetch() const {
        return [state = state_](const std::filesystem::path&, const std::stop_token& stop) -> update::Fetch {
            return [state, stop](const std::string& url, const std::string&, const std::filesystem::path& out,
                                 std::string* why) { return answer(*state, url, out, why, stop); };
        };
    }

  private:
    struct State {
        std::mutex lock;
        std::filesystem::path folder;
        float share = 1;
        std::atomic<int> asked = 0;
    };

    static std::pair<std::filesystem::path, float>
    served(State& state) {
        const std::scoped_lock hold(state.lock);
        return {state.folder, state.share};
    }

    static bool
    answer(State& state, const std::string& url, const std::filesystem::path& out, std::string* why,
           const std::stop_token& stop) {
        ++state.asked;
        const bool release = url.find("/releases/tags/") != std::string::npos;
        const std::string name = release ? "release.json" : url.substr(url.rfind('/') + 1);
        std::error_code error;
        if (!std::filesystem::is_regular_file(served(state).first / from_utf8(name), error)) {
            *why = "Nothing answers at api.github.com\nCheck that this computer is online.";
            return false;
        }
        const std::string bytes = read_text(served(state).first / from_utf8(name));
        std::ofstream file(out, std::ios::binary);
        for (size_t came = 0; came < bytes.size();) {
            const float share = release ? 1.0F : served(state).second;
            const size_t until =
                share >= 1 ? bytes.size() : static_cast<size_t>(share * static_cast<float>(bytes.size()));
            if (stop.stop_requested()) {
                *why = "stopped";
                return false;
            }
            if (until > came) {
                file.write(bytes.data() + came, static_cast<std::streamsize>(until - came));
                file.flush();
                came = until;
            } else {
                std::this_thread::sleep_for(std::chrono::milliseconds(5));
            }
        }
        return file.good();
    }

    std::shared_ptr<State> state_ = std::make_shared<State>();
};

} // namespace loupe::storyboard
