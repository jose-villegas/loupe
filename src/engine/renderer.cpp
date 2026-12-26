#include "engine/renderer.hpp"

#include <algorithm>
#include <format>
#include <mutex>
#include <span>
#include <stdexcept>
#include <utility>

#include "engine/autana.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"

#if defined(_WIN32)
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#else
#include <dlfcn.h>
#endif

namespace loupe {

struct Renderer {
    std::shared_ptr<void> module;
    const render_library_t* table = nullptr;
    std::string version;
};

namespace {

constexpr unsigned FIRST_INTERFACE = 1;
constexpr unsigned LAST_INTERFACE = 1;
constexpr size_t MAX_FORMATS = 4096;
constexpr char INCOMPATIBLE[] = "autana is not compatible with this Loupe version";
thread_local RendererPtr active;

} // namespace

std::string
interface_error(unsigned number) {
    if (number >= FIRST_INTERFACE && number <= LAST_INTERFACE) {
        return {};
    }
    return std::format("{} (renderer interface {}): update {}", INCOMPATIBLE, number,
                       number > LAST_INTERFACE ? "Loupe" : "autana");
}

std::string
incompatibility(const render_library_t& table) {
    if (auto why = interface_error(table.interface_number); !why.empty()) {
        return why;
    }
    if (table.table_bytes != sizeof table || table.layout == nullptr || table.layout_count != std::size(render_layout)
        || !std::ranges::equal(render_layout, std::span(table.layout, table.layout_count))) {
        return std::format("{} (different struct layout): update autana or Loupe", INCOMPATIBLE);
    }
#define CHECK_SLOT(name) table.name != nullptr,
    const bool present[] = {RENDER_EXPORTS(CHECK_SLOT)};
#undef CHECK_SLOT
    if (std::ranges::find(present, false) != std::end(present)) {
        return std::format("{}: incomplete renderer table", INCOMPATIBLE);
    }
    if (table.formats == nullptr || table.format_count == 0 || table.format_count > MAX_FORMATS
        || std::ranges::any_of(std::span(table.formats, table.format_count),
                               [](const render_format_t& row) { return row.name == nullptr; })) {
        return std::format("{}: missing pack formats", INCOMPATIBLE);
    }
    return {};
}

RendererPtr
load_renderer(const std::filesystem::path& file, std::string version, std::string* why) {
    auto result = std::make_shared<Renderer>();
    result->version = std::move(version);
    constexpr char ENTRY[] = "autana_render_library";
#if defined(_WIN32)
    HMODULE handle =
        LoadLibraryExW(file.c_str(), nullptr, LOAD_LIBRARY_SEARCH_SYSTEM32 | LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR);
    if (handle == nullptr) {
        *why = std::format("cannot load {} (Windows error {})", utf8(file), GetLastError());
        return {};
    }
    result->module = std::shared_ptr<void>(handle, FreeLibrary);
    const auto symbol = reinterpret_cast<void (*)()>(GetProcAddress(handle, ENTRY));
#else
    void* handle = dlopen(file.c_str(), RTLD_NOW | RTLD_LOCAL);
    if (handle == nullptr) {
        *why = std::format("cannot load {}: {}", utf8(file), dlerror());
        return {};
    }
    result->module = std::shared_ptr<void>(handle, [](void* module) { dlclose(module); });
    const auto symbol = dlsym(handle, ENTRY);
#endif
    const auto entry = reinterpret_cast<decltype(&autana_render_library)>(symbol);
    result->table = entry ? entry() : nullptr;
    *why = result->table ? incompatibility(*result->table) : interface_error(0);
    return why->empty() ? result : nullptr;
}

RendererPtr
bundled_renderer(std::string* why) {
    static std::mutex lock;
    static RendererPtr bundled;
    const std::scoped_lock hold(lock);
    if (!bundled && packages::ensure_cached(packages::bundled(), why)) {
        bundled = load_renderer(packages::bundled_folder() / RENDER_FILE, packages::bundled().commit, why);
    }
    return bundled;
}

FormatVersions
renderer_formats(const RendererPtr& renderer) {
    FormatVersions versions;
    if (renderer) {
        for (const auto& row : std::span(renderer->table->formats, renderer->table->format_count)) {
            versions[row.name] = row.version;
        }
    }
    return versions;
}

const std::string&
renderer_version(const RendererPtr& renderer) {
    return renderer->version;
}

bool
begin_run(const RendererPtr& renderer, std::string* why) {
    if (active) {
        *why = "close the current scene before opening another";
        return false;
    }
    active = renderer ? renderer : bundled_renderer(why);
    return active != nullptr;
}

void
end_run() {
    active.reset();
}

const render_library_t&
engine() {
    if (active) {
        return *active->table;
    }
    // Track sampling also runs outside a scene.
    std::string why;
    const auto bundled = bundled_renderer(&why);
    if (!bundled) {
        throw std::runtime_error(why);
    }
    return *bundled->table;
}

} // namespace loupe
