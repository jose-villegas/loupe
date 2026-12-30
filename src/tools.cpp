#include "tools.hpp"

#include <algorithm>
#include <array>
#include <charconv>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <functional>
#include <map>
#include <mutex>
#include <optional>
#include <sstream>
#include <string>
#include <string_view>
#include <system_error>
#include <utility>
#include <vector>

#include "engine/renderer.hpp"
#include "failure.hpp"
#include "packages/packages.hpp"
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

#if defined(_WIN32)
// python.exe is the name python.org's installer puts on PATH.
constexpr std::array<const char*, 2> PYTHON_NAMES = {"python", "python3"};
// The carried Python's program, in its folder of the package cache.
constexpr const char CARRIED_PROGRAM[] = "python.exe";
constexpr const char GET_GIT[] = "install it from https://git-scm.com/downloads/win (or: winget install Git.Git)";
#else
constexpr std::array<const char*, 2> PYTHON_NAMES = {"python3", "python"};
constexpr const char CARRIED_PROGRAM[] = "bin/python3";
constexpr const char GET_GIT[] = "install your system's git package";
#endif

// Starts a script given with -c, for which Python looks for modules first in
// the folder Loupe was started in: it may be a project's that somebody else
// made. Python's own -P does this from 3.11 on only.
constexpr const char NOT_FROM_HERE[] = "import sys; sys.path[:] = [p for p in sys.path if p]; ";
// Prints what autana's mesh importer imports and this Python lacks, by the names pip knows.
constexpr const char LACKING[] = "import importlib.util as u; print(*[p for m, p in (('numpy', 'numpy'), "
                                 "('scipy', 'scipy'), ('PIL', 'pillow')) if not u.find_spec(m)])";
// Runs the script after it, as Python alone does, where no compiler need be:
// autana's importer looks for one even when the libraries it would compile
// are built, as the bundled autana's are, and Python stands in for one it
// would not find.
constexpr const char WITHOUT_COMPILER[] =
    "import os, runpy, shutil; del sys.argv[0]; sys.path.insert(0, os.path.dirname(sys.argv[0])); "
    "[os.environ.update({v: sys.executable}) for v, names in (('CC', ('cc', 'gcc', 'clang')), "
    "('CXX', ('c++', 'g++', 'clang++'))) if not any(n and shutil.which(n) for n in (os.environ.get(v), *names))]; "
    "runpy.run_path(sys.argv[0], run_name='__main__')";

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
    const std::stop_token& stop = {}, int* exit_code = nullptr, const Environment& environment = {},
    const log::Observe& observe = {}, Lifetime lifetime = Lifetime::Own) {
    std::vector<std::string> line = {utf8(program)};
    line.insert(line.end(), args.begin(), args.end());
    return run_logged(line, log, stop, exit_code, observe, environment, lifetime);
}

// `log`'s text without the line ends it closes with.
std::string
read_trimmed(const fs::path& log) {
    std::string text = read_text(log);
    text.erase(text.find_last_not_of("\r\n") + 1);
    return text;
}

// The Python version `tools` asks for (scripts/lib/python-min-version); empty
// when it names none. The bundled autana's is built in, so it is known before
// its archive is unpacked.
std::string
python_min(const fs::path& tools) {
    if (packages::is_bundled(tools)) {
        return LOUPE_BUNDLED_PYTHON_MIN;
    }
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

// The Python on PATH for `tools`' minimum version; empty for none.
fs::path
found_python(const fs::path& tools) {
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

// Whether `tools`' scripts run on the Python this Loupe carries: the bundled
// autana's always, where it carries one; a checkout's, which may ask for
// packages of its own, when none on PATH will do.
bool
on_carried(const fs::path& tools) {
    if (LOUPE_PINNED_TOOLS || packages::archive(packages::carried_python()).empty()) {
        return false;
    }
    return packages::is_bundled(tools)
           || (found_python(tools).empty() && version_at_least(LOUPE_CARRIED_PYTHON, python_min(tools)));
}

// The Python that runs `tools`' scripts: the pinned one, the carried one, once
// unpacked() has it there, or the one found on PATH.
fs::path
python_for(const fs::path& tools) {
    if (LOUPE_PINNED_TOOLS) {
        return PYTHON;
    }
    return on_carried(tools) ? packages::cached(packages::carried_python()) / CARRIED_PROGRAM : found_python(tools);
}

// `tools`' Python with `args`, as run() runs it. The carried one reads neither
// this machine's Python settings nor its packages.
bool
run_python(const fs::path& tools, std::vector<std::string> args, const fs::path& log, const std::stop_token& stop = {},
           int* exit_code = nullptr, const Environment& environment = {}) {
    if (on_carried(tools)) {
        args.insert(args.begin(), {"-E", "-s"});
    }
    return run(python_for(tools), args, log, stop, exit_code, environment);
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

// The refusal naming each of `missing`, how to get it on the lines after; empty when nothing is.
std::string
refusal(const std::vector<std::string>& missing) {
    if (missing.empty()) {
        return {};
    }
    std::string names;
    std::string text = "\nthe pack tool, which builds a .scene.toml's pack with autana's build_pack.py, needs:";
    for (const std::string& line : missing) {
        names += (names.empty() ? "" : ", ") + line.substr(0, line.find(" on PATH"));
        text += "\n  - " + line;
    }
    return "Not found: " + names + text;
}

// Why `program` failed, by what it wrote in `log`, all of that after it.
std::string
broke(const std::string& program, const fs::path& log) {
    return logged_reason(log) + "\n" + program + " failed:\n" + read_trimmed(log);
}

// What running `tools`' scripts misses, and git too with `git`: a line for each.
std::vector<std::string>
missing_lines(const fs::path& tools, bool git) {
    std::vector<std::string> missing;
    if (python_for(tools).empty()) {
        missing.push_back(missing_python(tools));
    }
    if (std::string none = git ? missing_git() : ""; !none.empty()) {
        missing.push_back(std::move(none));
    }
    return missing;
}

// The carried Python in the package cache, looked at whole once a run of Loupe
// and after that only for its program; false, with `why` set, when it does not unpack.
bool
carried_unpacked(std::string* why, const std::stop_token& stop) {
    static std::mutex lock;
    static bool whole = false;
    const packages::Version carried = packages::carried_python();
    const std::scoped_lock hold(lock);
    std::error_code error;
    if (!whole || !fs::is_regular_file(packages::cached(carried) / CARRIED_PROGRAM, error)) {
        whole = packages::ensure_cached(carried, why, stop);
    }
    return whole;
}

// `tools` ready to run: the bundled autana, and the carried Python where it
// runs them, are unpacked first, when they are not already; false, with `why`
// set, when they cannot be.
bool
unpacked(const fs::path& tools, std::string* why, const std::stop_token& stop) {
    return (!packages::is_bundled(tools) || packages::ensure_cached(packages::bundled(), why, stop))
           && (!on_carried(tools) || carried_unpacked(why, stop));
}

// `script` (a path under launcher/tools) of `tools` on its Python with
// `args`, as autana_tool() runs it; with `launcher`, Python code that runs it.
std::optional<std::string>
run_tool(const fs::path& tools, const fs::path& script, const std::vector<std::string>& args, const fs::path& log,
         std::string* why, const std::stop_token& stop = {}, const char* launcher = nullptr,
         const Environment& environment = {}) {
    if (!unpacked(tools, why, stop)) {
        return std::nullopt;
    }
    if (std::string missing = refusal(missing_lines(tools, false)); !missing.empty()) {
        *why = std::move(missing);
        return std::nullopt;
    }
    std::vector<std::string> line = {utf8(tools / "launcher" / "tools" / script)};
    if (launcher != nullptr) {
        line.insert(line.begin(), {"-c", std::string(NOT_FROM_HERE) + launcher});
    }
    line.insert(line.end(), args.begin(), args.end());
    const bool ok = run_python(tools, line, log, stop, nullptr, environment);
    std::string out = read_trimmed(log);
    if (!ok) {
        *why = broke(utf8(script.filename()), log);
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

// The writer and its loaded reader must agree on every version both define.
std::string
stale_formats(const fs::path& tools, const fs::path& folder, const FormatVersions& reader) {
    std::string rows;
    for (const FormatDiff& diff : format_diffs(tools, reader)) {
        rows += std::format("\n  - {} {}, where the renderer reads {}", diff.name, diff.writes, diff.reads);
    }
    if (rows.empty()) {
        return {};
    }
    return "This autana writes packs this Loupe does not read\n" + checkout_named(tools, folder)
           + " writes packs in formats the loaded renderer does not read:" + rows
           + "\nupdate that checkout, or choose Use bundled in Packages";
}

// The name and digits of a line `#define NAME_VERSION N`, or NU; empty for any other.
std::pair<std::string_view, std::string_view>
version_defined(std::string_view line) {
    static constexpr std::string_view BLANK = " \t";
    constexpr std::string_view DEFINE = "#define", VERSION = "_VERSION", DIGITS = "0123456789";
    constexpr std::string_view NAME = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_";
    if (!line.starts_with(DEFINE)) {
        return {};
    }
    line.remove_prefix(DEFINE.size());
    const auto word = [&line] {
        const size_t first = std::min(line.find_first_not_of(BLANK), line.size());
        const size_t last = std::min(line.find_first_of(BLANK, first), line.size());
        const std::string_view found = first == 0 ? std::string_view() : line.substr(first, last - first);
        line.remove_prefix(last);
        return found;
    };
    const std::string_view name = word();
    std::string_view number = word();
    if (number.ends_with('U')) {
        number.remove_suffix(1);
    }
    const bool is_one = name.size() > VERSION.size() && name.ends_with(VERSION)
                        && name.find_first_not_of(NAME) == std::string_view::npos && !number.empty()
                        && number.find_first_not_of(DIGITS) == std::string_view::npos;
    return is_one ? std::pair(name, number) : std::pair<std::string_view, std::string_view>();
}

// What build_pack.py exits with when it refuses a file it was given: one
// written for another autana's settings, or broken by an edit. It cannot tell
// which, so neither does the line.
constexpr int BUILD_PACK_REFUSED = 3;

// The refusal of `build`'s files for `reason`, what build_pack.py printed.
std::string
refused_files(const PackBuild& build, const std::string& reason) {
    const std::string tools = packages::is_bundled(build.checkout)
                                  ? std::string("this Loupe's autana (") + LOUPE_AUTANA_COMMIT + ")"
                                  : checkout_named(build.checkout, build.folder);
    return std::format("The files of {} are not in the form {} reads\nThey are from another version of autana, or an "
                       "edit broke them:\n{}",
                       build.scene.empty() ? "its firmware" : utf8(build.scene.filename()), tools, reason);
}

} // namespace

FormatVersions
format_versions(const fs::path& tools, std::string* unfit) {
    FormatVersions found;
    std::error_code error;
    for (fs::recursive_directory_iterator it(tools / "launcher" / "main", error), end; !error && it != end;
         it.increment(error)) {
        if (it->path().extension() != ".h") {
            continue;
        }
        for (const std::string& line : header_lines(it->path())) {
            const auto [name, digits] = version_defined(line);
            if (name.empty() || name.ends_with("_AT_VERSION") || name == "ASSET_DIRECTORY_HEADER_VERSION") {
                continue;
            }
            long long version = 0;
            if (std::from_chars(digits.data(), digits.data() + digits.size(), version).ec == std::errc{}) {
                found[std::string(name)] = version;
            } else if (unfit != nullptr) {
                *unfit = std::format("Its {} gives {} a number too large to be a version", shown(it->path().filename()),
                                     name);
            }
        }
    }
    return found;
}

std::vector<FormatDiff>
format_diffs(const fs::path& tools, const FormatVersions& reader) {
    const FormatVersions writes = format_versions(tools);
    std::vector<FormatDiff> diffs;
    for (const auto& [name, reads] : reader) {
        if (const auto written = writes.find(name); written != writes.end() && written->second != reads) {
            diffs.push_back({.name = name, .writes = written->second, .reads = reads});
        }
    }
    return diffs;
}

FormatVersions
read_formats() {
    std::string why;
    return renderer_formats(bundled_renderer(&why));
}

bool
pinned_tools() {
    return LOUPE_PINNED_TOOLS != 0;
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
missing_tools(bool git, const fs::path& tools) {
    return LOUPE_PINNED_TOOLS ? std::string() : refusal(missing_lines(tools, git));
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
    return checkout.empty() ? packages::bundled_folder() : checkout;
}

void
set_tool_checkout(const fs::path& path) {
    const std::scoped_lock hold(checkout_lock);
    checkout = path;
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
build_pack(const PackBuild& build, std::string* why, const std::stop_token& stop, bool* files_refused) {
    if (!unpacked(build.checkout, why, stop)) {
        return false;
    }
    if (std::string missing = refusal(missing_lines(build.checkout, false)); !missing.empty()) {
        *why = std::move(missing);
        return false;
    }
    std::error_code error;
    if (fs::create_directories(build.folder, error), error) {
        *why = failure("Not built", error, build.folder);
        return false;
    }
    if (std::string stale = stale_formats(build.checkout, build.folder, build.reader ? *build.reader : read_formats());
        !stale.empty()) {
        *why = std::move(stale);
        return false;
    }
    const fs::path script = build.checkout / "launcher" / "tools" / "r3d" / "build_pack.py";
    const fs::path log = build.folder / "build_pack.log";
    std::vector<std::string> line = {utf8(script), "-o", utf8(build.folder)};
    if (!build.scene.empty()) {
        line.push_back(utf8(build.scene));
    }
    int exit_code = 0;
    if (!run_python(build.checkout, line, log, stop, &exit_code)) {
        const bool refused = exit_code == BUILD_PACK_REFUSED;
        *why = refused ? refused_files(build, read_trimmed(log)) : broke("build_pack.py", log);
        if (files_refused != nullptr) {
            *files_refused = refused;
        }
        return false;
    }
    return true;
}

std::optional<std::string>
pack_of(const PackBuild& build, const std::string& entry, std::string* why, const std::stop_token& stop) {
    if (!unpacked(build.checkout, why, stop)) {
        return std::nullopt;
    }
    const fs::path script = build.checkout / "launcher" / "tools" / "r3d" / "build_pack.py";
    const fs::path log = build.folder / "pack_of.log";
    if (!run_python(build.checkout, {utf8(script), "--pack-of", entry, utf8(build.scene)}, log, stop)) {
        *why = broke("build_pack.py --pack-of", log);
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

std::string
missing_git() {
    return git_program().empty() ? std::string("git on PATH: ") + GET_GIT : std::string();
}

std::optional<std::string>
git(const std::vector<std::string>& args, const fs::path& log, std::string* why, const std::stop_token& stop,
    const Environment& environment, const log::Observe& observe, Lifetime lifetime) {
    if (std::string missing = missing_git(); !missing.empty()) {
        *why = refusal({std::move(missing)});
        return std::nullopt;
    }
    const bool ok = run(git_program(), args, log, stop, nullptr, environment, observe, lifetime);
    std::string out = read_trimmed(log);
    if (!ok) {
        *why = broke("git", log);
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
head_of(const fs::path& repo, const fs::path& log, const std::string& revision) {
    std::string why;
    const std::optional<std::string> out = git_in(repo, {"log", "-1", "--format=%h %cs %s", revision, "--"}, log, &why);
    if (!out) {
        return std::nullopt;
    }
    Head head;
    std::istringstream line(*out);
    line >> head.commit >> head.date >> std::ws;
    std::getline(line, head.subject);
    return head;
}

std::optional<std::string>
autana_tool(const fs::path& script, const std::vector<std::string>& args, const fs::path& log, std::string* why,
            const std::stop_token& stop, const Environment& environment) {
    return run_tool(tool_checkout(), script, args, log, why, stop, nullptr, environment);
}

std::optional<std::string>
autana_tool(const fs::path& tools, const fs::path& script, const std::vector<std::string>& args, const fs::path& log,
            std::string* why, const std::stop_token& stop) {
    return run_tool(tools, script, args, log, why, stop);
}

std::optional<std::string>
autana_read(const AutanaRead& read, std::string* why, const std::stop_token& stop) {
    std::error_code error;
    fs::create_directories(read.folder, error);
    const fs::path json = read.folder / (read.command + ".json");
    fs::remove(json, error);
    const fs::path log = read.folder / (utf8(read.script.stem()) + ".log");
    if (!autana_tool(read.script, {read.command, utf8(read.file), "-o", utf8(json)}, log, why, stop)) {
        return std::nullopt;
    }
    return read_text(json);
}

bool
import_mesh(const fs::path& tools, const MeshImport& asked, const fs::path& log, std::string* why,
            const std::stop_token& stop) {
    const fs::path python = on_carried(tools) ? fs::path() : python_for(tools); // the carried one lacks nothing
    if (!python.empty() && run(python, {"-c", std::string(NOT_FROM_HERE) + LACKING}, log, stop)) {
        if (const std::string lacking = read_trimmed(log); !lacking.empty()) {
            // Quoted only when it must be: PowerShell does not run a quoted program.
            const std::string program = utf8(python);
            *why =
                std::format("Not found: the Python packages {0}\nautana imports a mesh with them. Install them with:\n"
                            "{1} -m pip install {0}",
                            lacking, program.find(' ') == std::string::npos ? program : "\"" + program + "\"");
#if defined(_WIN32)
            if (program.find(' ') != std::string::npos) {
                *why += "\nIn PowerShell, put & and a space before it.";
            }
#else
            *why += "\nor, where the system manages its Python, as the system's packages of them";
#endif
            return false;
        }
    }
    return run_tool(tools, fs::path("r3d") / "mesh_import.py",
                    {utf8(asked.import), "--mesh=" + asked.mesh, "--out", utf8(asked.out)}, log, why, stop,
                    packages::is_bundled(tools) ? WITHOUT_COMPILER : nullptr)
        .has_value();
}

bool
render_compare(const fs::path& tools, const std::vector<std::string>& args, const fs::path& log, std::string* why) {
    return run_tool(tools, fs::path("render") / "render_compare.py", args, log, why).has_value();
}

} // namespace loupe
