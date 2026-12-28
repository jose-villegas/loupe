// Files dropped on a project: each copied whole under its name; an .obj with
// its materials and their textures; a taken name numbered, or a set given a
// folder of its own; a folder copied with all in it; nothing written over; and
// how much of it is copied.
#include <algorithm>
#include <cstdint>
#include <filesystem>
#include <optional>
#include <stop_token>
#include <string>
#include <system_error>
#include <thread>
#include <vector>

#include "checks.hpp"
#include "paths.hpp"
#include "project/mesh_bake.hpp"
#include "project/take_in.hpp"

namespace fs = std::filesystem;
using loupe::project::CopyProgress;
using loupe::project::take_in;
using loupe::project::TakenIn;
using loupe::test::put;

namespace {

constexpr const char TEST[] = "take_in_test";
constexpr loupe::test::Checks check{TEST};

bool
gives(const TakenIn& taken, const fs::path& file) {
    return std::ranges::find(taken.files, file) != taken.files.end();
}

bool
holds(const fs::path& file, const std::string& text) {
    std::error_code error;
    return fs::is_regular_file(file, error) && loupe::test::read_file(file) == text;
}

std::string
said(const TakenIn& taken) {
    std::string all;
    for (const std::string& line : taken.left) {
        all += line + "; ";
    }
    return all;
}

// One file, and others of its name.
bool
single(const fs::path& from, const fs::path& into) {
    put(from / "a" / "wood.png", "one");
    put(from / "b" / "wood.png", "two");
    TakenIn taken = take_in({from / "a" / "wood.png"}, into);
    bool ok = check(taken.left.empty() && gives(taken, into / "wood.png") && holds(into / "wood.png", "one"),
                    "a file is copied under its name: " + said(taken));
    taken = take_in({from / "a" / "wood.png"}, into);
    ok &= check(taken.files.size() == 1 && gives(taken, into / "wood.png"), "the same file again is the one there");
    taken = take_in({from / "b" / "wood.png"}, into);
    ok &= check(taken.files.size() == 1 && taken.files[0] != into / "wood.png" && holds(taken.files[0], "two")
                    && holds(into / "wood.png", "one"),
                "another of its name is numbered, and the first is kept");
    taken = take_in({into / "wood.png"}, into);
    ok &= check(taken.left.empty() && gives(taken, into / "wood.png"), "a file of the folder itself stays");
    return ok;
}

// An .obj and what it is drawn with, once each, however it was dropped.
bool
materials(const fs::path& from, const fs::path& into) {
    const std::string text = "usemtl oak\n";
    put(from / "chair.obj", text);
    put(from / "chair.mtl", "newmtl oak\nmap_Kd textures\\oak.png\nmap_d gone.png\n");
    put(from / "textures" / "oak.png", "oak");
    TakenIn taken = take_in({from / "chair.mtl", from / "chair.obj"}, into);
    bool ok = check(taken.files.size() == 3 && holds(into / "chair.obj", text)
                        && holds(into / "textures" / "oak.png", "oak") && fs::exists(into / "chair.mtl"),
                    "an .obj brings its materials and their textures, each once");
    ok &= check(!taken.files.empty() && taken.files.back() == into / "chair.obj", "itself last");
    ok &= check(taken.left.size() == 1 && taken.left[0].find("gone.png") != std::string::npos,
                "a texture that is not there is said: " + said(taken));
    put(from / "other" / "chair.obj", text + "# another\n");
    put(from / "other" / "chair.mtl", "newmtl oak\n");
    taken = take_in({from / "other" / "chair.obj"}, into);
    ok &= check(taken.files.size() == 2 && taken.files.back().parent_path() != into
                    && taken.files.back().filename() == "chair.obj" && holds(into / "chair.obj", text),
                "another of its name has a folder of its own, its names as they were");
    put(from / "up" / "deep" / "lamp.obj", text);
    put(from / "up" / "deep" / "lamp.mtl", "newmtl oak\nmap_Kd ../glow.png\n");
    put(from / "up" / "glow.png", "glow");
    taken = take_in({from / "up" / "deep" / "lamp.obj"}, into);
    ok &=
        check(holds(into / "lamp.obj", text) && taken.left.size() == 1 && !fs::exists(into.parent_path() / "glow.png"),
              "a texture outside its folder is said, and nothing is written outside the project: " + said(taken));
    return ok;
}

bool
folders(const fs::path& from, const fs::path& into) {
    put(from / "kit" / "walls" / "brick.glb", "brick");
    put(from / "kit" / ".cache" / "x", "hidden");
    TakenIn taken = take_in({from / "kit"}, into);
    bool ok = check(taken.files.size() == 1 && gives(taken, into / "kit" / "walls" / "brick.glb")
                        && holds(into / "kit" / "walls" / "brick.glb", "brick") && !fs::exists(into / "kit" / ".cache"),
                    "a folder comes with all in it but what is hidden: " + said(taken));
    put(from / "kit" / "walls" / "brick.glb", "newer");
    taken = take_in({from / "kit"}, into);
    ok &= check(taken.files.size() == 1 && holds(into / "kit" / "walls" / "brick.glb", "brick"),
                "another of its name is put beside it");
    taken = take_in({into.parent_path()}, into);
    ok &= check(taken.files.empty() && taken.left.size() == 1, "a folder is not copied into itself: " + said(taken));
    taken = take_in({from / "nothing.glb", from / ".hidden.glb"}, into);
    ok &= check(taken.files.empty() && taken.left.size() == 2, "what is not there or hidden is said: " + said(taken));
    return ok;
}

// An import comes with its source, and a folder dropped beside what names its files is not made twice.
bool
together(const fs::path& from, const fs::path& into) {
    const std::string import = "[source]\npath = 'seat.glb'\n[output]\nname = 'seat'\n";
    put(into / "seat.glb", "the first seat");
    put(into / "seat.import.toml", import);
    put(from / "seat.glb", "another seat");
    put(from / "seat.import.toml", import + "# another\n");
    TakenIn taken = take_in({from / "seat.glb", from / "seat.import.toml"}, into);
    bool ok = check(taken.left.empty() && taken.files.size() == 2
                        && taken.files[0].parent_path() == taken.files[1].parent_path()
                        && taken.files[0].parent_path() != into && taken.files[1].filename() == "seat.import.toml"
                        && holds(into / "seat.glb", "the first seat") && holds(into / "seat.import.toml", import),
                    "an import stays with its own source: " + said(taken));
    put(from / "stool.obj", "usemtl oak\n");
    put(from / "stool.mtl", "newmtl oak\nmap_Kd grain/fine.png\nmap_d ../shared.png\n");
    put(from / "grain" / "fine.png", "fine");
    put(from.parent_path() / "shared.png", "shared");
    taken = take_in({from / "stool.obj", from / "grain", from.parent_path() / "shared.png"}, into);
    ok &= check(holds(into / "stool.obj", "usemtl oak\n") && holds(into / "grain" / "fine.png", "fine")
                    && !fs::exists(into / "grain (2)") && !fs::exists(into / "grain_2"),
                "a folder dropped with the .obj that names its files comes once: " + said(taken));
    ok &= check(holds(into / "shared.png", "shared"), "one the .obj could not bring is still taken on its own");
    const TakenIn twice = take_in({from / "stool.obj", from / "grain"}, into);
    ok &= check(gives(twice, into / "stool.obj") && gives(twice, into / "grain" / "fine.png")
                    && !fs::exists(into / "grain (2)") && !fs::exists(into / "grain_2"),
                "the same set again is the one there: " + said(twice));
    const TakenIn nowhere = take_in({from / "grain", from / "stool.obj"}, into / "gone");
    ok &= check(nowhere.files.empty() && nowhere.left.size() >= 2 && !fs::exists(into / "gone") && !fs::exists("copy"),
                "a folder that went is not made anew, and nothing is put elsewhere: " + said(nowhere));
    return ok;
}

// What of a folder is not copied is said. Links are made only where the system lets this user.
bool
left_out(const fs::path& from, const fs::path& into) {
    put(from / "set" / "one.glb", "one");
    put(from / "far" / "two.glb", "two");
    std::error_code error;
    fs::create_directory_symlink(from / "far", from / "set" / "far", error);
    if (error) {
        return true;
    }
    const TakenIn taken = take_in({from / "set"}, into);
    return check(holds(into / "set" / "one.glb", "one") && !fs::exists(into / "set" / "far") && taken.left.size() == 1,
                 "a link to a folder is not followed, which is said: " + said(taken));
}

// Whether a folder something is copied in is in `folder`.
bool
copying(const fs::path& folder) {
    std::error_code error;
    return std::ranges::any_of(fs::directory_iterator(folder, error), [](const fs::directory_entry& entry) {
        return loupe::utf8(entry.path().filename()).starts_with(loupe::project::MAKING);
    });
}

bool
stopped(const fs::path& from, const fs::path& into) {
    const std::stop_source stop;
    stop.request_stop();
    put(from / "late.glb", "late");
    TakenIn taken = take_in({from / "late.glb"}, into, stop.get_token());
    bool ok = check(taken.files.empty() && !fs::exists(into / "late.glb"), "one stopped takes nothing more");
    // Stopped once its copy has begun; its size, all zeros, is far more than is copied by then.
    constexpr std::uintmax_t LARGE = std::uintmax_t{1} << 30U;
    put(from / "large.glb", "");
    fs::resize_file(from / "large.glb", LARGE);
    std::stop_source midway;
    std::jthread watcher([&into, &midway](const std::stop_token& done) {
        while (!copying(into) && !done.stop_requested()) {
            std::this_thread::yield();
        }
        midway.request_stop();
    });
    taken = take_in({from / "large.glb"}, into, midway.get_token());
    watcher.request_stop();
    watcher.join();
    ok &= check(taken.files.empty() && taken.left.size() == 1 && taken.left[0].ends_with("stopped")
                    && !fs::exists(into / "large.glb") && !copying(into),
                "one stopped within a file leaves nothing of it: " + said(taken));
    fs::remove(from / "large.glb");
    return ok;
}

// The share copied, as another thread reads it: of everything dropped, never back, and whole at the end.
bool
shares(const fs::path& from, const fs::path& into) {
    constexpr std::uintmax_t LARGE = std::uintmax_t{1} << 26U;
    for (const fs::path& file : {from / "set" / "a.bin", from / "set" / "deep" / "b.bin", from / "c.bin"}) {
        put(file, "");
        fs::resize_file(file, LARGE);
    }
    CopyProgress progress;
    bool ok = check(!progress.fraction(), "no share before a drop's size is known");
    std::vector<float> seen;
    std::jthread reader([&progress, &seen](const std::stop_token& done) {
        while (!done.stop_requested()) {
            if (const std::optional<float> now = progress.fraction(); now && (seen.empty() || *now != seen.back())) {
                seen.push_back(*now);
            }
            std::this_thread::yield();
        }
    });
    TakenIn taken = take_in({from / "set", from / "c.bin"}, into, {}, &progress);
    reader.request_stop();
    reader.join();
    ok &= check(taken.files.size() == 3 && progress.fraction() == 1.0F, "all of it at the end: " + said(taken));
    ok &= check(seen.size() > 2 && std::ranges::is_sorted(seen) && seen.back() <= 1.0F
                    && std::ranges::any_of(seen, [](float share) { return share > 0 && share < 1; }),
                "and more and more of it before: " + std::to_string(seen.size()) + " shares");
    taken = take_in({from / "set"}, into, {}, &progress);
    ok &= check(taken.files.size() == 2 && progress.fraction() == 1.0F, "a folder there already is all there");
    fs::remove_all(from);
    fs::remove_all(into / "set");
    fs::remove(into / "c.bin");
    return ok;
}

} // namespace

int
main(int argc, char** argv) {
    const std::optional<fs::path> out = loupe::test::out_dir(argc, argv, TEST);
    if (!out) {
        return 2;
    }
    const fs::path into = *out / "project" / "files";
    fs::create_directories(into);
    bool ok = single(*out / "single", into);
    ok &= materials(*out / "materials", into);
    ok &= folders(*out / "folders", into);
    ok &= together(*out / "together" / "deep", into);
    ok &= left_out(*out / "left", into);
    ok &= stopped(*out / "stopped", into);
    ok &= shares(*out / "shares", into);
    return ok ? 0 : 1;
}
