#include "project/demos.hpp"

#include <algorithm>
#include <format>
#include <random>
#include <system_error>
#include <utility>

#include "log/log.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "project/project.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

// Where the demos lie in a copy, as in autana: its pack tool takes the baked
// meshes of a scene from its own lock only for one in a folder holding LOCK
// (its launcher/tools/r3d/build_pack.py), which it never reads.
const fs::path DEMOS = fs::path("launcher") / "demo";
const fs::path LOCK = fs::path("launcher") / "bakes.lock";
constexpr const char LOCK_TEXT[] = "# Marks this folder as laid out as autana's, for its pack tool. Keep it.";
// Between a file's SHA-256 and its path in DEMOS_FILE.
constexpr std::string_view GAP = "  ";
constexpr size_t SHA_DIGITS = 64;

std::string
slashed(const fs::path& path) {
    const std::u8string text = path.generic_u8string();
    return {text.begin(), text.end()};
}

// Every file under `folder`, by its path under it, a link to a folder as one; none when it cannot be read whole.
std::optional<std::vector<std::string>>
files_in(const fs::path& folder) {
    std::vector<std::string> files;
    std::error_code error;
    for (fs::recursive_directory_iterator it(folder, error), end; !error && it != end; it.increment(error)) {
        if (it->is_symlink(error) || !it->is_directory(error)) {
            files.push_back(slashed(it->path().lexically_relative(folder)));
        }
    }
    if (error) {
        return std::nullopt;
    }
    std::ranges::sort(files);
    return files;
}

// Each file of the copy `folder` but DEMOS_FILE, with its SHA-256; a file that does not read has none.
std::map<std::string, std::string, std::less<>>
hashed(const fs::path& folder) {
    std::map<std::string, std::string, std::less<>> files;
    for (const std::string& file : files_in(folder).value_or(std::vector<std::string>())) {
        if (file != DEMOS_FILE) {
            files[file] = update::sha256_file(folder / from_utf8(file));
        }
    }
    return files;
}

// A folder beside `folder` no other run picks, on its volume, so a rename moves it.
fs::path
beside(const fs::path& folder, std::string_view what) {
    std::random_device random;
    return folder.parent_path() / from_utf8(std::format("{}.{}-{}", utf8(folder.filename()), what, random()));
}

// The demos this Loupe carries, unpacked: the folder to copy them from; empty, with `why` set, when there is none.
fs::path
originals(std::string* why, const std::stop_token& stop) {
    return packages::ensure_cached(packages::bundled_demos(), why, stop) ? packages::cached(packages::bundled_demos())
                                                                         : fs::path();
}

// The copy made in the new folder `into`, DEMOS_FILE last, so a folder holding one is whole.
bool
write_copy(const fs::path& into, std::string* why, const std::stop_token& stop) {
    const fs::path from = originals(why, stop);
    if (from.empty()) {
        return false;
    }
    std::error_code error;
    fs::create_directories((into / DEMOS).parent_path(), error);
    if (!error) {
        fs::copy(from / DEMOS, into / DEMOS, fs::copy_options::recursive, error);
    }
    if (error) {
        *why = "cannot copy the demos to " + utf8(into) + ": " + error.message();
        return false;
    }
    const Project project{.file = {}, .name = std::string(DEMOS_NAME), .roots = {into / DEMOS}, .autana = {}};
    if (!write_lines(into / LOCK, {LOCK_TEXT}) || !write_project(project, into / PROJECT_FILE, why)) {
        *why = "cannot write to " + utf8(into);
        return false;
    }
    std::vector<std::string> lines = {packages::bundled_demos().commit};
    for (const auto& [file, sha] : hashed(into)) {
        lines.push_back(std::format("{}{}{}", sha, GAP, file));
    }
    if (stop.stop_requested() || !write_lines(into / DEMOS_FILE, lines)) {
        *why = "cannot write " + utf8(into / DEMOS_FILE);
        return false;
    }
    return true;
}

// The demos among a copy's files: those under DEMOS.
std::map<std::string, std::string, std::less<>>
demos_among(std::map<std::string, std::string, std::less<>> files) {
    std::erase_if(files, [](const auto& file) { return !file.first.starts_with(slashed(DEMOS) + '/'); });
    return files;
}

// A whole copy made beside `folder`; empty, with `why` set and nothing left, when it fails.
fs::path
new_copy(const fs::path& folder, std::string* why, const std::stop_token& stop) {
    fs::path made = beside(folder, "new");
    if (!write_copy(made, why, stop)) {
        std::error_code error;
        fs::remove_all(made, error);
        return {};
    }
    return made;
}

} // namespace

std::optional<DemoCopy>
read_demos(const fs::path& folder) {
    const std::vector<std::string> lines = read_lines(folder / DEMOS_FILE);
    if (lines.empty()) {
        return std::nullopt;
    }
    DemoCopy copy{.commit = lines.front(), .files = {}};
    for (const std::string& line : lines) {
        if (line.size() > SHA_DIGITS + GAP.size() && line.compare(SHA_DIGITS, GAP.size(), GAP) == 0) {
            copy.files[line.substr(SHA_DIGITS + GAP.size())] = line.substr(0, SHA_DIGITS);
        }
    }
    return copy;
}

std::vector<std::string>
edited_files(const fs::path& folder, const DemoCopy& copy) {
    const auto now = hashed(folder);
    std::vector<std::string> edited;
    for (const auto& [file, sha] : copy.files) {
        if (const auto found = now.find(file); found == now.end() || found->second != sha) {
            edited.push_back(file);
        }
    }
    for (const auto& [file, sha] : now) {
        if (!copy.files.contains(file)) {
            edited.push_back(file);
        }
    }
    std::ranges::sort(edited);
    return edited;
}

bool
copy_demos(const fs::path& folder, std::string* why, const std::stop_token& stop) {
    std::error_code error;
    if (fs::exists(folder, error) && (!fs::is_directory(folder, error) || !fs::is_empty(folder, error))) {
        *why = utf8(folder) + " is not an empty folder: pick a new one";
        return false;
    }
    fs::create_directories(folder.parent_path(), error);
    const fs::path made = new_copy(folder, why, stop);
    if (made.empty()) {
        return false;
    }
    // An empty folder picked gives way; one something was put in since does not go.
    fs::remove(folder, error);
    if (!rename_retried(made, folder, error)) {
        *why = "cannot make " + utf8(folder) + ": " + error.message();
        fs::remove_all(made, error);
        return false;
    }
    return true;
}

DemosOpened
refresh_demos(const fs::path& folder, const std::stop_token& stop) {
    DemosOpened opened;
    const std::optional<DemoCopy> copy = read_demos(folder);
    if (!copy) {
        return opened;
    }
    opened.commit = copy->commit;
    const auto failed = [&opened](std::string why) {
        opened.refresh = DemoRefresh::Failed;
        opened.why = std::move(why);
        return opened;
    };
    std::string why;
    const fs::path from = originals(&why, stop);
    if (from.empty()) {
        return failed(why);
    }
    // Asked of the files and not the commit: most autana commits change no demo.
    if (demos_among(hashed(from)) == demos_among(copy->files)) {
        return opened;
    }
    const fs::path made = new_copy(folder, &why, stop);
    if (made.empty()) {
        return failed(why);
    }
    std::error_code error;
    const auto left = [&](DemoRefresh refresh, std::string because) {
        fs::remove_all(made, error);
        opened.refresh = refresh;
        opened.why = std::move(because);
        return opened;
    };
    if (opened.edited = edited_files(folder, *copy); !opened.edited.empty()) {
        return left(DemoRefresh::Edited, "");
    }
    const fs::path old = beside(folder, "old");
    if (!rename_retried(folder, old, error)) {
        return left(DemoRefresh::Failed, "cannot move " + utf8(folder) + ": " + error.message());
    }
    // Puts the old copy back; what went wrong if it stays aside, empty when it does not.
    const auto back = [&]() -> std::string {
        return rename_retried(old, folder, error) ? "" : "the demos are in " + utf8(old) + ": " + error.message();
    };
    // Looked at again where no program finds it, so an edit saved as it moved is seen.
    if (opened.edited = edited_files(old, *copy); !opened.edited.empty()) {
        const std::string aside = back();
        return left(aside.empty() ? DemoRefresh::Edited : DemoRefresh::Failed, aside);
    }
    if (!rename_retried(made, folder, error)) {
        why = "cannot put the new demos in " + utf8(folder) + ": " + error.message();
        const std::string aside = back();
        return left(DemoRefresh::Failed, aside.empty() ? why : why + "; " + aside);
    }
    opened.refresh = DemoRefresh::Refreshed;
    if (fs::remove_all(old, error); error) {
        log::warn(std::format("cannot remove the old demos in {}: {}", utf8(old), error.message()));
    }
    return opened;
}

fs::path
demos_around(const fs::path& file) {
    std::error_code error;
    fs::path folder = fs::absolute(file, error).lexically_normal().parent_path();
    while (!fs::is_regular_file(folder / DEMOS_FILE, error)) {
        if (folder == folder.parent_path()) {
            return {};
        }
        folder = folder.parent_path();
    }
    return folder;
}

bool
added_to_demos(const fs::path& file) {
    const fs::path folder = demos_around(file);
    const std::optional<DemoCopy> copy = folder.empty() ? std::nullopt : read_demos(folder);
    std::error_code error;
    return copy
           && !copy->files.contains(slashed(fs::absolute(file, error).lexically_normal().lexically_relative(folder)));
}

fs::path
free_folder(const fs::path& folder) {
    fs::path free = folder;
    std::error_code error;
    for (int n = 2; fs::exists(free, error); n++) {
        free = folder.parent_path() / from_utf8(std::format("{} ({})", utf8(folder.filename()), n));
    }
    return free;
}

bool
as_shipped(const fs::path& scene, const std::stop_token& stop) {
    std::error_code error;
    const fs::path folder = fs::canonical(scene, error).parent_path();
    std::string why;
    const fs::path from = error ? fs::path() : originals(&why, stop);
    if (from.empty()) {
        log::warn(std::format("cannot tell whether {} is as this Loupe ships it: {}", utf8(scene),
                              error ? error.message() : why));
        return false;
    }
    const auto matches = [&from](const fs::path& copy) {
        const fs::path original = from / DEMOS / copy.filename();
        const auto files = files_in(original);
        return files && files == files_in(copy) && std::ranges::all_of(*files, [&](const std::string& file) {
                   return read_text(original / from_utf8(file)) == read_text(copy / from_utf8(file));
               });
    };
    return matches(folder) && (folder.filename() != WALK_FOLDER || matches(folder.parent_path() / "sponza"));
}

} // namespace loupe::project
