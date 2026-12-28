// Renderer selection for a trusted checkout. Inspecting its interface runs no code.
#pragma once

#include <atomic>
#include <optional>
#include <stop_token>
#include <string_view>

#include "engine/renderer.hpp"

namespace loupe::packages {

// Why this Loupe cannot load the renderer of the autana in `checkout`, in one
// sentence; empty when its interface is one it reads, and its headers' format versions are numbers.
std::string renderer_error(const std::filesystem::path& checkout);
// The header that names an autana's interface, under its folder, and the same
// answer from a copy of it; that of an autana with none for a file that is not there.
inline constexpr std::string_view RENDER_HEADER = "launcher/tools/render/render_library.h";
std::string header_error(const std::filesystem::path& header);

// The folders the user trusts, each as real_path() has it: a link is trusted
// for the folder it leads to, and once moved to another needs trust again.
struct RendererTrust {
    std::filesystem::path config;
    bool contains(const std::filesystem::path& checkout) const;
    // Whether it holds `checkout`'s name, there or not.
    bool remembers(const std::filesystem::path& checkout) const;
    bool add(const std::filesystem::path& checkout) const;
    // False when the file cannot be written.
    bool remove(const std::filesystem::path& checkout) const;
};

// Only Ninja knows a total. The worker publishes one number, never a log or
// a path for the UI thread to read.
class BuildProgress {
  public:
    void read(std::string_view line);

    void
    reset() {
        fraction_ = -1;
    }

    std::optional<float>
    fraction() const {
        const float value = fraction_;
        return value < 0 ? std::nullopt : std::optional(value);
    }

  private:
    std::atomic<float> fraction_{-1};
};

RendererPtr prepare_renderer(const RendererTrust& trust, const std::filesystem::path& checkout,
                             const std::filesystem::path& cache, std::string* why, const std::stop_token& stop,
                             BuildProgress* progress = nullptr);

} // namespace loupe::packages
