// Renderer selection for a trusted checkout. Inspecting its interface runs no code.
#pragma once

#include <stop_token>

#include "engine/renderer.hpp"

namespace loupe::packages {

std::string renderer_error(const std::filesystem::path& checkout);
bool trusted(const std::filesystem::path& checkout, const std::filesystem::path& config);
bool trust(const std::filesystem::path& checkout, const std::filesystem::path& config);
RendererPtr prepare_renderer(const std::filesystem::path& checkout, const std::filesystem::path& cache,
                             std::string* why, const std::stop_token& stop);

} // namespace loupe::packages
