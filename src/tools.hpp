// The programs the pack tool runs: autana's tools (build_pack.py,
// render_compare.py, scene_edit.py, import_edit.py, bake.py) on Python, and
// git. A source build (LOUPE_PINNED_TOOLS) runs the pinned checkout's on the
// Python and git it was configured with. The downloads find them at run time:
// the autana checkout around the scene, and Python of that checkout's
// scripts/lib/python-min-version and git on PATH. A call that misses one
// refuses, saying what is missing and how to get it.
#pragma once

#include <filesystem>
#include <functional>
#include <map>
#include <optional>
#include <stop_token>
#include <string>
#include <vector>

namespace loupe {

// One build_pack.py run: the checkout whose script builds, the .scene.toml it
// builds (none: every pack that checkout's firmware carries), and the folder
// the packs and build_pack.log go to.
struct PackBuild {
    std::filesystem::path checkout;
    std::filesystem::path scene;
    std::filesystem::path folder;
};

// True in a source build: the tools are the pinned checkout's, on the Python
// and git it was configured with; false in the downloads, which find them.
bool pinned_tools();
// The autana checkout holding `file`: the nearest folder with
// launcher/tools/r3d/build_pack.py at or above it (above, for a file); empty for none.
std::filesystem::path checkout_of(const std::filesystem::path& file);
// The checkout found for `file` when nothing names one: in a download,
// checkout_of(file); in a source build, none (the pinned one runs).
std::filesystem::path found_checkout(const std::filesystem::path& file);
// True when the dotted `version` (3.12.4, trailing whitespace dropped) is
// `min` (3.12) or newer, as version_parts() reads both; any is, for no `min`.
bool version_at_least(std::string version, const std::string& min);
// What the pack tool misses to build `scene`'s pack, and git too with `git`:
// a line for each, saying how to get it; empty when nothing is missing, and
// always in a source build. The pack tool is the checkout `tools`',
// checkout_for(scene) when not given.
std::string missing_tools(const std::filesystem::path& scene, bool git);
std::string missing_tools(const std::filesystem::path& scene, bool git, const std::filesystem::path& tools);
std::string missing_tools(bool git, const std::filesystem::path& tools);
// The autana checkout loupe is built against; empty in the downloads.
std::filesystem::path autana_dir();
// The command line that runs that autana's CLI with `args`: its own
// launcher, tools/autana (autana.cmd on Windows), never an autana on PATH,
// so the boards, their packs and Record share one version. Empty in the
// downloads, which pin no checkout.
std::vector<std::string> autana_cli(const std::vector<std::string>& args);
// The checkout whose tools autana_tool() and the pack build run: the open
// project's project::checkout() (set_tool_checkout), or autana_dir() when that
// is empty.
std::filesystem::path tool_checkout();
// Runs the tools from `checkout` from now on; empty for autana_dir().
void set_tool_checkout(const std::filesystem::path& checkout);
// The checkout that builds `scene`'s pack: tool_checkout(), or
// found_checkout(scene) when that is empty.
std::filesystem::path checkout_for(const std::filesystem::path& scene);
// Where packs built from a .scene.toml are kept, one folder per scene file:
// the build folder's packs/ in a source build, a per-user one in the
// downloads (%LOCALAPPDATA%\autana\loupe\packs, $XDG_CACHE_HOME/autana/loupe/packs),
// kept until removed by hand.
std::filesystem::path pack_cache();
// A format version per name: SCENE_ASSET_VERSION to 9.
using FormatVersions = std::map<std::string, long long, std::less<>>;
// The format versions the firmware of the checkout `tools` reads, and so its pack tool writes:
// every `#define NAME_VERSION N` in a header under its launcher/main, as
// cmake/formats.cmake reads them from the pin. NAME_AT_VERSION, where an
// entry keeps its version, is not one.
FormatVersions format_versions(const std::filesystem::path& tools);
// The format versions this Loupe reads: its pin's, read when it was built.
FormatVersions read_formats();

// A format the checkout `tools` writes at another version than this Loupe reads.
struct FormatDiff {
    std::string name;
    long long writes = 0, reads = 0;
};

// Each format both `tools` and this Loupe define at different versions, by
// name; empty when they agree. A format only one side defines is not held.
std::vector<FormatDiff> format_diffs(const std::filesystem::path& tools);
// Runs `build`; false with `why` set when it failed, or, before it runs, when
// its checkout writes a pack format at a version this Loupe does not read. A
// request on `stop` ends it, and it counts as failed.
bool build_pack(const PackBuild& build, std::string* why, const std::stop_token& stop = {});
// The pack `build.scene`'s scene `entry` goes in, as `build_pack.py --pack-of`
// says: the scene's own, or its folder's when a NAME.pack.toml makes the
// folder one pack; none, with `why` set, when it cannot say.
std::optional<std::string> pack_of(const PackBuild& build, const std::string& entry, std::string* why,
                                   const std::stop_token& stop = {});
// Git with `args`, its output into `log`; the output, trailing newlines
// dropped, or none with `why` set. A request on `stop` ends it, and it counts
// as failed.
std::optional<std::string> git(const std::vector<std::string>& args, const std::filesystem::path& log, std::string* why,
                               const std::stop_token& stop = {});
// git() in the repository `repo`.
std::optional<std::string> git_in(const std::filesystem::path& repo, std::vector<std::string> args,
                                  const std::filesystem::path& log, std::string* why, const std::stop_token& stop = {});

// A commit: its short hash and its committer date (YYYY-MM-DD).
struct Head {
    std::string commit, date;
};

// The commit `repo` has checked out; none when git cannot say.
std::optional<Head> head_of(const std::filesystem::path& repo, const std::filesystem::path& log);
// autana's tool `script` (a path under launcher/tools) on the pack tool's
// Python with `args`, its output into `log`; the output, trailing newlines
// dropped, or none with `why` set to the script and its output. A request on
// `stop` ends it, and it counts as failed.
std::optional<std::string> autana_tool(const std::filesystem::path& script, const std::vector<std::string>& args,
                                       const std::filesystem::path& log, std::string* why,
                                       const std::stop_token& stop = {});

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
// first, so a failed run never reads it.
std::optional<std::string> autana_read(const AutanaRead& read, std::string* why);
// `tools`' render_compare.py with `args`, its output into `log`; false with `why` set.
bool render_compare(const std::filesystem::path& tools, const std::vector<std::string>& args,
                    const std::filesystem::path& log, std::string* why);

} // namespace loupe
