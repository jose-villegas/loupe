#include "tools.hpp"

#include <array>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <functional>
#include <map>
#include <mutex>
#include <optional>
#include <regex>
#include <string>
#include <string_view>
#include <system_error>
#include <utility>
#include <vector>

#include "paths.hpp"
#include "process.hpp"
#include "scratch.hpp"
#include "version.hpp"

namespace fs = std::filesystem;

namespace loupe {

namespace {

#if LOUPE_PINNED_TOOLS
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

#include "commits.inc"

// The format versions this Loupe reads: its pin's (cmake/formats.cmake).
constexpr std::pair<const char*, long long> READ_FORMATS[] = {
#include "formats.inc"
};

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

// The Python found for each minimum version; a miss is looked for again. Its
// lock is held while one is looked for, so two threads never probe at once.
std::mutex found_lock;
std::map<std::string, fs::path> pythons;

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
    if (LOUPE_PINNED_TOOLS) {
        return PYTHON;
    }
    const std::string min = python_min(tools);
    const std::scoped_lock hold(found_lock);
    if (const auto known = pythons.find(min); known != pythons.end()) {
        return known->second;
    }
    fs::path python = find_python(min);
    if (!python.empty()) {
        pythons.emplace(min, python);
    }
    return python;
}

fs::path
git_program() {
    if (LOUPE_PINNED_TOOLS) {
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

// The refusal naming each of `missing`; empty when nothing is.
std::string
refusal(const std::vector<std::string>& missing) {
    if (missing.empty()) {
        return {};
    }
    std::string text = "the pack tool, which builds a .scene.toml's pack with autana's build_pack.py, needs:";
    for (const std::string& line : missing) {
        text += "\n  - " + line;
    }
    return text;
}

// What running `tools`' scripts misses, and git too with `git`: a line for
// each. `scene` is the file `tools` was looked for around (none: no scene).
std::vector<std::string>
missing_lines(const fs::path& tools, bool git, const fs::path& scene = {}) {
    std::vector<std::string> missing;
    if (tools.empty()) {
        missing.push_back(missing_checkout(scene));
    } else if (python_for(tools).empty()) {
        missing.push_back(missing_python(tools));
    }
    if (git && git_program().empty()) {
        missing.push_back(std::string("git on PATH: ") + GET_GIT);
    }
    return missing;
}

// `script` (a path under launcher/tools) of `tools` on its Python with
// `args`, as autana_tool() runs it.
std::optional<std::string>
run_tool(const fs::path& tools, const fs::path& script, const std::vector<std::string>& args, const fs::path& log,
         std::string* why, const std::stop_token& stop = {}) {
    if (std::string missing = refusal(missing_lines(tools, false)); !missing.empty()) {
        *why = std::move(missing);
        return std::nullopt;
    }
    std::vector<std::string> line = {utf8(tools / "launcher" / "tools" / script)};
    line.insert(line.end(), args.begin(), args.end());
    const bool ok = run(python_for(tools), line, log, stop);
    std::string out = read_trimmed(log);
    if (!ok) {
        *why = utf8(script.filename()) + " failed:\n" + out;
        return std::nullopt;
    }
    return out;
}

// `tools`'s path, with its commit and date when it is a git checkout (the
// log in `folder`).
std::string
checkout_named(const fs::path& tools, const fs::path& folder) {
    std::string named = utf8(tools);
    std::error_code error;
    if (fs::exists(tools / ".git", error)) {
        if (const std::optional<Head> head = head_of(tools, folder / "checkout.log")) {
            named += std::format(" (autana {} of {})", head->commit, head->date);
        }
    }
    return named;
}

// The refusal of `tools` when its build_pack.py would write a format at a
// version this Loupe does not read; empty when every format both define
// agrees. A format only one side defines is not held: the reader says so
// itself if the pack carries it.
std::string
stale_formats(const fs::path& tools, const fs::path& folder) {
    std::string rows;
    bool older = false;
    for (const FormatDiff& diff : format_diffs(tools)) {
        older = older || diff.writes < diff.reads;
        rows += std::format("\n  - {} {}, where this Loupe reads {}", diff.name, diff.writes, diff.reads);
    }
    if (rows.empty()) {
        return {};
    }
    // Older on any format: the checkout moves; newer on all: Loupe does.
    const std::string at = std::string(", or open the scene from a checkout at autana ") + LOUPE_AUTANA_COMMIT;
    const std::string get = older            ? "update that checkout" + at
                            : pinned_tools() ? "move the autana this Loupe is built against (" + utf8(autana_dir())
                                                   + ") up to that checkout" + at
                                             : "update Loupe (About)" + at;
    return checkout_named(tools, folder) + " writes packs in formats this Loupe does not read:" + rows + "\n" + get;
}

} // namespace

FormatVersions
format_versions(const fs::path& tools) {
    static const std::regex DEFINE(R"(^#define[ \t]+([A-Z0-9_]+_VERSION)[ \t]+([0-9]+)U?([ \t]|$))");
    FormatVersions found;
    std::error_code error;
    for (fs::recursive_directory_iterator it(tools / "launcher" / "main", error), end; !error && it != end;
         it.increment(error)) {
        if (it->path().extension() != ".h") {
            continue;
        }
        for (const std::string& line : read_lines(it->path())) {
            std::smatch match;
            if (line.starts_with("#define") && std::regex_search(line, match, DEFINE)
                && !match[1].str().ends_with("_AT_VERSION")) {
                found[match[1].str()] = std::stoll(match[2].str());
            }
        }
    }
    return found;
}

std::vector<FormatDiff>
format_diffs(const fs::path& tools) {
    const FormatVersions writes = format_versions(tools);
    std::vector<FormatDiff> diffs;
    for (const auto& [name, reads] : READ_FORMATS) {
        if (const auto written = writes.find(name); written != writes.end() && written->second != reads) {
            diffs.push_back({.name = name, .writes = written->second, .reads = reads});
        }
    }
    return diffs;
}

FormatVersions
read_formats() {
    return {std::begin(READ_FORMATS), std::end(READ_FORMATS)};
}

bool
pinned_tools() {
    return LOUPE_PINNED_TOOLS != 0;
}

fs::path
checkout_of(const fs::path& file) {
    std::error_code error;
    fs::path folder = fs::absolute(file, error).lexically_normal();
    if (error) {
        return {};
    }
    if (!fs::is_directory(folder, error)) {
        folder = folder.parent_path();
    }
    for (;;) {
        if (fs::is_regular_file(folder / "launcher" / "tools" / "r3d" / "build_pack.py", error)) {
            return folder;
        }
        if (!folder.has_relative_path()) {
            return {};
        }
        folder = folder.parent_path();
    }
}

bool
version_at_least(std::string version, const std::string& min) {
    version.erase(version.find_last_not_of(" \t\r\n") + 1);
    if (min.empty()) {
        return true;
    }
    const std::optional<std::vector<long long>> have = version_parts(version);
    const std::optional<std::vector<long long>> want = version_parts(min);
    return have && want && *have >= *want;
}

std::string
missing_tools(const fs::path& scene, bool git) {
    return missing_tools(scene, git, checkout_for(scene));
}

std::string
missing_tools(const fs::path& scene, bool git, const fs::path& tools) {
    return LOUPE_PINNED_TOOLS ? std::string() : refusal(missing_lines(tools, git, scene));
}
std::string
missing_tools(bool git, const fs::path& tools) {
    return missing_tools({}, git, tools);
}

fs::path
autana_dir() {
    return AUTANA_DIR;
}

std::vector<std::string>
autana_cli(const std::vector<std::string>& args) {
    if (!pinned_tools()) {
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
checkout_for(const fs::path& scene) {
    const fs::path tools = tool_checkout();
    return tools.empty() ? found_checkout(scene) : tools;
}

fs::path
found_checkout(const fs::path& file) {
    return pinned_tools() ? fs::path() : checkout_of(file);
}

fs::path
pack_cache() {
    if (LOUPE_PINNED_TOOLS) {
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
    return base / "autana" / "loupe" / "packs";
}

bool
build_pack(const PackBuild& build, std::string* why, const std::stop_token& stop) {
    if (std::string missing = refusal(missing_lines(build.checkout, false, build.scene)); !missing.empty()) {
        *why = std::move(missing);
        return false;
    }
    std::error_code error;
    if (fs::create_directories(build.folder, error), error) {
        *why = "cannot make " + utf8(build.folder) + ": " + error.message();
        return false;
    }
    if (std::string stale = stale_formats(build.checkout, build.folder); !stale.empty()) {
        *why = std::move(stale);
        return false;
    }
    const fs::path script = build.checkout / "launcher" / "tools" / "r3d" / "build_pack.py";
    const fs::path log = build.folder / "build_pack.log";
    std::vector<std::string> line = {utf8(script), "-o", utf8(build.folder)};
    if (!build.scene.empty()) {
        line.push_back(utf8(build.scene));
    }
    if (!run(python_for(build.checkout), line, log, stop)) {
        *why = "build_pack.py failed:\n" + read_text(log);
        return false;
    }
    return true;
}

std::optional<std::string>
pack_of(const PackBuild& build, const std::string& entry, std::string* why, const std::stop_token& stop) {
    const fs::path script = build.checkout / "launcher" / "tools" / "r3d" / "build_pack.py";
    const fs::path log = build.folder / "pack_of.log";
    if (!run(python_for(build.checkout), {utf8(script), "--pack-of", entry, utf8(build.scene)}, log, stop)) {
        *why = "build_pack.py --pack-of failed:\n" + read_text(log);
        return std::nullopt;
    }
    // It prints the pack's name alone, on its last line.
    std::string text = read_text(log);
    while (!text.empty() && (text.back() == '\n' || text.back() == '\r')) {
        text.pop_back();
    }
    std::string name = text.substr(text.find_last_of('\n') + 1);
    if (name.empty()) {
        *why = "build_pack.py --pack-of " + entry + " named no pack";
        return std::nullopt;
    }
    return name;
}

std::optional<std::string>
git(const std::vector<std::string>& args, const fs::path& log, std::string* why, const std::stop_token& stop) {
    const fs::path program = git_program();
    if (program.empty()) {
        *why = refusal({std::string("git on PATH: ") + GET_GIT});
        return std::nullopt;
    }
    const bool ok = run(program, args, log, stop);
    std::string out = read_trimmed(log);
    if (!ok) {
        *why = "git failed:\n" + out;
        return std::nullopt;
    }
    return out;
}

std::optional<std::string>
git_in(const fs::path& repo, std::vector<std::string> args, const fs::path& log, std::string* why,
       const std::stop_token& stop) {
    args.insert(args.begin(), {"-C", utf8(repo)});
    return git(args, log, why, stop);
}

std::optional<Head>
head_of(const fs::path& repo, const fs::path& log) {
    std::string why;
    const std::optional<std::string> out = git_in(repo, {"log", "-1", "--format=%h %cs"}, log, &why);
    if (!out) {
        return std::nullopt;
    }
    const size_t space = out->find(' ');
    return Head{.commit = out->substr(0, space),
                .date = space == std::string::npos ? std::string() : out->substr(space + 1)};
}

std::optional<std::string>
autana_tool(const fs::path& script, const std::vector<std::string>& args, const fs::path& log, std::string* why,
            const std::stop_token& stop) {
    return run_tool(tool_checkout(), script, args, log, why, stop);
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
render_compare(const fs::path& tools, const std::vector<std::string>& args, const fs::path& log, std::string* why) {
    return run_tool(tools, fs::path("render") / "render_compare.py", args, log, why).has_value();
}

} // namespace loupe
