#include "engine/renderer.hpp"

#include <algorithm>
#include <charconv>
#include <format>
#include <map>
#include <mutex>
#include <span>
#include <stdexcept>
#include <string_view>
#include <utility>

#include "engine/autana.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"

#if defined(_WIN32)
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#else
#include <dlfcn.h>
#endif

namespace loupe {

struct Renderer {
    Renderer() = default;
    Renderer(const Renderer&) = delete;
    Renderer(Renderer&&) = delete;
    Renderer& operator=(const Renderer&) = delete;
    Renderer& operator=(Renderer&&) = delete;
    ~Renderer();
    std::unique_ptr<Scratch> folder; // a second copy's; first, so it goes after the module
    std::shared_ptr<void> module;
    const render_library_t* table = nullptr;
    std::string version;
    std::filesystem::path file;
    // The file's as it loaded: a second copy must be of the same bytes.
    uintmax_t bytes = 0;
    std::filesystem::file_time_type written;
};

namespace {

constexpr unsigned FIRST_INTERFACE = 6;
constexpr unsigned LAST_INTERFACE = 6;
constexpr char COPY_PREFIX[] = "loupe-renderer-";
constexpr char INCOMPATIBLE[] = "autana is not compatible with this Loupe version";
thread_local RendererPtr active;
std::mutex images_lock;
std::map<const render_library_t*, size_t> images;

#if defined(__SANITIZE_ADDRESS__)
// autana's shutdown keeps its table of entities, 8 KB that only the module's
// own globals reach: unloaded, it reads as Loupe's leak. One that ran stays.
void
keep_loaded(const render_library_t* table) {
    Dl_info module;
    if (dladdr(table, &module) != 0) {
        (void)dlopen(module.dli_fname, RTLD_NOW | RTLD_NOLOAD | RTLD_NODELETE);
    }
}
#endif

} // namespace

Renderer::~Renderer() {
    if (table) {
        const std::scoped_lock hold(images_lock);
        const auto image = images.find(table);
        if (--image->second == 0) {
            table->render_library_shutdown();
            images.erase(image);
        }
    }
}

std::string
interface_error(unsigned number) {
    if (number >= FIRST_INTERFACE && number <= LAST_INTERFACE) {
        return {};
    }
    if (number == 0) {
        return std::format("{}: it has no renderer Loupe can load; update autana", INCOMPATIBLE);
    }
    return std::format("{}: its renderer interface is {}, Loupe reads {}; update {}", INCOMPATIBLE, number,
                       LAST_INTERFACE, number > LAST_INTERFACE ? "Loupe" : "autana");
}

std::string
incompatibility(const render_library_t& table) {
    if (auto why = interface_error(table.interface_number); !why.empty()) {
        return why;
    }
    if (table.table_bytes != sizeof table) {
        return std::format("{} (different table layout): update autana or Loupe", INCOMPATIBLE);
    }
    if (!table.exports || std::string_view(table.exports) != render_exports) {
        return std::format("{} (different renderer signatures): update autana or Loupe", INCOMPATIBLE);
    }
    if (table.layout == nullptr || table.layout_count != std::size(render_layout)
        || !std::ranges::equal(render_layout, std::span(table.layout, table.layout_count))) {
        return std::format("{} (different struct layout): update autana or Loupe", INCOMPATIBLE);
    }
    return {};
}

RendererPtr
load_renderer(const std::filesystem::path& file, std::string version, std::string* why) {
    auto result = std::make_shared<Renderer>();
    result->version = std::move(version);
    result->file = file;
    std::error_code error;
    result->bytes = std::filesystem::file_size(file, error);
    result->written = std::filesystem::last_write_time(file, error);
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
    const auto* table = entry ? entry() : nullptr;
    *why = table ? incompatibility(*table) : interface_error(0);
    if (!why->empty()) {
        return {};
    }
    // Two opens of one path can share a host, including during a switch.
    const std::scoped_lock hold(images_lock);
    ++images[table];
    result->table = table;
    return result;
}

RendererPtr
second_copy(const RendererPtr& renderer, std::string* why) {
    namespace fs = std::filesystem;
    const RendererPtr first = renderer ? renderer : bundled_renderer(why);
    if (!first) {
        return {};
    }
    auto folder = std::make_unique<Scratch>(std::format("{}{}-", COPY_PREFIX, own_process()));
    std::error_code error = folder->error();
    const fs::path file = folder->path() / RENDER_FILE;
    if (folder->path().empty() || !fs::copy_file(first->file, file, error)) {
        *why = std::format("cannot copy {} to a temporary folder: {}", utf8(first->file), error.message());
        return {};
    }
    if (fs::file_size(first->file, error) != first->bytes
        || fs::last_write_time(first->file, error) != first->written) {
        *why = std::format("{} changed since it was loaded", utf8(first->file));
        return {};
    }
    const RendererPtr copy = load_renderer(file, first->version, why);
    if (copy) {
        std::const_pointer_cast<Renderer>(copy)->folder = std::move(folder);
    }
    return copy;
}

void
remove_left_copies() {
    namespace fs = std::filesystem;
    std::error_code error;
    for (const fs::directory_entry& entry : fs::directory_iterator(fs::temp_directory_path(error), error)) {
        const std::string name = utf8(entry.path().filename());
        if (!name.starts_with(COPY_PREFIX)) {
            continue;
        }
        const std::string_view after = std::string_view(name).substr(sizeof COPY_PREFIX - 1);
        int64_t maker = 0;
        const auto [end, bad] = std::from_chars(after.data(), after.data() + after.size(), maker);
        if (bad == std::errc{} && *end == '-' && !process_runs(maker)) {
            std::error_code kept;
            fs::remove_all(entry.path(), kept);
        }
    }
}

RendererPtr
bundled_renderer(std::string* why) {
    static std::mutex lock;
    static RendererPtr bundled;
    const std::scoped_lock hold(lock);
    if (!bundled) {
        const auto version = packages::bundled();
        const auto archive = packages::archive(version);
        if (archive.empty()) {
            *why = "missing the bundled autana package: reinstall Loupe";
            return {};
        }
        bundled = load_renderer(archive.parent_path() / packages::renderer_name(version.commit), version.commit, why);
    }
    return bundled;
}

const std::filesystem::path&
renderer_file(const RendererPtr& renderer) {
    return renderer->file;
}

bool
renderer_loaded(const std::filesystem::path& file) {
#if defined(_WIN32)
    return GetModuleHandleW(file.c_str()) != nullptr;
#else
    void* handle = dlopen(file.c_str(), RTLD_NOW | RTLD_NOLOAD);
    if (!handle) {
        return false;
    }
    dlclose(handle);
    return true;
#endif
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
#if defined(__SANITIZE_ADDRESS__)
    if (active) {
        keep_loaded(active->table);
    }
#endif
    return active != nullptr;
}

void
end_run() {
    active.reset();
}

RendererPtr
exchange_run(RendererPtr renderer) {
    return std::exchange(active, std::move(renderer));
}

const render_library_t&
engine() {
    if (!active) {
        throw std::logic_error("no scene is open on this thread");
    }
    return *active->table;
}

const render_library_t&
any_engine() {
    if (active) {
        return *active->table;
    }
    std::string why;
    const auto bundled = bundled_renderer(&why);
    if (!bundled) {
        throw std::runtime_error(why);
    }
    return *bundled->table;
}

} // namespace loupe
