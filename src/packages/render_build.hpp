// Renderer selection for a trusted checkout. Inspecting its interface runs no code.
#pragma once

#include <stop_token>

#include "engine/renderer.hpp"

namespace loupe::packages {

std::string renderer_error(const std::filesystem::path& checkout);

struct RendererTrust {
    std::filesystem::path config;
    bool contains(const std::filesystem::path& checkout) const;
    bool add(const std::filesystem::path& checkout) const;
};

RendererPtr prepare_renderer(const RendererTrust& trust, const std::filesystem::path& checkout,
                             const std::filesystem::path& cache, std::string* why, const std::stop_token& stop);

} // namespace loupe::packages
