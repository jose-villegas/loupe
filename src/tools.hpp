// The programs the pack tool runs: autana's tools (build_pack.py,
// render_compare.py, scene_edit.py, import_edit.py, bake.py) on Python, and
// git. The tools are the autana bundled with Loupe, unpacked in the package
// cache (packages/packages.hpp), or the checkout the user chose. A source
// build (LOUPE_PINNED_TOOLS) runs them on the Python and git it was configured
// with. The downloads carry a Python (cmake/carried_python.cmake), unpacked in
// the package cache on first use, which runs the bundled autana's; a checkout's
// run on one of its scripts/lib/python-min-version on PATH, else on the carried
// one. Git is found on PATH. A call that misses one refuses, saying what is
// missing and how to get it.
#pragma once

#include <filesystem>
#include <functional>
#include <map>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "process.hpp"

namespace loupe {

using FormatVersions = std::map<std::string, long long, std::less<>>;

// One build_pack.py run: the checkout whose script builds, the .scene.toml it
// builds (none: every pack that checkout's firmware carries), and the folder
// the packs and build_pack.log go to.
struct PackBuild {
    std::filesystem::path checkout;
    std::filesystem::path scene;
    std::filesystem::path folder;
    const FormatVersions* reader = nullptr;
};

// True in a source build: the tools run on the Python and git it was
// configured with; false in the downloads, which find them.
bool pinned_tools();
// True when the dotted `version` (3.12.4, trailing whitespace dropped) is
// `min` (3.12) or newer, as version_parts() reads both; any is, for no `min`.
bool version_at_least(std::string version, const std::string& min);
// What the pack tool of the checkout `tools` misses, and git too with `git`:
// their names on the first line, then how to get each; empty when nothing is
// missing, and always in a source build.
std::string missing_tools(bool git, const std::filesystem::path& tools);
// The autana checkout loupe is built against, whose CLI drives the boards; empty in the downloads.
std::filesystem::path autana_dir();
// The command line that runs that autana's CLI with `args`: its own
// launcher, tools/autana (autana.cmd on Windows), never an autana on PATH,
// so the boards, their packs and Record share one version. Empty in the
// downloads, which pin no checkout.
std::vector<std::string> autana_cli(const std::vector<std::string>& args);
// The checkout whose tools autana_tool() and the pack build run: the open
// project's, as the user chose (set_tool_checkout), or the bundled autana's
// folder in the package cache when that is empty. A run from the cache
// unpacks it first when it is not (packages::ensure_cached()).
std::filesystem::path tool_checkout();
// Runs the tools from `checkout` from now on; empty for the bundled autana.
void set_tool_checkout(const std::filesystem::path& checkout);
// Where packs built from a .scene.toml are kept, one folder per scene file:
// the build folder's packs/ in a source build, a per-user one in the
// downloads (%LOCALAPPDATA%\autana\loupe\packs, $XDG_CACHE_HOME/autana/loupe/packs),
// kept until removed by hand.
std::filesystem::path pack_cache();
// A format version per name: SCENE_ASSET_VERSION to 9.
// The format versions the firmware of the checkout `tools` reads, and so its pack tool writes:
// every `#define NAME_VERSION N` in a header under its launcher/main. NAME_AT_VERSION, where an
// entry keeps its version, is not one.
// One with a number no version can be is left out, and `unfit`, when given, takes a sentence on it.
FormatVersions format_versions(const std::filesystem::path& tools, std::string* unfit = nullptr);
// The format versions reported by the bundled library.
FormatVersions read_formats();

// A format the checkout `tools` writes at another version than this Loupe reads.
struct FormatDiff {
    std::string name;
    long long writes = 0, reads = 0;
};

// Each format both `tools` and this Loupe define at different versions, by
// name; empty when they agree. A format only one side defines is not held.
std::vector<FormatDiff> format_diffs(const std::filesystem::path& tools, const FormatVersions& reader = read_formats());
// Runs `build`; false with `why` set when it failed, or, before it runs, when
// its checkout writes a pack format at a version this Loupe does not read. A
// request on `stop` ends it, and it counts as failed. `files_refused`, when
// given, is set when that checkout's build_pack.py refused the files themselves.
bool build_pack(const PackBuild& build, std::string* why, const std::stop_token& stop = {},
                bool* files_refused = nullptr);
// The pack `build.scene`'s scene `entry` goes in, as `build_pack.py --pack-of`
// says: the scene's own, or its folder's when a NAME.pack.toml makes the
// folder one pack; none, with `why` set, when it cannot say.
std::optional<std::string> pack_of(const PackBuild& build, const std::string& entry, std::string* why,
                                   const std::stop_token& stop = {});
// "git on PATH: " and how to get it when there is none; empty when there is.
std::string missing_git();
// Git with `args`, its output into `log`; the output, trailing newlines
// dropped, or none with `why` set. A request on `stop` ends it, and it counts
// as failed. `environment`, `observe` and `lifetime` as run_logged() takes them.
std::optional<std::string> git(const std::vector<std::string>& args, const std::filesystem::path& log, std::string* why,
                               const std::stop_token& stop = {}, const Environment& environment = {},
                               const log::Observe& observe = {}, Lifetime lifetime = Lifetime::Own);
// git() in the repository `repo`.
std::optional<std::string> git_in(const std::filesystem::path& repo, std::vector<std::string> args,
                                  const std::filesystem::path& log, std::string* why, const std::stop_token& stop = {});

// A commit: its short hash, its committer date (YYYY-MM-DD) and its subject.
struct Head {
    std::string commit, date, subject;
};

// The commit `repo` has checked out, or `revision`; none when git cannot say.
std::optional<Head> head_of(const std::filesystem::path& repo, const std::filesystem::path& log,
                            const std::string& revision = "HEAD");
// autana's tool `script` (a path under launcher/tools) on the pack tool's
// Python with `args`, its output into `log`; the output, trailing newlines
// dropped, or none with `why` set to the script and its output. A request on
// `stop` ends it, and it counts as failed. `environment` as run_logged() takes it.
std::optional<std::string> autana_tool(const std::filesystem::path& script, const std::vector<std::string>& args,
                                       const std::filesystem::path& log, std::string* why,
                                       const std::stop_token& stop = {}, const Environment& environment = {});
// The same on the checkout `tools`, whichever the open project's is by then.
std::optional<std::string> autana_tool(const std::filesystem::path& tools, const std::filesystem::path& script,
                                       const std::vector<std::string>& args, const std::filesystem::path& log,
                                       std::string* why, const std::stop_token& stop = {});

// One run of an autana reader: `script` (scene_edit.py, import_edit.py)
// running `command` on `file`, with `-o` a JSON file in `folder`.
struct AutanaRead {
    std::filesystem::path script;
    std::string command;
    std::filesystem::path file;
    std::filesystem::path folder;
};

// Runs `read`, its folder made when missing and its log there too: the JSON's
// text, or none with `why` set. A JSON left by an earlier run is removed
// first, so a failed run never reads it. A request on `stop` ends it, and it
// counts as failed.
std::optional<std::string> autana_read(const AutanaRead& read, std::string* why, const std::stop_token& stop = {});

// One mesh of an .import.toml: its variant's name or its own, written into the folder `out`.
struct MeshImport {
    std::filesystem::path import;
    std::string mesh;
    std::filesystem::path out;
};

// `tools`' mesh_import.py making `asked`, its output into `log`; false with
// `why` set. A request on `stop` ends it.
bool import_mesh(const std::filesystem::path& tools, const MeshImport& asked, const std::filesystem::path& log,
                 std::string* why, const std::stop_token& stop = {});
// `tools`' render_compare.py with `args`, its output into `log`; false with `why` set.
bool render_compare(const std::filesystem::path& tools, const std::vector<std::string>& args,
                    const std::filesystem::path& log, std::string* why);

} // namespace loupe
