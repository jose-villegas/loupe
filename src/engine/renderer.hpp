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
// `renderer`'s file copied and loaded beside it, for a run on another thread: a renderer holds one run. The copy
// lies in a temporary folder of its own, named after this process, which goes with it. Null, with `why` set, when the file changed since it loaded.
RendererPtr second_copy(const RendererPtr& renderer, std::string* why);
// Removes the copies of processes that no longer run: what a crash left.
void remove_left_copies();
const std::filesystem::path& renderer_file(const RendererPtr& renderer);
bool renderer_loaded(const std::filesystem::path& file);
std::string interface_error(unsigned number);
FormatVersions renderer_formats(const RendererPtr& renderer);
const std::string& renderer_version(const RendererPtr& renderer);
// A run belongs to the thread that begins it: engine() on any other throws.
bool begin_run(const RendererPtr& renderer, std::string* why);
void end_run();
// Transfers only Loupe's dispatch binding; the native run remains open.
RendererPtr exchange_run(RendererPtr renderer = {});

#if defined(_WIN32)
constexpr char RENDER_FILE[] = "autana_render.dll";
#else
constexpr char RENDER_FILE[] = "autana_render.so";
#endif

} // namespace loupe
