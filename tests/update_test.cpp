// Self-update (src/update): SHA-256 on FIPS 180-4's examples, as files; each
// copy's download found in GitHub's saved answers; which offers are newer;
// the setting; a check that stages a verified download, deletes a corrupted one and never asks for a local
// build; and a running portable copy swapped for a staged one, then settled
// at its next start.
//
// Then a staged build applies only while it is newer on the followed channel;
// a swap that fails part way puts every file back; and a setup is held
// unchangeable from its hash until it has started.
//
// Then the Updater About drives: each state a check passes through, one check
// at a time, a build staged before shown as ready, Restart to update
// swapping a copy and starting its new build or saying at the next start
// why it did not, a refused setup keeping its build, and the stops a check
// depends on. Its starts are recorded, never made.
//
// usage: update_test FIXTURES OUT_DIR, which runs copies of itself as
// update_test --swap CONFIG for the swap and update_test --touch FILE;
// update_test --fetch URL FILE STALLED_S downloads as an update does (stalled_download_test.py).
#include <atomic>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <exception>
#include <filesystem>
#include <format>
#include <fstream>
#include <functional>
#include <memory>
#include <optional>
#include <stop_token>
#include <string>
#include <thread>
#include <vector>

#include <nlohmann/json.hpp>

#include "checks.hpp"
#include "engine/renderer.hpp"
#include "failure.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "update/sha256.hpp"
#include "update/update.hpp"

namespace fs = std::filesystem;
using loupe::update::Follow;
using loupe::update::State;

namespace {

constexpr const char TEST[] = "update_test";
constexpr const char OWN_VERSION[] = "0.1.0";
constexpr const char OWN_COMMIT[] = "aaaaaaaaa";
constexpr const char NEW_COMMIT[] = "bbbbbbbbb";
constexpr const char NEW_EXE[] = "the new build";
// The variable naming where this test, run as a setup with /S, writes its own path.
constexpr const char SETUP_OUT[] = "UPDATE_TEST_SETUP_OUT";

constexpr loupe::test::Checks check{TEST};

fs::path
renderer(const std::string& commit) {
    return "autana-render-" + commit + fs::path(loupe::RENDER_FILE).extension().string();
}

fs::path
packages_in(const fs::path& root) {
#if defined(_WIN32)
    return root / "packages";
#else
    return root / "share/loupe/packages";
#endif
}

void
write(const fs::path& file, const std::string& text) {
    fs::create_directories(file.parent_path());
    std::ofstream(file, std::ios::binary) << text;
}

loupe::update::Copy
copy_of(loupe::Channel channel, const fs::path& exe, const fs::path& config) {
    return {.id = {.version = OWN_VERSION,
                   .commit = OWN_COMMIT,
                   .autana_commit = "262e7d0ab",
                   .built_for = channel,
                   .installed = false},
            .exe = exe,
            .config = config};
}

// GitHub stood in for by files: each URL ending in a key answers with its
// file; every request is counted.
struct FakeGitHub {
    std::vector<std::pair<std::string, fs::path>> answers;
    int asked = 0;

    loupe::update::Fetch
    fetch() {
        return [this](const std::string& url, const std::string&, const fs::path& out, std::string* why) {
            asked++;
            for (const auto& [ending, file] : answers) {
                if (url.ends_with(ending)) {
                    std::error_code error;
                    fs::create_directories(out.parent_path(), error);
                    return fs::copy_file(file, out, fs::copy_options::overwrite_existing, error);
                }
            }
            *why = "404 " + url;
            return false;
        };
    }
};

// One release offering `name` with `digest`, as GitHub's JSON.
std::string
release_json(const std::string& tag, const std::string& name, const std::string& digest) {
    return "{\"tag_name\": \"" + tag + "\", \"assets\": [{\"name\": \"" + name + "\", \"digest\": \"sha256:" + digest
           + "\", \"browser_download_url\": \"https://example.invalid/" + name + "\"}]}";
}

// The SHA-256 of files holding FIPS 180-4's examples.
bool
check_sha256(const fs::path& out) {
    bool ok = true;
    const std::pair<std::string, std::string> examples[] = {
        {"", "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"},
        {"abc", "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"},
        {"abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq",
         "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1"},
        {std::string(1000000, 'a'), "cdc76e5c9914fb9281a1c7e284d73e67f1809a48a497200e046d39ccc7112cd0"}};
    const fs::path file = out / "sha256" / "example";
    for (const auto& [text, digest] : examples) {
        write(file, text);
        ok &= check(loupe::update::sha256_file(file) == digest, "SHA-256 of " + text.substr(0, 8) + "...");
    }
    ok &= check(loupe::update::sha256_file(out / "sha256" / "missing").empty(), "none for a missing file");
    return ok;
}

// `text` parsed; discarded when it is not JSON.
nlohmann::json
parsed(const std::string& text) {
    return nlohmann::json::parse(text, nullptr, false);
}

// GitHub's saved answer in `file`, parsed.
nlohmann::json
answer(const fs::path& file) {
    return parsed(loupe::read_text(file));
}

bool
check_offers(const fs::path& fixtures) {
    const nlohmann::json latest = answer(fixtures / "release_latest.json");
    bool ok = check(!latest.is_discarded(), "the latest release parses");
    std::string why;

    struct Want {
        const char* suffix;
        const char* name;
        const char* sha256;
    };

    for (const Want& want : {Want{.suffix = "-windows-portable.zip",
                                  .name = "loupe-0.1.0-windows-portable.zip",
                                  .sha256 = "d7be7fa69f2512717b870ce118efea06a091c60ab22694c0c7ce0ae5a3026ee1"},
                             Want{.suffix = "-windows-setup.exe",
                                  .name = "loupe-0.1.0-windows-setup.exe",
                                  .sha256 = "5c97739a21ca55dc5be30501f65b1ea8d56f383f9b8f98d090d4d437b6d4d64c"},
                             Want{.suffix = "-linux-x86_64.tar.gz",
                                  .name = "loupe-0.1.0-linux-x86_64.tar.gz",
                                  .sha256 = "e9b07b8736ff82f0be7a4348a2d8ceb771cf1c3cffa7cdb3094fc8387ed25382"}}) {
        const std::optional<loupe::update::Offer> offer = loupe::update::parse_offer(latest, want.suffix, &why);
        ok &= check(offer && offer->tag == "v0.1.0" && offer->version == "0.1.0" && offer->name == want.name
                        && offer->sha256 == want.sha256
                        && offer->url
                               == std::string("https://github.com/jose-villegas/loupe/releases/download/v0.1.0/")
                                      + want.name,
                    std::string("the latest release offers ") + want.name);
    }
    const std::optional<loupe::update::Offer> offer =
        loupe::update::parse_offer(answer(fixtures / "release_main.json"), "-windows-portable.zip", &why);
    ok &= check(offer && offer->tag == "main-build" && offer->version.empty()
                    && offer->name == "loupe-main-windows-portable.zip",
                "the main build offers its unversioned portable zip");
    ok &= check(!loupe::update::parse_offer(latest, "-macos.dmg", &why) && why.find("-macos.dmg") != std::string::npos,
                "no download for this system is refused: " + why);
    const nlohmann::json undigested =
        parsed(R"({"tag_name": "v1.0.0", "assets": [{"name": "a.zip", "browser_download_url": "u"}]})");
    ok &= check(!loupe::update::parse_offer(undigested, ".zip", &why), "no digest is refused: " + why);
    const nlohmann::json odd = parsed(R"({"tag_name": 1, "assets": {"name": "a.zip"}})");
    ok &= check(!loupe::update::parse_offer(odd, ".zip", &why)
                    && !loupe::update::parse_offer(nlohmann::json(), ".zip", &why),
                "fields of another type are refused, not thrown: " + why);
    return ok;
}

bool
check_newer() {
    const loupe::BuildId own = {
        .version = OWN_VERSION, .commit = OWN_COMMIT, .autana_commit = "", .built_for = loupe::Channel::Main};

    struct Case {
        const char* version;
        const char* commit;
        Follow follow;
        bool newer;
    };

    bool ok = true;
    for (const Case& c : {
             Case{.version = "0.2.0", .commit = "", .follow = Follow::Releases, .newer = true},
             Case{.version = "0.10.0", .commit = "", .follow = Follow::Releases, .newer = true},
             Case{.version = "0.1.0", .commit = "", .follow = Follow::Releases, .newer = false},
             Case{.version = "0.0.9", .commit = "", .follow = Follow::Releases, .newer = false},
             Case{.version = "garbage", .commit = "", .follow = Follow::Releases, .newer = false},
             Case{.version = "",
                  .commit = "aaaaaaaaa0123456789012345678901234567890",
                  .follow = Follow::Main,
                  .newer = false},
             Case{.version = "",
                  .commit = "bbbbbbbbb0123456789012345678901234567890",
                  .follow = Follow::Main,
                  .newer = true},
             Case{.version = "", .commit = "", .follow = Follow::Main, .newer = false},
             Case{.version = "9.0.0", .commit = "bbbbbbbbb", .follow = Follow::Off, .newer = false},
         }) {
        const loupe::update::Offer offer = {
            .tag = "", .version = c.version, .commit = c.commit, .name = "", .url = "", .sha256 = ""};
        ok &= check(loupe::update::is_newer(offer, own, c.follow) == c.newer,
                    std::string(c.version) + c.commit + (c.newer ? " is newer" : " is not newer"));
    }
    return ok;
}

bool
check_setting(const fs::path& out) {
    const fs::path config = out / "setting";
    write(config / "settings.txt", "other=1\n");
    const loupe::update::Copy main = copy_of(loupe::Channel::Main, {}, config);
    bool ok = check(loupe::update::follow(main) == Follow::Main, "a main build follows main by default");
    ok &= check(loupe::update::follow(copy_of(loupe::Channel::Releases, {}, config)) == Follow::Releases,
                "a release follows releases by default");
    ok &= check(loupe::update::set_follow(main, Follow::Off) && loupe::update::follow(main) == Follow::Off,
                "Off is kept");
    ok &= check(loupe::update::set_follow(main, Follow::Releases) && loupe::update::follow(main) == Follow::Releases,
                "Releases replaces Off");
    ok &= check(loupe::read_text(config / "settings.txt").starts_with("other=1\n"), "other settings stay");
    ok &= check(loupe::update::follow(copy_of(loupe::Channel::None, {}, config)) == Follow::Off,
                "a local build follows nothing, whatever the file says");
    return ok;
}

// The archive `name` of `top`'s folder in `dir`, by the system's tar.
bool
pack(const fs::path& dir, const std::string& top, const fs::path& archive) {
#if defined(_WIN32)
    const std::vector<std::string> how = {"-a", "-cf"};
#else
    const std::vector<std::string> how = {"-czf"};
#endif
    std::vector<std::string> args = {loupe::utf8(loupe::system_program("tar"))};
    args.insert(args.end(), how.begin(), how.end());
    args.insert(args.end(), {loupe::utf8(archive), "-C", loupe::utf8(dir), top});
    return loupe::run_logged(args, archive.parent_path() / "tar.log");
}

// `copy`'s check against a GitHub whose latest release, 9.9.9, offers
// `archive` as `name`; whether it staged it.
bool
staged_offer(const loupe::update::Copy& copy, const std::string& name, const fs::path& archive) {
    FakeGitHub github;
    const fs::path answer = copy.config / "offer.json";
    write(answer, release_json("v9.9.9", name, loupe::update::sha256_file(archive)));
    github.answers = {{"/" + name, archive}, {"/releases/latest", answer}};
    return loupe::update::check(copy, Follow::Releases, github.fetch()).starts_with("staged");
}

// A check stages only a newer, verified download, and a local build never asks.
bool
check_staging(const fs::path& out, const std::string& name, const fs::path& archive) {
    bool ok = true;
    const fs::path config = out / "staging";
    FakeGitHub github;
    const std::string digest = loupe::update::sha256_file(archive);
    write(out / "good.json", release_json("v9.9.9", name, digest));
    write(out / "old.json", release_json("v0.0.1", name, digest));
    write(out / "bad.json", release_json("v9.9.9", name, std::string(64, '0')));
    write(out / "commit.txt", std::string(NEW_COMMIT) + "0123456789012345678901234567890\n");
    github.answers = {{"/" + name, archive}};

    const loupe::update::Copy local = copy_of(loupe::Channel::None, out / "loupe", config);
    ok &= check(loupe::update::check(local, Follow::Releases, github.fetch()) == "a local build never updates"
                    && github.asked == 0,
                "a local build never asks GitHub");
    const loupe::update::Copy release = copy_of(loupe::Channel::Releases, out / "loupe", config);
    ok &= check(loupe::update::check(release, Follow::Off, github.fetch()) == "updates are off" && github.asked == 0,
                "Off never asks GitHub");

    github.answers.emplace_back("/releases/latest", out / "old.json");
    std::string said = loupe::update::check(release, Follow::Releases, github.fetch());
    ok &= check(said.starts_with("up to date") && github.asked == 1, "an older release downloads nothing: " + said);

    github.answers.back().second = out / "bad.json";
    said = loupe::update::check(release, Follow::Releases, github.fetch());
    std::string why;
    ok &= check(said.find("deleted") != std::string::npos
                    && !loupe::update::apply_staged(release, Follow::Releases, &why) && why.empty(),
                "a download that is not GitHub's digest is deleted, not staged: " + said);
    std::error_code error;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(config, error)) {
        ok &= check(!entry.is_regular_file() || loupe::update::sha256_file(entry.path()) != digest,
                    "nothing of it is left: " + loupe::utf8(entry.path().filename()));
    }

    // The main build's commit decides; then a newer one stages, once.
    github.answers.back() = {"/releases/tags/main-build", out / "good.json"};
    github.answers.emplace_back("/commits/v9.9.9", out / "commit.txt");
    github.asked = 0;
    said = loupe::update::check(release, Follow::Main, github.fetch());
    ok &= check(said.starts_with("staged") && github.asked == 3, "another commit of main is staged: " + said);
    said = loupe::update::check(release, Follow::Main, github.fetch());
    ok &=
        check(said.find("already staged") != std::string::npos && github.asked == 5, "and not fetched again: " + said);
    return ok;
}

// The archive `name`, of a release of this copy's kind, in `dir`: the new
// executable in `bin` (empty for beside the samples) and two samples, all in
// one folder as CPack makes them.
fs::path
make_archive(const std::string& name, const fs::path& dir, const std::string& bin) {
    const fs::path top = dir / "archive" / "loupe-9.9.9";
    write(top / bin / loupe::exe_path().filename(), NEW_EXE);
    write(top / "scenes" / "a.apak", "new");
    write(top / "scenes" / "b.apak", "new");
    write(packages_in(top) / renderer(NEW_COMMIT), "new renderer");
    const fs::path archive = dir / name;
    return check(pack(dir / "archive", "loupe-9.9.9", archive), "the test archive is made in " + loupe::utf8(dir))
               ? archive
               : fs::path();
}

// A running copy of this test, its executable in `bin` (empty for its root
// folder), swapped for a staged build of the same layout.
bool
check_swap(const fs::path& out, const std::string& name, const std::string& bin) {
    const fs::path dir = out / ("swap" + bin);
    const fs::path archive = make_archive(name, dir, bin);
    const fs::path config = dir / "config";
    const fs::path root = dir / "copy";
    const fs::path exe = root / bin / loupe::exe_path().filename();
    fs::create_directories(exe.parent_path());
    fs::copy_file(loupe::exe_path(), exe, fs::copy_options::overwrite_existing);
    write(root / "scenes" / "a.apak", "old");
    const auto packages = packages_in(root);
    write(packages / loupe::RENDER_FILE, "legacy");
    write(packages / renderer(OWN_COMMIT), "previous");
    write(packages / renderer("notes"), "unrelated");
    const loupe::update::Copy copy = copy_of(loupe::Channel::Releases, exe, config);
    const std::string layout = bin.empty() ? " beside its samples" : " in " + bin;
    bool ok = check(staged_offer(copy, name, archive), "staged for the swap" + layout);

    ok &= check(loupe::run_logged({loupe::utf8(exe), "--swap", loupe::utf8(config)}, dir / "swap.log"),
                "the running copy" + layout + " swaps itself (" + loupe::utf8(dir / "swap.log") + ")");
    const fs::path aside = fs::path(exe) += ".old";
    ok &= check(loupe::read_text(exe) == NEW_EXE, "the new build is in its place");
    ok &= check(fs::exists(aside), "the old one is set aside");
    ok &= check(loupe::read_text(root / "scenes" / "a.apak") == "new" && fs::exists(root / "scenes" / "b.apak"),
                "the other files are the archive's, in the copy's root folder");

    loupe::update::Copy swapped = copy;
    swapped.id.commit = NEW_COMMIT;
    swapped.id.autana_commit = NEW_COMMIT;
    const std::optional<std::string> settled = loupe::update::settle(swapped);
    ok &= check(settled && *settled == std::string("Updated to ") + OWN_VERSION + " (" + NEW_COMMIT + ")",
                "the next start says it was updated: " + settled.value_or("nothing"));
    ok &= check(!fs::exists(aside), "and removes the old one");
    ok &= check(loupe::read_text(packages / renderer(NEW_COMMIT)) == "new renderer", "the renderer was installed");
    // Both archive layouts swap, but only the native one is searched at startup.
#if defined(_WIN32)
    const bool native = bin.empty();
#else
    const bool native = !bin.empty();
#endif
    if (native) {
        ok &= check(!fs::exists(packages / loupe::RENDER_FILE) && !fs::exists(packages / renderer(OWN_COMMIT))
                        && fs::exists(packages / renderer("notes")),
                    "only obsolete bundled renderers are retired");
    }
    ok &= check(!loupe::update::settle(swapped), "once");
    return ok;
}

// A stage applies only while it is newer than the running copy on the channel
// it follows now; anything else clears it, and so does a check that finds
// nothing newer.
bool
check_stale(const fs::path& out, const std::string& name, const fs::path& archive) {
    const fs::path config = out / "stale";
    FakeGitHub github;
    write(config / "new.json", release_json("v9.9.9", name, loupe::update::sha256_file(archive)));
    write(config / "old.json", release_json("v0.0.1", name, loupe::update::sha256_file(archive)));
    github.answers = {{"/" + name, archive}, {"/releases/latest", config / "new.json"}};
    const loupe::update::Copy copy = copy_of(loupe::Channel::Releases, out / "stale" / "loupe", config);
    loupe::update::Copy updated = copy;
    updated.id.version = "9.9.9";
    std::string why;
    bool ok = true;
    // `copy` and `follow` find the stage that `check(copy, Releases)` makes not newer, so clear it.
    const auto cleared = [&](const loupe::update::Copy& running, Follow follow, const std::string& what) {
        ok &= check(loupe::update::check(copy, Follow::Releases, github.fetch()).starts_with("staged"),
                    "staged 9.9.9 for " + what);
        const bool applied = loupe::update::apply_staged(running, follow, &why);
        ok &= check(!applied && why.find("cleared") != std::string::npos, what + " does not apply it: " + why);
        ok &= check(!loupe::update::apply_staged(copy, Follow::Releases, &why) && why.empty(), "and it is gone");
    };
    cleared(updated, Follow::Releases, "a copy already at 9.9.9");
    cleared(copy, Follow::Main, "a copy that follows main now");
    ok &= check(loupe::update::check(copy, Follow::Releases, github.fetch()).starts_with("staged"), "staged again");
    github.answers.back().second = config / "old.json";
    const std::string said = loupe::update::check(copy, Follow::Releases, github.fetch());
    ok &= check(said.starts_with("up to date") && !loupe::update::apply_staged(copy, Follow::Releases, &why)
                    && why.empty(),
                "a check that finds nothing newer clears the stage: " + said);
    return ok;
}

// A swap that cannot write one of its files leaves the copy as it was: here
// the archive has a file inside zblock/, where the copy has a file zblock,
// and its other files, sorted first, are put back.
bool
check_rollback(const fs::path& out, const std::string& name) {
    const fs::path dir = out / "rollback";
    const fs::path top = dir / "archive" / "loupe-9.9.9";
    write(top / loupe::exe_path().filename(), NEW_EXE);
    write(top / "LICENSE", "new");
    write(top / "packages" / renderer(NEW_COMMIT), "new renderer");
    write(top / "zblock" / "inner", "new");
    write(top / "zzlast", "new last");
    const fs::path archive = dir / name;
    bool ok = check(pack(dir / "archive", "loupe-9.9.9", archive), "the blocked archive is made");
    const fs::path root = dir / "copy";
    const fs::path exe = root / loupe::exe_path().filename();
    write(exe, "old exe");
    write(root / "LICENSE", "old");
    write(root / "packages" / renderer(OWN_COMMIT), "working renderer");
    write(root / "zzlast", "current");
    write(root / "zzlast.old", "stale");
    write(root / "zblock", "old");
    const loupe::update::Copy copy = copy_of(loupe::Channel::Releases, exe, dir / "config");
    ok &= check(staged_offer(copy, name, archive), "staged");
    std::string why;
    const bool applied = loupe::update::apply_staged(copy, Follow::Releases, &why);
    ok &= check(!applied && !why.empty(), "the swap fails: " + why);
    ok &= check(!fs::exists(root / "packages" / renderer(NEW_COMMIT))
                    && loupe::read_text(root / "packages" / renderer(OWN_COMMIT)) == "working renderer"
                    && loupe::read_text(root / "zzlast") == "current",
                "rollback drops the new renderer and never restores a stale backup");
    ok &= check(loupe::read_text(exe) == "old exe" && loupe::read_text(root / "LICENSE") == "old"
                    && loupe::read_text(root / "zblock") == "old",
                "every file is as it was");
    std::error_code error;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(root, error)) {
        ok &= check(entry.path().extension() != ".old", "nothing is left aside: " + loupe::utf8(entry.path()));
    }
    const bool again = loupe::update::apply_staged(copy, Follow::Releases, &why);
    ok &= check(!again && (why.starts_with("Not replaced: ") || why.starts_with("The last update did not finish\n")),
                "the stage is kept for the next restart: " + why);
    return ok;
}

// A file run as verified starts while held, and while held no one can write,
// rename or delete it (on Windows); a wrong digest runs nothing.
bool
check_held(const fs::path& out) {
    const fs::path dir = out / "held";
    const fs::path file = dir / loupe::exe_path().filename();
    const fs::path touched = dir / "touched";
    fs::create_directories(dir);
    fs::copy_file(loupe::exe_path(), file);
    const std::string digest = loupe::update::sha256_file(file);
    bool ok = true;
    bool ran = false;
    ok &= check(!loupe::update::run_verified(file, std::string(64, '0'), [&ran] { return ran = true; }) && !ran,
                "a wrong digest runs nothing");
    const bool started = loupe::update::run_verified(file, digest, [&] {
#if defined(_WIN32)
        std::error_code error;
        ok &= check(!std::ofstream(file, std::ios::binary | std::ios::app).is_open(), "no one can write it");
        fs::rename(file, fs::path(file) += ".moved", error);
        ok &= check(error.operator bool(), "or rename it");
        ok &= check(!fs::remove(file, error), "or delete it");
#endif
        return loupe::start_unwaited(file, {"--touch", loupe::utf8(touched)});
    });
    ok &= check(started, "the held file starts");
    const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(10);
    while (!fs::exists(touched) && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(std::chrono::milliseconds(50));
    }
    ok &= check(fs::exists(touched), "and runs");
    return ok;
}

// A stage applies only on the build that staged it: a newer one put in by
// hand meanwhile closes without going back to it.
bool
check_staged_by(const fs::path& out, const std::string& name, const fs::path& archive) {
    const fs::path config = out / "staged_by";
    const loupe::update::Copy copy = copy_of(loupe::Channel::Releases, out / "staged_by" / "loupe", config);
    bool ok = check(staged_offer(copy, name, archive), "staged");
    loupe::update::Copy by_hand = copy;
    by_hand.id.version = "0.2.0";
    by_hand.id.commit = NEW_COMMIT;
    std::string why;
    const bool applied = loupe::update::apply_staged(by_hand, Follow::Releases, &why);
    ok &= check(!applied && why.find("cleared") != std::string::npos,
                "a build put in by hand does not apply what another staged: " + why);
    ok &= check(!loupe::update::apply_staged(copy, Follow::Releases, &why) && why.empty(), "and it is gone");
    return ok;
}

// Two copies, installed in two folders, sharing one settings folder: one's
// check, up to date, leaves the other's staged build, which still applies.
bool
check_two_copies(const fs::path& out, const std::string& name, const fs::path& archive) {
    const fs::path config = out / "two_copies" / "config";
    const loupe::update::Copy older = copy_of(loupe::Channel::Releases, out / "two_copies" / "a" / "loupe", config);
    loupe::update::Copy current = copy_of(loupe::Channel::Releases, out / "two_copies" / "b" / "loupe", config);
    current.id.version = "9.9.9";
    bool ok = check(staged_offer(older, name, archive), "the older copy stages the release");
    FakeGitHub github;
    github.answers = {{"/" + name, archive}, {"/releases/latest", config / "offer.json"}};
    const std::string said = loupe::update::check(current, Follow::Releases, github.fetch());
    ok &= check(said.starts_with("up to date"), "the other copy, at that release, is up to date: " + said);
    ok &= check(loupe::update::staged(older, Follow::Releases).has_value(),
                "the older copy's staged build is still there, ready");
    std::string why;
    ok &= check(!loupe::update::apply_staged(current, Follow::Releases, &why) && why.empty()
                    && loupe::update::staged(older, Follow::Releases).has_value(),
                "the other copy has nothing staged, and clears nothing: " + why);
#if defined(_WIN32)
    const loupe::update::Copy spelled = copy_of(loupe::Channel::Releases, out / "two_copies" / "A" / "LOUPE", config);
    ok &= check(loupe::update::staged(spelled, Follow::Releases).has_value(),
                "the older copy's folder spelled in capitals is the same copy, its build staged");
#endif
    return ok;
}

// A build from before the staging folders were one per copy kept an update's
// applied.txt in <config>/update/ itself: the copy it updated says so (a
// portable one set aside beside it or named in the journal, or the installed
// one, its setup still staged) and clears what that build left there; another
// copy leaves it.
bool
check_shared_folder_settled(const fs::path& out) {
    const fs::path dir = out / "shared_folder";
    const fs::path config = dir / "config";
    const fs::path shared = config / "update";
    const auto leave = [&](const std::string& commit) {
        write(shared / "applied.txt", commit + "\n");
        write(shared / "release.json", "{}");
        write(shared / "staged" / "loupe.zip", "a build no copy applied");
    };
    const auto settled = [&](const loupe::update::Copy& copy, const std::string& how) {
        const std::optional<std::string> said = loupe::update::settle(copy);
        return check(said && said->starts_with("Updated to") && !fs::exists(shared / "applied.txt")
                         && !fs::exists(shared / "release.json") && !fs::exists(shared / "staged"),
                     how + ", and clears what that build left: " + said.value_or("nothing"));
    };
    leave(NEW_COMMIT);
    const loupe::update::Copy other = copy_of(loupe::Channel::Releases, dir / "b" / "loupe", config);
    bool ok = check(!loupe::update::settle(other).has_value() && fs::exists(shared / "applied.txt"),
                    "a copy that was not updated leaves it");
    const fs::path others_folder = shared / loupe::folder_tag(other.exe.parent_path());
    write(others_folder / "release.json", "{}");

    const loupe::update::Copy portable = copy_of(loupe::Channel::Releases, dir / "a" / "loupe", config);
    write(fs::path(portable.exe) += ".old", "the build before");
    ok &= settled(portable, "the portable copy set aside says so");
    ok &= check(!fs::exists(fs::path(portable.exe) += ".old") && fs::exists(others_folder / "release.json"),
                "its own aside goes, another copy's folder stays");

    leave(NEW_COMMIT);
    write(
        shared / "swap.json",
        nlohmann::json{{"files", {{{"target", loupe::utf8(portable.exe)}, {"had_one", true}}}}, {"done", true}}.dump());
    ok &= settled(portable, "the portable copy the journal names says so");

    // A portable copy's record, a portable download beside it: the installed
    // copy, which has a setup of its own where there is one, leaves it.
    loupe::update::Copy installed = copy_of(loupe::Channel::Releases, dir / "c" / "loupe", config);
    installed.id.installed = true;
    leave(NEW_COMMIT);
    if (loupe::update::asset_suffix(installed) != loupe::update::asset_suffix(portable)) {
        write(shared / "staged" / ("loupe-9.9.9" + std::string(loupe::update::asset_suffix(portable))), "its zip");
    }
    ok &= check(!loupe::update::settle(installed).has_value() && fs::exists(shared / "applied.txt"),
                "the installed copy leaves a portable copy's record");

    leave(NEW_COMMIT);
    write(shared / "staged" / ("loupe-9.9.9" + std::string(loupe::update::asset_suffix(installed))), "its setup");
    ok &= settled(installed, "the installed copy, its setup still staged, says so");
    return ok;
}

// A nonempty directory makes removal fail on every platform, as a loaded DLL does on Windows.
bool
check_locked_backup(const fs::path& out, const std::string& name, const fs::path& archive, bool restart) {
    const auto root = out / (restart ? "locked" : "retry");
    const auto copy = copy_of(loupe::Channel::Releases, root / loupe::exe_path().filename(), root / "config");
    const auto journal = copy.config / "update" / loupe::folder_tag(root) / "swap.json";
    const auto file = packages_in(root) / renderer(OWN_COMMIT);
    const auto backup = fs::path(file) += ".old";
    write(copy.exe, "running");
    write(file, "current");
    write(backup / "lock", "loaded");
    write(journal,
          nlohmann::json{{"files", {{{"target", loupe::utf8(file)}, {"had_one", true}}}}, {"done", true}}.dump());
    (void)loupe::update::settle(copy);
    bool ok = check(fs::exists(journal), "a locked backup keeps its completed journal");
    std::string why;
    ok &= check(staged_offer(copy, name, archive) && !loupe::update::apply_staged(copy, Follow::Releases, &why)
                    && fs::exists(journal) && loupe::read_text(file) == "current",
                "a later update cannot roll a locked backup over the current file");
    fs::remove(backup / "lock");
    if (restart) {
        (void)loupe::update::settle(copy);
        return check(!fs::exists(backup) && !fs::exists(journal), "the next start finishes cleanup") && ok;
    }
    why.clear();
    const bool applied = loupe::update::apply_staged(copy, Follow::Releases, &why);
    return check(applied && !fs::exists(backup) && !fs::exists(journal) && loupe::read_text(copy.exe) == NEW_EXE,
                 "after unlock the same session finishes cleanup and updates without a restart: " + why)
           && ok;
}

// A swap killed part way: the next start puts every file back. The archive's
// last file is big, so the swap is still copying it when it is killed.
bool
check_crash(const fs::path& out, const std::string& name) {
    const fs::path dir = out / "crash";
    const fs::path top = dir / "archive" / "loupe-9.9.9";
    const fs::path exe_name = loupe::exe_path().filename();
    write(top / exe_name, NEW_EXE);
    write(top / "LICENSE", "new");
    {
        constexpr size_t MIB = size_t{1} << 20;
        constexpr int BIG_MIB = 1024;
        std::ofstream big(top / "zz_big", std::ios::binary);
        const std::string chunk(MIB, 'x');
        for (int i = 0; i < BIG_MIB; i++) {
            big << chunk;
        }
    }
    const fs::path archive = dir / name;
    bool ok = check(pack(dir / "archive", "loupe-9.9.9", archive), "the big archive is made");
    fs::remove_all(dir / "archive");
    const fs::path root = dir / "copy";
    const fs::path exe = root / exe_name;
    write(exe, "old exe");
    write(root / "LICENSE", "old");
    const fs::path config = dir / "config";
    const loupe::update::Copy copy = copy_of(loupe::Channel::Releases, exe, config);
    ok &= check(staged_offer(copy, name, archive), "staged");

    std::stop_source stop;
    bool finished = false;
    std::jthread swap([&] {
        finished = loupe::run_logged({loupe::utf8(loupe::exe_path()), "--apply", loupe::utf8(config), loupe::utf8(exe)},
                                     dir / "apply.log", stop.get_token());
    });
    const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(120);
    while (!fs::exists(root / "zz_big") && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    stop.request_stop();
    swap.join();
    ok &= check(!finished && loupe::read_text(exe) == NEW_EXE, "the swap is killed part way, the new build in place");

    (void)loupe::update::settle(copy);
    ok &= check(loupe::read_text(exe) == "old exe" && loupe::read_text(root / "LICENSE") == "old"
                    && !fs::exists(root / "zz_big"),
                "the next start puts every file back");
    std::error_code error;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(root, error)) {
        ok &= check(entry.path().filename() == exe_name || entry.path().filename() == "LICENSE",
                    "and leaves nothing else: " + loupe::utf8(entry.path()));
    }
    fs::remove_all(dir, error);
    return ok;
}

#if defined(_WIN32)
// The setup a check staged runs from a new folder of its own, nothing beside it.
bool
check_setup_folder(const fs::path& out) {
    const fs::path dir = out / "setup";
    loupe::update::Copy copy = copy_of(loupe::Channel::Releases, dir / "loupe" / "loupe.exe", dir / "config");
    copy.id.installed = true;
    const std::string name = "loupe-9.9.9" + std::string(loupe::update::asset_suffix(copy));
    const fs::path setup = dir / name;
    fs::create_directories(dir);
    fs::copy_file(loupe::exe_path(), setup);
    bool ok = check(staged_offer(copy, name, setup), "staged");
    const fs::path ran = dir / "ran.txt";
    _putenv_s(SETUP_OUT, loupe::utf8(ran).c_str());
    std::string why;
    ok &= check(loupe::update::apply_staged(copy, Follow::Releases, &why), "the setup starts: " + why);
    const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(10);
    while (!fs::exists(ran) && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(std::chrono::milliseconds(50));
    }
    const fs::path folder = loupe::from_utf8(loupe::read_text(ran)).parent_path();
    std::error_code error;
    const auto beside = std::distance(fs::directory_iterator(folder, error), fs::directory_iterator());
    ok &= check(!folder.empty() && !fs::equivalent(folder, dir / "config" / "update" / "staged", error) && beside == 1,
                "from a folder of its own, nothing beside it: " + loupe::utf8(folder));
    return ok;
}
#endif

// Whether `done` holds within ten seconds, asked every few milliseconds.
bool
eventually(const std::function<bool()>& done) {
    const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(10);
    while (!done()) {
        if (std::chrono::steady_clock::now() >= deadline) {
            return false;
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(5));
    }
    return true;
}

// FakeGitHub's answers, each request held until the test lets that many
// through, or the check is stopped; counted from any thread.
struct GatedGitHub : FakeGitHub {
    std::atomic<int> arrived = 0;
    std::atomic<int> allowed = INT32_MAX;

    loupe::update::MakeFetch
    make_fetch() {
        return [this](const std::stop_token& stop) -> loupe::update::Fetch {
            return
                [this, stop](const std::string& url, const std::string& accept, const fs::path& out, std::string* why) {
                    const int ordinal = ++arrived;
                    while (allowed < ordinal && !stop.stop_requested()) {
                        std::this_thread::sleep_for(std::chrono::milliseconds(1));
                    }
                    if (stop.stop_requested()) {
                        *why = "stopped";
                        return false;
                    }
                    return fetch()(url, accept, out, why);
                };
        };
    }
};

// The starts an Updater asked for, made by none.
struct Launches {
    std::vector<fs::path> started;

    loupe::update::Launch
    launch() {
        return [this](const fs::path& program, const std::vector<std::string>&) {
            started.push_back(program);
            return true;
        };
    }
};

// Whether `updater` is between checks.
bool
settled(const loupe::update::Updater& updater) {
    const State state = updater.status().state;
    return state != State::Checking && state != State::Downloading;
}

std::string
said(const loupe::update::Status& status) {
    return std::format("state {} '{}' '{}' '{}'", static_cast<int>(status.state), status.version, status.commit,
                       status.why);
}

// A local build, or a copy that follows Off, is Off and asks nothing.
bool
check_updater_off(const fs::path& out) {
    GatedGitHub github;
    Launches launches;
    bool ok = true;
    {
        loupe::update::Updater local(copy_of(loupe::Channel::None, out / "off" / "loupe", out / "off"),
                                     github.make_fetch(), launches.launch());
        local.check();
        ok &= check(local.status().state == State::Off, "a local build is Off");
    }
    const loupe::update::Copy main = copy_of(loupe::Channel::Main, out / "off" / "loupe", out / "off");
    ok &= check(loupe::update::set_follow(main, Follow::Off), "set to Off");
    loupe::update::Updater off(main, github.make_fetch(), launches.launch());
    off.check();
    ok &=
        check(off.status().state == State::Off && github.arrived == 0, "a copy that follows Off is Off, asks nothing");
    std::string why;
    ok &= check(!off.restart(&why) && launches.started.empty(), "and restarts into nothing: " + why);
    return ok;
}

// A check passes through Checking and Downloading to Ready, one at a time;
// Check now while it runs asks nothing more; nothing newer is up to date and
// a refused request is Failed with GitHub's reason.
bool
check_updater_states(const fs::path& out, const std::string& name, const fs::path& archive) {
    const fs::path config = out / "states";
    auto release = parsed(release_json("v9.9.9", name, loupe::update::sha256_file(archive)));
    release["assets"][0]["size"] = fs::file_size(archive);
    write(config / "new.json", release.dump());
    write(config / "old.json", release_json("v0.0.1", name, loupe::update::sha256_file(archive)));
    GatedGitHub github;
    github.answers = {{"/" + name, archive}, {"/releases/latest", config / "new.json"}};
    github.allowed = 0;
    Launches launches;
    const loupe::update::Copy copy = copy_of(loupe::Channel::Releases, config / "loupe", config);
    loupe::update::Updater updater(copy, github.make_fetch(), launches.launch());
    bool ok = check(updater.status().state == State::Idle, "nothing checked is Idle: " + said(updater.status()));

    updater.check();
    ok &= check(eventually([&] { return github.arrived == 1; }) && updater.status().state == State::Checking,
                "asking is Checking: " + said(updater.status()));
    updater.check();
    github.allowed = 1;
    ok &= check(eventually([&] { return github.arrived == 2; }) && updater.status().state == State::Downloading
                    && updater.status().version == "9.9.9",
                "Check now meanwhile asks nothing more; the download is Downloading 9.9.9: " + said(updater.status()));
    const auto part = config / "update" / loupe::folder_tag(config) / "download.part";
    write(part, "one");
    const auto first = updater.status().fraction;
    write(part, "one more");
    const auto next = updater.status().fraction;
    ok &= check(first && next && *first > 0 && *first < *next && *next < 1, "download bytes advance the bar");
    fs::remove(part);
    github.allowed = 2;
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready
                    && updater.status().version == "9.9.9" && github.arrived == 2 && !updater.status().fraction,
                "the staged build is Ready 9.9.9: " + said(updater.status()));

    github.allowed = INT32_MAX;
    github.answers.back().second = config / "old.json";
    updater.check();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::UpToDate
                    && updater.status().version == "0.0.1",
                "nothing newer is UpToDate, saying what is offered: " + said(updater.status()));

    github.answers.pop_back();
    updater.check();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Failed
                    && updater.status().why.find("404") != std::string::npos,
                "a refused request is Failed with its reason: " + said(updater.status()));
    return ok;
}

// The main build's offer is Ready with its commit, and a build staged in an
// earlier run is Ready from the start, until another channel is followed.
bool
check_updater_staged(const fs::path& out, const std::string& name, const fs::path& archive) {
    const fs::path config = out / "staged_before";
    write(config / "main.json", release_json("v9.9.9", name, loupe::update::sha256_file(archive)));
    write(config / "commit.txt", std::string(NEW_COMMIT) + "0123456789012345678901234567890\n");
    GatedGitHub github;
    github.answers = {{"/" + name, archive},
                      {"/releases/tags/main-build", config / "main.json"},
                      {"/commits/v9.9.9", config / "commit.txt"}};
    Launches launches;
    const loupe::update::Copy copy = copy_of(loupe::Channel::Main, config / "loupe", config);
    bool ok = true;
    {
        loupe::update::Updater updater(copy, github.make_fetch(), launches.launch());
        updater.check();
        ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready
                        && updater.status().commit == NEW_COMMIT,
                    "the main build is Ready with its commit: " + said(updater.status()));
    }
    const int asked = github.arrived;
    const loupe::update::Updater next(copy, github.make_fetch(), launches.launch());
    ok &= check(next.status().state == State::Ready && next.status().commit == NEW_COMMIT && github.arrived == asked,
                "the next start shows it Ready, asking nothing: " + said(next.status()));
    ok &= check(loupe::update::set_follow(copy, Follow::Releases), "set to releases");
    const loupe::update::Updater other(copy, github.make_fetch(), launches.launch());
    ok &= check(other.status().state == State::Idle, "but not on another channel: " + said(other.status()));
    return ok;
}

// A portable copy in `dir`, its executable "old exe", and a GitHub whose
// latest release and main build, 9.9.9 of `bbbbbbbbb...`, offer `archive` as `name`.
struct TestCopy {
    fs::path exe, config;
    GatedGitHub github;
    Launches launches;
    loupe::update::Copy copy;

    TestCopy(const fs::path& dir, const std::string& name, const fs::path& archive)
        : exe(dir / "copy" / loupe::exe_path().filename()), config(dir / "config"),
          copy(copy_of(loupe::Channel::Releases, exe, config)) {
        write(exe, "old exe");
        write(config / "new.json", release_json("v9.9.9", name, loupe::update::sha256_file(archive)));
        write(config / "commit.txt", std::string(NEW_COMMIT) + "0123456789012345678901234567890\n");
        github.answers = {{"/" + name, archive},
                          {"/releases/latest", config / "new.json"},
                          {"/releases/tags/main-build", config / "new.json"},
                          {"/commits/v9.9.9", config / "commit.txt"}};
    }
};

// Restart to update with nothing staged fails and starts nothing; with a
// build staged, the portable copy is swapped and its new executable started, once.
bool
check_updater_restart(const fs::path& out, const std::string& name, const fs::path& archive) {
    TestCopy portable(out / "restart", name, archive);
    loupe::update::Updater updater(portable.copy, portable.github.make_fetch(), portable.launches.launch());
    std::string why;
    bool ok = check(!updater.restart(&why) && !why.empty() && updater.status().state == State::Failed
                        && portable.launches.started.empty(),
                    "nothing staged: Failed, nothing started: " + why);
    const std::optional<std::string> said_next = loupe::update::settle(portable.copy);
    ok &= check(said_next && said_next->find(why) != std::string::npos && !loupe::update::settle(portable.copy),
                "the next start says, once, that it did not go in: " + said_next.value_or("nothing"));
    updater.check();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready,
                "staged: " + said(updater.status()));
    ok &= check(updater.restart(&why), "Restart to update swaps it in: " + why);
    ok &= check(loupe::read_text(portable.exe) == NEW_EXE, "the new build is in its place");
    ok &= check(portable.launches.started.size() == 1 && portable.launches.started[0] == portable.exe,
                "and started, once");
    return ok;
}

// An installed TestCopy in `dir`, whose setup GitHub offers.
std::unique_ptr<TestCopy>
installed_copy(const fs::path& dir, const fs::path& archive) {
    loupe::update::Copy kind = copy_of(loupe::Channel::Releases, {}, {});
    kind.id.installed = true;
    auto installed =
        std::make_unique<TestCopy>(dir, "loupe-9.9.9" + std::string(loupe::update::asset_suffix(kind)), archive);
    installed->copy.id.installed = true;
    return installed;
}

// Whether a check by `updater` stages the build offered.
bool
stages(loupe::update::Updater& updater) {
    updater.check();
    return check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready,
                 "staged: " + said(updater.status()));
}

// An installed copy's setup that does not start (Windows' permission
// refused) keeps the build staged, still Ready.
bool
check_setup_refused(const fs::path& out, const fs::path& archive) {
    const auto installed = installed_copy(out / "refused", archive);
    const loupe::update::Launch refuse = [](const fs::path&, const std::vector<std::string>&) { return false; };
    loupe::update::Updater updater(installed->copy, installed->github.make_fetch(), refuse);
    bool ok = stages(updater);
    std::string why;
    ok &= check(!updater.restart(&why) && why.find("did not start") != std::string::npos,
                "the setup does not start: " + why);
    ok &= check(loupe::update::staged(installed->copy, Follow::Releases).has_value(), "and the build stays staged");
    return ok;
}

// Cancel ends a download under way: nothing is staged or left of it, About
// says so, and Check now downloads again.
bool
check_updater_cancel(const fs::path& out, const std::string& name, const fs::path& archive) {
    TestCopy portable(out / "cancel", name, archive);
    GatedGitHub& github = portable.github;
    github.allowed = 1;
    loupe::update::Updater updater(portable.copy, github.make_fetch(), portable.launches.launch());
    updater.check();
    bool ok = check(eventually([&] { return github.arrived == 2; }) && updater.status().state == State::Downloading,
                    "a download is held: " + said(updater.status()));
    const fs::path part = portable.config / "update" / loupe::folder_tag(portable.exe.parent_path()) / "download.part";
    write(part, "one");
    updater.cancel();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Cancelled,
                "Cancel ends it, and is no failure: " + said(updater.status()));
    ok &= check(!fs::exists(part) && !loupe::update::staged(portable.copy, Follow::Releases), "nothing is kept of it");
    github.allowed = INT32_MAX;
    updater.check();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready,
                "Check now downloads it again: " + said(updater.status()));
    return ok;
}

// A setup that started but left this copy as it was, as one that finds a
// second Loupe window open does: the next start says so, once.
bool
check_setup_left_out(const fs::path& out, const fs::path& archive) {
    const auto installed = installed_copy(out / "left_out", archive);
    loupe::update::Updater updater(installed->copy, installed->github.make_fetch(), installed->launches.launch());
    bool ok = stages(updater);
    std::string why;
    ok &= check(updater.restart(&why) && installed->launches.started.size() == 1, "the setup starts: " + why);
    const std::optional<std::string> said_next = loupe::update::settle(installed->copy);
    ok &= check(said_next && said_next->starts_with("The last update did not go in")
                    && !loupe::update::settle(installed->copy),
                "the next start of the same build says, once, that it did not go in: " + said_next.value_or("nothing"));
    return ok;
}

// The stops a check depends on: another channel followed mid-check stops it
// and checks the new one; an Updater going away mid-check returns (this hangs
// without the stop); Restart to update mid-check stops it, then applies.
bool
check_updater_stops(const fs::path& out, const std::string& name, const fs::path& archive) {
    TestCopy portable(out / "stops", name, archive);
    GatedGitHub& github = portable.github;
    github.allowed = 0;
    bool ok = true;
    {
        loupe::update::Updater updater(portable.copy, github.make_fetch(), portable.launches.launch());
        updater.check();
        ok &= check(eventually([&] { return github.arrived == 1; }), "a check of releases is held");
        ok &= check(updater.set_follow(Follow::Main) && updater.status().state == State::Checking
                        && updater.follow() == Follow::Main,
                    "following main stops it and checks main: " + said(updater.status()));
        github.allowed = INT32_MAX;
        ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready
                        && updater.status().commit == NEW_COMMIT,
                    "main's build is Ready: " + said(updater.status()));
        ok &= check(loupe::update::follow(portable.copy) == Follow::Main, "and the setting is saved");
        ok &= check(loupe::update::set_follow(portable.copy, Follow::Releases), "set back to releases");
    }
    {
        github.allowed = github.arrived.load();
        loupe::update::Updater updater(portable.copy, github.make_fetch(), portable.launches.launch());
        const int before = github.arrived;
        updater.check();
        ok &= check(eventually([&] { return github.arrived == before + 1; }), "a check is held");
    }
    ok &= check(true, "an Updater going away mid-check returns");

    github.allowed = INT32_MAX;
    loupe::update::Updater updater(portable.copy, github.make_fetch(), portable.launches.launch());
    updater.check();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready,
                "staged: " + said(updater.status()));
    github.allowed = github.arrived.load();
    const int before = github.arrived;
    updater.check();
    ok &= check(eventually([&] { return github.arrived == before + 1; }), "a check again, held");
    updater.cancel();
    ok &= check(eventually([&] { return settled(updater); }) && updater.status().state == State::Ready,
                "Cancel ends it, the build staged before still Ready: " + said(updater.status()));
    updater.check();
    ok &= check(eventually([&] { return github.arrived == before + 2; }), "and once more, held");
    std::string why;
    ok &= check(updater.restart(&why) && loupe::headline(updater.status().why) == "stopped",
                "Restart to update stops it first: " + said(updater.status()));
    ok &= check(loupe::read_text(portable.exe) == NEW_EXE && portable.launches.started.size() == 1,
                "then applies: " + why);
    return ok;
}

// The child: this process, a staged copy's running executable, swaps itself.
int
swap_self(const fs::path& config) {
    std::string why;
    const bool swapped = loupe::update::apply_staged(copy_of(loupe::Channel::Releases, loupe::exe_path(), config),
                                                     Follow::Releases, &why);
    std::fprintf(stderr, "%s --swap: %s\n", TEST, swapped ? "swapped" : why.c_str());
    return swapped ? 0 : 1;
}

// A child that swaps `exe`, a copy with its staged update in `config`.
int
apply_to(const fs::path& exe, const fs::path& config) {
    std::string why;
    return loupe::update::apply_staged(copy_of(loupe::Channel::Releases, exe, config), Follow::Releases, &why) ? 0 : 1;
}

// A child that downloads `url` to `file`, and prints why when it does not.
int
fetch_to(const fs::path& file, const std::string& url, int stalled_s) {
    std::string why;
    const bool got = loupe::update::curl(fs::path(file) += ".log", {}, stalled_s)(url, "*/*", file, &why);
    std::puts(why.c_str());
    return got ? 0 : 1;
}

// The test as main() runs it, whatever it was run as.
int
run(int argc, char** argv) {
    if (argc == 3 && std::string(argv[1]) == "--swap") {
        return swap_self(loupe::from_utf8(argv[2]));
    }
    if (argc == 4 && std::string(argv[1]) == "--apply") {
        return apply_to(loupe::from_utf8(argv[3]), loupe::from_utf8(argv[2]));
    }
    if (argc == 3 && std::string(argv[1]) == "/S" && std::string(argv[2]) == "/relaunch") {
        const char* ran = std::getenv(SETUP_OUT);
        write(loupe::from_utf8(ran != nullptr ? ran : ""), loupe::utf8(loupe::exe_path()));
        return 0;
    }
    if (argc == 5 && std::string(argv[1]) == "--fetch") {
        return fetch_to(loupe::from_utf8(argv[3]), argv[2], std::atoi(argv[4]));
    }
    if (argc == 3 && std::string(argv[1]) == "--touch") {
        write(loupe::from_utf8(argv[2]), "");
        return 0;
    }
    if (argc != 3) {
        std::fprintf(stderr, "usage: %s FIXTURES OUT_DIR\n", TEST);
        return 2;
    }
    const fs::path fixtures = loupe::from_utf8(argv[1]);
    const fs::path out = fs::absolute(loupe::from_utf8(argv[2]));
    fs::remove_all(out);

    const loupe::update::Copy kind = copy_of(loupe::Channel::Releases, {}, {});
    const std::string name = "loupe-9.9.9" + std::string(loupe::update::asset_suffix(kind));
    const fs::path archive = make_archive(name, out / "staging_archive", "");
    bool ok = !archive.empty();
    ok &= check_sha256(out);
    ok &= check_offers(fixtures);
    ok &= check_newer();
    ok &= check_setting(out);
    ok &= check_staging(out, name, archive);
    ok &= check_swap(out, name, "");
    ok &= check_swap(out, name, "bin");
    ok &= check_stale(out, name, archive);
    ok &= check_rollback(out, name);
    ok &= check_held(out);
    ok &= check_staged_by(out, name, archive);
    ok &= check_two_copies(out, name, archive);
    ok &= check_shared_folder_settled(out);
    ok &= check_locked_backup(out, name, archive, true);
    ok &= check_locked_backup(out, name, archive, false);
    ok &= check_crash(out, name);
    ok &= check_updater_off(out);
    ok &= check_updater_states(out, name, archive);
    ok &= check_updater_staged(out, name, archive);
    ok &= check_updater_restart(out, name, archive);
    ok &= check_updater_stops(out, name, archive);
    ok &= check_updater_cancel(out, name, archive);
    ok &= check_setup_refused(out, archive);
    ok &= check_setup_left_out(out, archive);
#if defined(_WIN32)
    ok &= check_setup_folder(out);
#endif
    return ok ? 0 : 1;
}

} // namespace

// An exception out of a check fails the test.
int
main(int argc, char** argv) {
    try {
        return run(argc, argv);
    } catch (const std::exception& error) {
        std::fprintf(stderr, "%s: FAILED by an exception: %s\n", TEST, error.what());
        return 1;
    }
}
