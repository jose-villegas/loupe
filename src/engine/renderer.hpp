// A renderer handle owns the native module. Workers can prepare one, but
// only Frames changes dispatch, between runs on the drawing thread.
#pragma once

#include <filesystem>
#include <memory>
#include <string>

#include "tools.hpp"

namespace loupe {

struct Renderer;
using RendererPtr = std::shared_ptr<const Renderer>;
RendererPtr bundled_renderer(std::string* why);
RendererPtr load_renderer(const std::filesystem::path& file, std::string version, std::string* why);
bool renderer_loaded(const std::filesystem::path& file);
std::string interface_error(unsigned number);
FormatVersions renderer_formats(const RendererPtr& renderer);
const std::string& renderer_version(const RendererPtr& renderer);
bool begin_run(const RendererPtr& renderer, std::string* why);
void end_run();

#if defined(_WIN32)
constexpr char RENDER_FILE[] = "autana_render.dll";
#else
constexpr char RENDER_FILE[] = "autana_render.so";
#endif

} // namespace loupe
