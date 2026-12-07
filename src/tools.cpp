#include "tools.hpp"

#include <array>
#include <charconv>
#include <cstdlib>
#include <filesystem>
#include <map>
#include <mutex>
#include <string>
#include <system_error>
#include <vector>

#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"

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

constexpr const char AUTANA_CLONE[] = "git clone https://github.com/jose-villegas/autana.git";
#if defined(_WIN32)
// python.exe is the name python.org's installer puts on PATH.
constexpr std::array<const char*, 2> PYTHON_NAMES = {"python", "python3"};
constexpr const char GET_GIT[] = "install it from https://git-scm.com/downloads/win (or: winget install Git.Git)";
#else
constexpr std::array<const char*, 2> PYTHON_NAMES = {"python3", "python"};
constexpr const char GET_GIT[] = "install your system's git package";
#endif

// The open project's checkout, read by the tools' threads too; empty for the pinned one.
std::mutex checkout_lock;
fs::path checkout;

// The Python found for each checkout's minimum version; a miss is looked for again.
std::mutex found_lock;
std::map<fs::path, fs::path> pythons;

// `program` with `args` after it, its output into `log`.
bool
run(const fs::path& program, const std::vector<std::string>& args, const fs::path& log,
    const std::stop_token& stop = {}) {
    std::vector<std::string> line = {utf8(program)};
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

// The Python version `tools` asks for (scripts/lib/python-min-version); empty when it names none.
std::string
python_min(const fs::path& tools) {
    const std::vector<std::string> lines = read_lines(tools / "scripts" / "lib" / "python-min-version");
    return lines.empty() ? std::string() : lines.front();
}

// The first Python on PATH at `min` or newer, each asked its version into a
// scratch folder of this call's own; empty for none.
fs::path
find_python(const std::string& min) {
    const Scratch scratch("loupe-python-");
    if (scratch.path().empty()) {
        return {};
    }
    const fs::path log = scratch.path() / "python_version.log";
    for (const char* name : PYTHON_NAMES) {
        for (const fs::path& python : path_programs(name)) {
            if (run(python, {"-c", "import sys; print('.'.join(map(str, sys.version_info[:3])))"}, log)
                && version_at_least(read_trimmed(log), min)) {
                return python;
            }
        }
    }
    return {};
}

// The Python that runs `tools`' scripts: the pinned one, or the one found for its minimum version.
fs::path
python_for(const fs::path& tools) {
    if (LOUPE_PACK_TOOL) {
        return PYTHON;
    }
    const std::scoped_lock hold(found_lock);
    if (const auto known = pythons.find(tools); known != pythons.end()) {
        return known->second;
    }
    fs::path python = find_python(python_min(tools));
    if (!python.empty()) {
        pythons.emplace(tools, python);
    }
    return python;
}

fs::path
git_program() {
    if (LOUPE_PACK_TOOL) {
        return GIT;
    }
    const std::vector<fs::path> found = path_programs("git");
    return found.empty() ? fs::path() : found.front();
}

// The line saying `tools`' Python is missing, and how to get it.
std::string
missing_python(const fs::path& tools) {
    const std::string min = python_min(tools);
    const std::string version = min.empty() ? "3" : min;
#if defined(_WIN32)
    const std::string get = "install it from https://www.python.org/downloads/ with \"Add python.exe to PATH\" ticked"
                            " (or: winget install Python.Python."
                            + version + ")";
#else
    const std::string get = "install your system's python3 package, or one from https://www.python.org/downloads/";
#endif
    return "Python " + version + " or newer on PATH: " + get;
}

// The line saying no checkout holds `scene`, and how to get one; with no scene, that none was opened from one.
std::string
missing_checkout(const fs::path& scene) {
    const std::string get = "open the scene from a clone of autana (" + std::string(AUTANA_CLONE) + ")";
    if (scene.empty()) {
        return "an autana checkout to run its tools from: " + get;
    }
    return "an autana checkout holding " + utf8(scene) + ": no folder above it has launcher/tools/r3d/build_pack.py; "
           + get;
}

// The refusal naming each of `missing`.
std::string
refusal(const std::vector<std::string>& missing) {
    std::string text = "the pack tool, which builds a .scene.toml's pack with autana's build_pack.py, needs:";
    for (const std::string& line : missing) {
        text += "\n  - " + line;
    }
    return text;
}

// The Python running `tools`' scripts, the checkout found for `scene`; empty with `why` set when there is none.
fs::path
python_or_why(const fs::path& tools, const fs::path& scene, std::string* why) {
    if (tools.empty()) {
        *why = refusal({missing_checkout(scene)});
        return {};
    }
    fs::path python = python_for(tools);
    if (python.empty()) {
        *why = refusal({missing_python(tools)});
    }
    return python;
}

} // namespace

bool
pinned_tools() {
    return LOUPE_PACK_TOOL != 0;
}

fs::path
checkout_of(const fs::path& file) {
    std::error_code error;
    fs::path folder = fs::absolute(file, error).lexically_normal();
    while (!error && folder.has_relative_path()) {
        folder = folder.parent_path();
        if (fs::is_regular_file(folder / "launcher" / "tools" / "r3d" / "build_pack.py", error)) {
            return folder;
        }
        error.clear();
    }
    return {};
}

bool
version_at_least(std::string_view version, std::string_view min) {
    // Each dotted number in turn; a part `version` lacks is 0, and the first that differs decides.
    const auto next = [](std::string_view& rest, bool* read) {
        unsigned value = 0;
        const auto [end, failed] = std::from_chars(rest.data(), rest.data() + rest.size(), value);
        *read = failed == std::errc();
        rest.remove_prefix(static_cast<size_t>(end - rest.data()));
        if (rest.starts_with('.')) {
            rest.remove_prefix(1);
        }
        return value;
    };
    bool read = false;
    for (std::string_view have = version, want = min; !want.empty();) {
        bool wanted = false;
        const unsigned w = next(want, &wanted);
        const unsigned h = next(have, &read);
        if (!wanted || h != w) {
            return wanted && h > w;
        }
    }
    return read || min.empty();
}

std::string
missing_tools(const fs::path& scene, bool git) {
    if (LOUPE_PACK_TOOL) {
        return {};
    }
    std::vector<std::string> missing;
    const fs::path tools = checkout_for(scene);
    if (tools.empty()) {
        missing.push_back(missing_checkout(scene));
    } else if (python_for(tools).empty()) {
        missing.push_back(missing_python(tools));
    }
    if (git && git_program().empty()) {
        missing.push_back(std::string("git on PATH: ") + GET_GIT);
    }
    return missing.empty() ? std::string() : refusal(missing);
}

fs::path
autana_dir() {
    return AUTANA_DIR;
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
checkout_for(const fs::path& scene) {
    const fs::path tools = tool_checkout();
    return tools.empty() ? checkout_of(scene) : tools;
}

fs::path
pack_cache() {
    if (LOUPE_PACK_TOOL) {
        return PACK_CACHE;
    }
    fs::path base;
#if defined(_WIN32)
    if (const wchar_t* local = _wgetenv(L"LOCALAPPDATA"); local != nullptr && *local != L'\0') {
        base = local;
    }
#else
    if (const char* cache = std::getenv("XDG_CACHE_HOME"); cache != nullptr && *cache == '/') {
        base = cache;
    } else if (const char* home = std::getenv("HOME"); home != nullptr && *home == '/') {
        base = fs::path(home) / ".cache";
    }
#endif
    std::error_code error;
    if (base.empty()) {
        base = fs::temp_directory_path(error);
    }
    return base / "loupe" / "packs";
}

bool
build_pack(const PackBuild& build, std::string* why) {
    const fs::path python = python_or_why(build.checkout, build.scene, why);
    if (python.empty()) {
        return false;
    }
    std::error_code error;
    if (fs::create_directories(build.folder, error), error) {
        *why = "cannot make " + utf8(build.folder) + ": " + error.message();
        return false;
    }
    const fs::path script = build.checkout / "launcher" / "tools" / "r3d" / "build_pack.py";
    const fs::path log = build.folder / "build_pack.log";
    if (!run(python, {utf8(script), "-o", utf8(build.folder), utf8(build.scene)}, log)) {
        *why = "build_pack.py failed:\n" + read_text(log);
        return false;
    }
    return true;
}

std::optional<std::string>
git(const std::vector<std::string>& args, const fs::path& log, std::string* why) {
    const fs::path program = git_program();
    if (program.empty()) {
        *why = refusal({std::string("git on PATH: ") + GET_GIT});
        return std::nullopt;
    }
    const bool ok = run(program, args, log);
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
    const fs::path tools = tool_checkout();
    const fs::path python = python_or_why(tools, {}, why);
    if (python.empty()) {
        return std::nullopt;
    }
    std::vector<std::string> line = {utf8(tools / "launcher" / "tools" / script)};
    line.insert(line.end(), args.begin(), args.end());
    const bool ok = run(python, line, log, stop);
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
