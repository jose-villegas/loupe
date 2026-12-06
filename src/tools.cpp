#include "tools.hpp"

#include <filesystem>
#include <mutex>
#include <string>
#include <system_error>
#include <vector>

#include "paths.hpp"
#include "process.hpp"

namespace fs = std::filesystem;

namespace loupe {

namespace {

#if LOUPE_PACK_TOOL
constexpr const char* AUTANA_DIR = LOUPE_AUTANA_DIR;
constexpr const char* PACK_CACHE = LOUPE_PACK_CACHE;
constexpr const char* PYTHON = LOUPE_PYTHON;
constexpr const char* GIT = LOUPE_GIT;
#else
constexpr const char* AUTANA_DIR = "";
constexpr const char* PACK_CACHE = "";
constexpr const char* PYTHON = "";
constexpr const char* GIT = "";
#endif

// The open project's checkout, read by the tools' threads too; empty for the pinned one.
std::mutex checkout_lock;
fs::path checkout;

// False with `why` set in a build without the pack tool.
bool
has_tool(std::string* why) {
    if (!LOUPE_PACK_TOOL) {
        *why = "this loupe was built without the pack tool";
    }
    return LOUPE_PACK_TOOL != 0;
}

// `program` with `args` after it, its output into `log`.
bool
run(const std::string& program, const std::vector<std::string>& args, const fs::path& log,
    const std::stop_token& stop = {}) {
    std::vector<std::string> line = {program};
    line.insert(line.end(), args.begin(), args.end());
    return run_logged(line, log, stop);
}

// `log`'s text without the line ends it closes with.
std::string
read_trimmed(const fs::path& log) {
    std::string text = read_text(log);
    text.erase(text.find_last_not_of("\r\n") + 1);
    return text;
}

} // namespace

bool
builds_packs() {
    return LOUPE_PACK_TOOL != 0;
}

fs::path
autana_dir() {
    return AUTANA_DIR;
}

std::vector<std::string>
autana_cli(const std::vector<std::string>& args) {
    if (!builds_packs()) {
        return {};
    }
    // autana's own launcher picks its Python: one with pyserial answers a
    // board query in its own process, any other starts a second Python.
#if defined(_WIN32)
    // A .cmd runs under cmd.exe, which takes the line as written.
    std::vector<std::string> line = {utf8(system_program("cmd")), "/d", "/c",
                                     utf8(autana_dir() / "tools" / "autana.cmd")};
#else
    std::vector<std::string> line = {utf8(autana_dir() / "tools" / "autana")};
#endif
    line.insert(line.end(), args.begin(), args.end());
    return line;
}

fs::path
tool_checkout() {
    const std::scoped_lock hold(checkout_lock);
    return checkout.empty() ? autana_dir() : checkout;
}

void
set_tool_checkout(const fs::path& path) {
    const std::scoped_lock hold(checkout_lock);
    checkout = path;
}

fs::path
pack_cache() {
    return PACK_CACHE;
}

bool
build_pack(const PackBuild& build, std::string* why) {
    if (!has_tool(why)) {
        return false;
    }
    std::error_code error;
    if (fs::create_directories(build.folder, error), error) {
        *why = "cannot make " + utf8(build.folder) + ": " + error.message();
        return false;
    }
    const fs::path script = build.checkout / "launcher" / "tools" / "r3d" / "build_pack.py";
    const fs::path log = build.folder / "build_pack.log";
    std::vector<std::string> line = {utf8(script), "-o", utf8(build.folder)};
    if (!build.scene.empty()) {
        line.push_back(utf8(build.scene));
    }
    if (!run(PYTHON, line, log)) {
        *why = "build_pack.py failed:\n" + read_text(log);
        return false;
    }
    return true;
}

std::optional<std::string>
git(const std::vector<std::string>& args, const fs::path& log, std::string* why) {
    if (!has_tool(why)) {
        return std::nullopt;
    }
    const bool ok = run(GIT, args, log);
    std::string out = read_trimmed(log);
    if (!ok) {
        *why = "git failed:\n" + out;
        return std::nullopt;
    }
    return out;
}

std::optional<std::string>
autana_tool(const fs::path& script, const std::vector<std::string>& args, const fs::path& log, std::string* why,
            const std::stop_token& stop) {
    if (!has_tool(why)) {
        return std::nullopt;
    }
    std::vector<std::string> line = {utf8(tool_checkout() / "launcher" / "tools" / script)};
    line.insert(line.end(), args.begin(), args.end());
    const bool ok = run(PYTHON, line, log, stop);
    std::string out = read_trimmed(log);
    if (!ok) {
        *why = utf8(script.filename()) + " failed:\n" + out;
        return std::nullopt;
    }
    return out;
}

std::optional<std::string>
autana_read(const AutanaRead& read, std::string* why) {
    std::error_code error;
    fs::create_directories(read.folder, error);
    const fs::path json = read.folder / (read.command + ".json");
    fs::remove(json, error);
    const fs::path log = read.folder / (utf8(read.script.stem()) + ".log");
    if (!autana_tool(read.script, {read.command, utf8(read.file), "-o", utf8(json)}, log, why)) {
        return std::nullopt;
    }
    return read_text(json);
}

bool
render_compare(const std::vector<std::string>& args, const fs::path& log, std::string* why) {
    return autana_tool(fs::path("render") / "render_compare.py", args, log, why).has_value();
}

} // namespace loupe
