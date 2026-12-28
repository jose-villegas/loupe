#include "packages/render_build.hpp"

#include <algorithm>
#include <charconv>
#include <format>
#include <string_view>
#include <system_error>

#include "failure.hpp"
#include "log/log.hpp"
#include "packages/changes.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

void
BuildProgress::read(std::string_view line) {
    if (!line.starts_with('[')) {
        return;
    }
    const char* end = line.data() + line.size();
    unsigned finished = 0, total = 0;
    const auto left = std::from_chars(line.data() + 1, end, finished);
    if (left.ec != std::errc{} || left.ptr == end || *left.ptr != '/') {
        return;
    }
    const auto right = std::from_chars(left.ptr + 1, end, total);
    if (right.ec == std::errc{} && right.ptr != end && *right.ptr == ']' && total && finished <= total) {
        fraction_ = static_cast<float>(finished) / static_cast<float>(total);
    }
}

namespace {

constexpr char SOURCE[] = "launcher/tools/render";
constexpr char TARGET[] = "autana_render";
constexpr const char TRUSTED_FILE[] = "trusted-renderers.txt";
constexpr char COMPILER[] = "Not found: a compiler toolchain for autana\nPut GCC (MinGW-w64 on Windows), G++, CMake "
                            "and Ninja on PATH, or use bundled.";
constexpr char NOT_BUILT[] = "Renderer not built";

struct Revision {
    fs::path log;
    std::string* why;
    std::stop_token stop;

    std::string read(const fs::path& root, bool nested = false) const;
    std::string fingerprint(const fs::path& root, const std::vector<Change>& changes) const;
};

// Status alone cannot distinguish successive edits of the same file.
std::string
Revision::fingerprint(const fs::path& root, const std::vector<Change>& changes) const {
    std::string inputs;
    for (const auto& change : changes) {
        inputs += change.state + ' ' + change.path + '\0';
        const auto file = root / from_utf8(change.path);
        std::error_code error;
        if (fs::exists(file, error)) {
            const auto digest = fs::is_directory(file, error) ? read(file, true) : update::sha256_file(file, stop);
            if (digest.empty()) {
                *why = failure(NOT_BUILT, "a file of autana does not read", file) + "\nCheck for a changed submodule.";
                return {};
            }
            inputs += digest;
        } else if (error) {
            *why = failure(NOT_BUILT, error, file);
            return {};
        }
    }
    return path_tag(inputs);
}

std::string
Revision::read(const fs::path& root, bool nested) const {
    std::error_code error;
    if (nested && !fs::exists(root / ".git", error)) {
        // An uninitialized submodule must not resolve back to its parent.
        return fs::is_empty(root, error) ? "empty" : "";
    }
    auto commit = git_in(root, {"rev-parse", "HEAD"}, log, why, stop).value_or("");
    if (commit.empty() || commit.find_first_not_of("0123456789abcdef") != std::string::npos) {
        *why = path_programs("gcc").empty() ? COMPILER : std::format("{}: {}", NOT_BUILT, *why);
        return {};
    }
    const auto paths = nested ? std::vector<std::string>{} : std::vector<std::string>{"launcher", "third_party"};
    const auto changes = changed_files(root, {"--ignore-submodules=none", "-uall"}, paths, log, why, stop);
    if (!changes) {
        return {};
    }
    if (changes->empty()) {
        return commit;
    }
    const auto tag = fingerprint(root, *changes);
    return tag.empty() ? "" : commit + "-" + tag;
}

// CMake puts the reason on the line after its error location. A compiler
// usually gives both on one line. The Console keeps the rest of the output.
std::string
build_error(const fs::path& file) {
    bool after_location = false;
    for (const auto& line : read_lines(file)) {
        const auto first = line.find_first_not_of(" \t\r");
        if (first == std::string::npos) {
            continue;
        }
        if (after_location || log::level_of(line, log::Level::Info) == log::Level::Error) {
            return line.substr(first);
        }
        after_location = line.starts_with("CMake Error");
    }
    return {};
}

bool
compile(const fs::path& root, const fs::path& into, std::string* why, const std::stop_token& stop,
        BuildProgress* progress) {
    const auto cmake = path_programs("cmake");
    const auto gcc = path_programs("gcc");
    if (gcc.empty() || cmake.empty() || path_programs("ninja").empty() || path_programs("g++").empty()) {
        *why = COMPILER;
        return false;
    }
    log::info("Building the renderer for " + utf8(root));
    const auto tool = utf8(cmake.front());
    // Objects named by a hash, not by the checkout's path: MinGW's linker opens
    // no file with a letter outside ASCII in its name. CMake 4.2 brought it.
    const std::string short_names = "-DCMAKE_INTERMEDIATE_DIR_STRATEGY=SHORT";
    const auto log = into / "renderer.log";
    if (stop.stop_requested()
        || !run_logged({tool, "-G", "Ninja", "-S", utf8(root / SOURCE), "-B", utf8(into), "-DCMAKE_BUILD_TYPE=Release",
                        "-DCMAKE_C_COMPILER=" + utf8(gcc.front()), "-DCMAKE_CXX_COMPILER=g++", short_names},
                       log, stop)
        || stop.stop_requested()
        || !run_logged({tool, "--build", utf8(into), "--target", TARGET, "--parallel", "6"}, log, stop, nullptr,
                       [progress](std::string_view line) {
                           if (progress) {
                               progress->read(line);
                           }
                           return false;
                       })) {
        *why = std::format("{}: {}\nThe Console has the rest. Or use bundled.", NOT_BUILT,
                           logged_reason(log, build_error(log)));
        return false;
    }
    return true;
}

void
prune(const fs::path& keep) {
    std::error_code error;
    fs::directory_iterator it(keep.parent_path(), error);
    for (; !error && it != fs::directory_iterator{}; it.increment(error)) {
        const auto& folder = it->path();
        const auto key = utf8(folder.filename());
        const auto dash = key.find('-');
        if (folder == keep || dash == std::string::npos || !is_path_tag(key.substr(dash + 1))
            || it->is_symlink(error)) {
            continue;
        }
        const auto file = folder / RENDER_FILE;
        if (!renderer_loaded(file)) {
            std::error_code ignored;
            fs::remove(file, ignored);
            fs::remove(folder, ignored);
        }
    }
}

bool
publish(const fs::path& work, const fs::path& library, std::string* why) {
    std::error_code error;
    const auto folder = library.parent_path();
    fs::create_directories(folder, error);
    const auto temporary = folder / work.filename();
    if (fs::copy_file(work / RENDER_FILE, temporary, error) && rename_retried(temporary, library, error)) {
        prune(folder);
        return true;
    }
    const auto failed = error;
    fs::remove(temporary, error);
    if (fs::is_regular_file(library, error)) {
        return true;
    }
    *why = failure("Renderer not kept", failed, library);
    return false;
}

} // namespace

bool
RendererTrust::contains(const fs::path& checkout) const {
    if (is_bundled(checkout)) {
        return true;
    }
    std::error_code error;
    if (config.empty() || !fs::is_directory(checkout, error)) {
        return false;
    }
    return remembers(checkout);
}

bool
RendererTrust::remembers(const fs::path& checkout) const {
    const auto paths = config.empty() ? std::vector<std::string>{} : read_lines(config / TRUSTED_FILE);
    return std::ranges::any_of(paths, [tag = folder_tag(real_path(checkout))](const std::string& path) {
        return folder_tag(from_utf8(path)) == tag;
    });
}

bool
RendererTrust::add(const fs::path& checkout) const {
    std::error_code error;
    const auto path = utf8(real_path(checkout));
    if (config.empty() || !fs::is_directory(checkout, error) || path.find_first_of("\r\n") != std::string::npos) {
        return false;
    }
    if (contains(checkout)) {
        return true;
    }
    auto paths = read_lines(config / TRUSTED_FILE);
    paths.push_back(path);
    return write_lines(config / TRUSTED_FILE, paths);
}

bool
RendererTrust::remove(const fs::path& checkout) const {
    auto paths = read_lines(config / TRUSTED_FILE);
    const auto gone = std::erase_if(paths, [tag = folder_tag(real_path(checkout))](const std::string& path) {
        return folder_tag(from_utf8(path)) == tag;
    });
    return gone == 0 || write_lines(config / TRUSTED_FILE, paths);
}

std::string
renderer_error(const fs::path& checkout) {
    std::error_code error;
    if (!fs::is_directory(checkout, error)) {
        return "There is no such folder on this disk";
    }
    std::string unfit = header_error(checkout / fs::path(RENDER_HEADER));
    if (unfit.empty()) {
        (void)format_versions(checkout, &unfit);
    }
    return unfit;
}

std::string
header_error(const fs::path& header) {
    constexpr std::string_view DEFINE = "#define AUTANA_RENDER_INTERFACE ";
    for (const auto& line : header_lines(header)) {
        if (line.starts_with(DEFINE)) {
            unsigned number = 0;
            const auto parsed = std::from_chars(line.data() + DEFINE.size(), line.data() + line.size(), number);
            if (parsed.ec == std::errc{}) {
                return interface_error(number);
            }
        }
    }
    return interface_error(0);
}

RendererPtr
prepare_renderer(const RendererTrust& trust, const fs::path& checkout, const fs::path& cache, std::string* why,
                 const std::stop_token& stop, BuildProgress* progress) {
    if (is_bundled(checkout) || checkout.empty()) {
        return bundled_renderer(why);
    }
    if (!trust.contains(checkout)) {
        *why = "not trusted: " + utf8(checkout);
        return {};
    }
    *why = renderer_error(checkout);
    if (!why->empty()) {
        return {};
    }
    const Scratch scratch("render-");
    const fs::path& work = scratch.path();
    if (work.empty()) {
        std::error_code none;
        *why = failure(NOT_BUILT, scratch.error(), fs::temp_directory_path(none));
        return {};
    }
    const Revision revision{.log = work / "revision.log", .why = why, .stop = stop};
    const std::string key = revision.read(checkout);
    if (key.empty()) {
        return {};
    }
    const fs::path folder = cache / "renderers" / folder_tag(checkout) / key;
    const fs::path library = folder / RENDER_FILE;
    const auto version = key.substr(0, 9) + (key.find('-') != std::string::npos ? " (changes)" : "");
    std::error_code error;
    if (fs::is_regular_file(library, error)) {
        log::info(std::format("Opening the cached renderer of autana {} from {}", version, utf8(library)));
        return load_renderer(library, version, why);
    }
    const bool built = compile(checkout, work, why, stop, progress);
    if (progress) {
        progress->reset();
    }
    if (!built || stop.stop_requested()) {
        return {};
    }
    if (revision.read(checkout) != key) {
        *why = "autana changed during the renderer build; try again";
        return {};
    }
    if (!load_renderer(work / RENDER_FILE, version, why) || !publish(work, library, why)) {
        return {};
    }
    log::info(std::format("Opening the renderer of autana {} from {}", version, utf8(library)));
    return load_renderer(library, version, why);
}

} // namespace loupe::packages
