#include "packages/render_build.hpp"

#include <algorithm>
#include <charconv>
#include <format>
#include <regex>
#include <string_view>
#include <system_error>

#include "log/log.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {
namespace {

constexpr char SOURCE[] = "launcher/tools/render";
constexpr char TARGET[] = "autana_render";
constexpr char TRUSTED[] = "trusted-renderers.txt";
constexpr char COMPILER[] = "no compiler toolchain found for autana: put GCC (MinGW-w64 on Windows), G++, "
                            "CMake and Ninja on PATH, or use bundled";

// Status alone cannot distinguish successive edits of the same file.
std::string
fingerprint(const fs::path& root, const std::string& changes, std::string* why, const std::stop_token& stop) {
    std::string inputs = changes;
    for (size_t start = 0; start < changes.size();) {
        const auto end = changes.find('\0', start);
        if (end == std::string::npos || end <= start + 3) {
            *why = "cannot read git status for " + utf8(root);
            return {};
        }
        const auto file = root / from_utf8(changes.substr(start + 3, end - start - 3));
        std::error_code error;
        if (fs::exists(file, error)) {
            const auto digest = update::sha256_file(file, stop);
            if (digest.empty()) {
                *why = "cannot fingerprint " + utf8(file) + "; check for a changed submodule";
                return {};
            }
            inputs += digest;
        } else if (error) {
            *why = error.message();
            return {};
        }
        start = end + 1;
    }
    return path_tag(inputs);
}

std::string
revision(const fs::path& root, const fs::path& log, std::string* why, const std::stop_token& stop) {
    auto commit = git_in(root, {"rev-parse", "HEAD"}, log, why, stop).value_or("");
    if (commit.empty() || commit.find_first_not_of("0123456789abcdef") != std::string::npos) {
        *why = path_programs("gcc").empty() ? COMPILER : "cannot identify the autana revision: " + *why;
        return {};
    }
    const auto changes = git_in(root, {"status", "--porcelain=v1", "--no-renames", "-z", "-uall"}, log, why, stop);
    if (!changes) {
        return {};
    }
    if (changes->empty()) {
        return commit;
    }
    const auto tag = fingerprint(root, *changes, why, stop);
    return tag.empty() ? "" : commit + "-" + tag;
}

bool
compile(const fs::path& root, const fs::path& into, std::string* why, const std::stop_token& stop) {
    const auto cmake = path_programs("cmake");
    const auto gcc = path_programs("gcc");
    if (gcc.empty() || cmake.empty() || path_programs("ninja").empty() || path_programs("g++").empty()) {
        *why = COMPILER;
        return false;
    }
    log::info("Building the renderer for " + utf8(root));
    const auto tool = utf8(cmake.front());
    const auto log = into / "renderer.log";
    // Let each tool finish its children before the scratch directory goes away.
    if (stop.stop_requested()
        || !run_logged({tool, "-G", "Ninja", "-S", utf8(root / SOURCE), "-B", utf8(into), "-DCMAKE_BUILD_TYPE=Release",
                        "-DCMAKE_C_COMPILER=" + utf8(gcc.front()), "-DCMAKE_CXX_COMPILER=g++"},
                       log)
        || stop.stop_requested()
        || !run_logged({tool, "--build", utf8(into), "--target", TARGET, "--parallel", "6"}, log)) {
        *why = "could not build the autana renderer; see Console or use bundled";
        return false;
    }
    return true;
}

bool
publish(const fs::path& work, const fs::path& library, std::string* why) {
    std::error_code error;
    const auto folder = library.parent_path();
    fs::create_directories(folder, error);
    const auto temporary = folder / work.filename();
    if (fs::copy_file(work / RENDER_FILE, temporary, error) && rename_retried(temporary, library, error)) {
        return true;
    }
    const auto message = error.message();
    fs::remove(temporary, error);
    if (fs::is_regular_file(library, error)) {
        return true;
    }
    *why = "cannot cache " + utf8(library) + ": " + message;
    return false;
}

} // namespace

bool
RendererTrust::contains(const fs::path& checkout) const {
    if (is_bundled(checkout)) {
        return true;
    }
    std::error_code error;
    const auto path = fs::canonical(checkout, error);
    if (error || config.empty()) {
        return false;
    }
    const auto paths = read_lines(config / TRUSTED);
    return std::ranges::find(paths, path, from_utf8) != paths.end();
}

bool
RendererTrust::add(const fs::path& checkout) const {
    std::error_code error;
    const auto path = utf8(fs::canonical(checkout, error));
    if (error || config.empty() || path.find_first_of("\r\n") != std::string::npos) {
        return false;
    }
    fs::create_directories(config, error);
    auto paths = read_lines(config / TRUSTED);
    paths.push_back(path);
    return write_lines(config / TRUSTED, paths);
}

std::string
renderer_error(const fs::path& checkout) {
    constexpr std::string_view DEFINE = "#define AUTANA_RENDER_INTERFACE ";
    static const std::regex LIBRARY(R"(\badd_(library|custom_target)\s*\(\s*autana_render\b)");
    for (const auto& line : read_lines(checkout / SOURCE / "render_library.h")) {
        if (line.starts_with(DEFINE)) {
            unsigned number = 0;
            const auto parsed = std::from_chars(line.data() + DEFINE.size(), line.data() + line.size(), number);
            if (parsed.ec == std::errc{}) {
                auto problem = interface_error(number);
                if (!problem.empty()) {
                    return problem;
                }
                const auto cmake = read_text(checkout / SOURCE / "CMakeLists.txt");
                return std::regex_search(cmake, LIBRARY) ? std::string{} : interface_error(0);
            }
        }
    }
    return interface_error(0);
}

RendererPtr
prepare_renderer(const fs::path& checkout, const fs::path& cache, std::string* why, const std::stop_token& stop) {
    if (is_bundled(checkout) || checkout.empty()) {
        return bundled_renderer(why);
    }
    *why = renderer_error(checkout);
    if (!why->empty()) {
        return {};
    }
    const Scratch scratch("render-");
    const fs::path& work = scratch.path();
    if (work.empty()) {
        *why = "cannot create a temporary renderer build folder";
        return {};
    }
    const fs::path log = work / "revision.log";
    const std::string key = revision(checkout, log, why, stop);
    if (key.empty()) {
        return {};
    }
    const fs::path folder = cache / "renderers" / folder_tag(checkout) / key;
    const fs::path library = folder / RENDER_FILE;
    std::error_code error;
    if (!fs::is_regular_file(library, error)) {
        if (!compile(checkout, work, why, stop) || stop.stop_requested()) {
            return {};
        }
        if (revision(checkout, log, why, stop) != key) {
            *why = "autana changed during the renderer build; try again";
            return {};
        }
        if (!publish(work, library, why)) {
            return {};
        }
    }
    const auto version = key.substr(0, 9) + (key.find('-') != std::string::npos ? " (changes)" : "");
    log::info(std::format("Opening the renderer of autana {} from {}", version, utf8(library)));
    return load_renderer(library, version, why);
}

} // namespace loupe::packages
