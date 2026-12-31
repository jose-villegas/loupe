// A demo's source (src/project/demo_source.cpp), fetched from a folder standing
// in for GitHub: the copy's Git LFS pointers name the archive and check each
// file of it, a mesh is then read through its pointer, and the copy stays
// unedited. Offline, a download that is not GitHub's, an archive holding
// another file, one cut short and a cancelled fetch each leave nothing behind
// and say why; what a Loupe that ended part way left is removed; two at once
// download once; a disk with no room for the download, or for the files in it,
// leaves nothing either. Then the window's part: a scene's fetch and its progress, and a
// compare asked for early, which waits for it and reads the source.
//
// usage: demo_source_test OUT_DIR
//        demo_source_test --names, which prints the release's tag and the name of
//        each archive the demos this build carries ask for
#if !defined(_WIN32)
#include <csignal>
#include <sys/resource.h>
#endif

#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <exception>
#include <filesystem>
#include <format>
#include <functional>
#include <optional>
#include <set>
#include <stop_token>
#include <string>
#include <thread>
#include <tuple>
#include <vector>

#include "checks.hpp"
#include "packages/packages.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "project/demo_source.hpp"
#include "project/demos.hpp"
#include "scratch.hpp"
#include "source/source_mesh.hpp"
#include "storyboard/served_sources.hpp"
#include "update/sha256.hpp"
#include "update/update.hpp"
#include "window/compare_view.hpp"
#include "window/source_fetch.hpp"

namespace fs = std::filesystem;
namespace project = loupe::project;
using loupe::storyboard::ServedSources;
using loupe::test::put;
using loupe::test::read_file;

namespace {

constexpr loupe::test::Checks check{"demo_source_test"};
constexpr const char MESH[] = "mtllib attic.mtl\nv 0 0 0\nv 1 0 0\nv 0 1 0\nusemtl wood\nf 1 2 3\n";
constexpr const char MATERIAL[] = "newmtl wood\nKd 1 0 0\n";
constexpr const char LICENCE[] = "Free to use.\n";
constexpr const char ATTIC[] = "launcher/demo/attic";

std::string
pointer(const std::string& text) {
    return std::format("version https://git-lfs.github.com/spec/v1\noid sha256:{}\nsize {}\n",
                       loupe::update::sha256_text(text), text.size());
}

// A demo project's copy with one demo, whose mesh, `mesh`, is a pointer.
fs::path
demo_copy(const fs::path& folder, const std::string& mesh) {
    const fs::path attic = folder / ATTIC;
    put(attic / "attic.scene.toml",
        "[[objects]]\nname = \"attic\"\n[objects.mesh_renderer]\nmesh = \"attic.import.toml\"\n");
    put(attic / "attic.import.toml", "[source]\npath = \"source/attic.obj\"\n");
    put(attic / "source/attic.obj", pointer(mesh));
    put(attic / "source/attic.mtl", MATERIAL);
    put(attic / "source/LICENSE.txt", LICENCE);
    std::string list = "0123456789\n";
    for (const char* file :
         {"attic.import.toml", "attic.scene.toml", "source/LICENSE.txt", "source/attic.mtl", "source/attic.obj"}) {
        list += std::format("{}  {}/{}\n", loupe::update::sha256_file(attic / file), ATTIC, file);
    }
    put(folder / project::DEMOS_FILE, list);
    return folder;
}

project::DemoSource
source_of(const fs::path& copy) {
    return project::demo_source_of(copy / ATTIC / "source/attic.obj").value_or(project::DemoSource{});
}

// The folder `at` serving `source`'s archive, holding `mesh`, cut to `share` of
// its bytes when given, with GitHub's digest of it, or `digest` when given.
fs::path
served(const fs::path& at, const project::DemoSource& source, const std::string& mesh, double share = 1,
       const std::string& digest = "") {
    put(at / "files/attic.obj", mesh);
    put(at / "files/attic.mtl", MATERIAL);
    put(at / "files/LICENSE.txt", LICENCE);
    const std::string name = source.name + ".tar.gz";
    const fs::path archive = at / name;
    (void)loupe::run_logged({loupe::utf8(loupe::system_program("tar")), "-czf", loupe::utf8(archive), "-C",
                             loupe::utf8(at / "files"), "LICENSE.txt", "attic.mtl", "attic.obj"},
                            at / "tar.log");
    if (share < 1) {
        fs::resize_file(archive, static_cast<uintmax_t>(share * static_cast<double>(fs::file_size(archive))));
    }
    put(at / "release.json",
        std::format(R"({{"tag_name": "{}", "assets": [{{"name": "{}", "digest": "sha256:{}", "size": {},)"
                    R"( "browser_download_url": "https://example.invalid/{}"}}]}})",
                    project::SOURCES_TAG, name, digest.empty() ? loupe::update::sha256_file(archive) : digest,
                    fs::file_size(archive), name));
    return at;
}

// What lies in the cache under `source`'s name: the folder itself, and what is beside it.
std::vector<fs::path>
kept(const project::DemoSource& source) {
    std::vector<fs::path> found;
    std::error_code error;
    for (const fs::directory_entry& entry : fs::directory_iterator(source.folder.parent_path(), error)) {
        if (loupe::utf8(entry.path().filename()).starts_with(loupe::utf8(source.folder.filename()))) {
            found.push_back(entry.path());
        }
    }
    return found;
}

// Forgets `source`, so the next ensure() fetches it.
void
forget(const project::DemoSource& source) {
    for (const fs::path& each : kept(source)) {
        fs::remove_all(each);
    }
}

// Whether `until` holds within half a minute.
bool
soon(const std::function<bool()>& until) {
    const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(30);
    while (!until()) {
        if (std::chrono::steady_clock::now() > deadline) {
            return false;
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(2));
    }
    return true;
}

bool
named_by_its_pointers(const fs::path& out, const fs::path& copy) {
    const project::DemoSource source = source_of(copy);
    bool ok = check(source.demo == "attic" && source.files.size() == 3 && source.name.starts_with("attic-source-")
                        && source.file == source.folder / "attic.obj",
                    "a demo's source is the files its copy lists: " + source.name);
    ok &= check(source_of(demo_copy(out / "same", MESH)).name == source.name,
                "another copy of it names the same archive");
    ok &= check(source_of(demo_copy(out / "changed", std::string(MESH) + "# new\n")).name != source.name,
                "a source that changed names another");
    ok &= check(!project::demo_source_of(copy / ATTIC / "attic.import.toml")
                    && !project::demo_source_of(out / "elsewhere.obj")
                    && !project::missing_source(copy / ATTIC / "source/attic.mtl"),
                "no other file has a source to fetch");
    return ok;
}

bool
fetched_once(const fs::path& out, const fs::path& copy) {
    const project::DemoSource source = source_of(copy);
    const fs::path mesh = copy / ATTIC / "source/attic.obj";
    std::string why;
    bool ok = check(project::missing_source(mesh) && !loupe::source::read_source(mesh, &why)
                        && why.find("not downloaded") != std::string::npos && why.find("git") == std::string::npos,
                    "before, the mesh is refused with no word of git: " + why);
    ServedSources github;
    github.serve(served(out / "good", source, MESH), 1);
    project::DemoSources demos(github.fetch());
    fs::create_directories(source.folder.parent_path() / (loupe::utf8(source.folder.filename()) + ".partial-1"));
    why.clear();
    ok &= check(demos.ensure(source, &why), "the source is fetched: " + why);
    ok &= check(kept(source).size() == 1, "alone in the cache, a leftover of an earlier fetch removed");
    ok &= check(read_file(source.folder / "LICENSE.txt") == LICENCE, "its licence with it");
    const auto read = loupe::source::read_source(mesh, &why);
    ok &= check(read && read->row_of.size() == 1, "the mesh reads through its pointer: " + why);
    const auto listed = project::read_demos(copy);
    ok &= check(read_file(mesh) == pointer(MESH) && listed && project::edited_files(copy, *listed).empty(),
                "the copy is still unedited");
    const int asked = github.asked();
    ok &= check(demos.ensure(source, &why) && github.asked() == asked && !project::missing_source(mesh),
                "once kept it is never asked for again");
    github.serve(out / "nowhere", 1);
    ok &= check(demos.ensure(source, &why), "nor when offline");
    forget(source);
    return ok;
}

// A fetch from `folder` fails saying `reason` and leaves nothing.
bool
fails(const project::DemoSource& source, const fs::path& folder, const std::string& reason, const std::string& what) {
    ServedSources github;
    github.serve(folder, 1);
    project::DemoSources demos(github.fetch());
    std::string why;
    const bool got = demos.ensure(source, &why);
    return check(!got && why.find(reason) != std::string::npos && kept(source).empty(), what + ": " + why);
}

bool
broken_ones_refused(const fs::path& out, const project::DemoSource& source) {
    bool ok = fails(source, out / "nowhere", "Attic's source did not download: nothing answers", "offline it says so");
    ok &= fails(source, served(out / "digest", source, MESH, 1, std::string(64, '0')), "not the file GitHub offers",
                "a download that is not the one offered is refused");
    ok &= fails(source, served(out / "other", source, std::string(MESH) + "# other\n"),
                "it is not the one this demo was made from", "an archive holding another file is refused");
    ok &= fails(source, served(out / "pointer", source, pointer(MESH)), "it is not the one this demo was made from",
                "an archive holding the pointer itself is refused");
    ok &= fails(source, served(out / "short", source, MESH, 0.5), "did not download", "one cut short is refused");
    project::DemoSources none;
    std::string why;
    ok &=
        check(!none.ensure(source, &why) && kept(source).empty(), "a window without a fetch downloads nothing: " + why);
    return ok;
}

#if !defined(_WIN32)
// While it lives no file grows past `bytes`, for this process or what it runs: a write past them fails as on a full disk.
class SmallDisk {
  public:
    explicit SmallDisk(rlim_t bytes) : handler_(std::signal(SIGXFSZ, SIG_IGN)) {
        getrlimit(RLIMIT_FSIZE, &before_);
        const rlimit small = {.rlim_cur = bytes, .rlim_max = before_.rlim_max};
        setrlimit(RLIMIT_FSIZE, &small);
    }

    SmallDisk(const SmallDisk&) = delete;
    SmallDisk& operator=(const SmallDisk&) = delete;
    SmallDisk(SmallDisk&&) = delete;
    SmallDisk& operator=(SmallDisk&&) = delete;

    ~SmallDisk() {
        setrlimit(RLIMIT_FSIZE, &before_);
        (void)std::signal(SIGXFSZ, handler_);
    }

  private:
    rlimit before_ = {};
    void (*handler_)(int);
};

// The file in `folder` that stands in for what `url` asks GitHub for.
std::string
file_url(const fs::path& folder, const std::string& url) {
    const std::string file = url.find("/tags/") != std::string::npos ? "release.json" : url.substr(url.rfind('/') + 1);
    return "file://" + loupe::utf8(folder / file);
}

// The system's curl and tar, which run out of room.
bool
full_disk(const fs::path& out) {
    constexpr rlim_t ROOM = 4000;
    std::string noise = MESH, blanks = MESH;
    for (int i = 0; i < 1000; ++i) {
        noise += std::format("# {}\n", loupe::update::sha256_text(std::to_string(i)));
        blanks += std::string(100, ' ') + '\n';
    }
    bool ok = true;
    for (const auto& [name, mesh, reason] :
         {std::tuple("download", noise, "disk may be full"), std::tuple("files", blanks, "not unpacked")}) {
        const project::DemoSource source = source_of(demo_copy(out / "full" / name, mesh));
        const fs::path from = served(out / "full" / name / "served", source, mesh);
        ok &= check((fs::file_size(from / (source.name + ".tar.gz")) > ROOM) == (mesh == noise),
                    std::string("no room for the ") + name);
        project::DemoSources demos([&from](const fs::path& log, const std::stop_token& stop) -> loupe::update::Fetch {
            return [&from, curl = loupe::update::curl(log, stop)](const std::string& url, const std::string& accept,
                                                                  const fs::path& to, std::string* why) {
                return curl(file_url(from, url), accept, to, why);
            };
        });
        std::string why;
        bool got = true;
        {
            const SmallDisk small(ROOM);
            got = demos.ensure(source, &why);
        }
        ok &= check(!got && why.find(reason) != std::string::npos && kept(source).empty(),
                    "nothing is left of it: " + why);
        why.clear();
        const bool again = demos.ensure(source, &why);
        ok &= check(again, "with room again it is fetched: " + why);
        forget(source);
    }
    return ok;
}
#else
// curl's answer to a full disk, after part of the download was written.
bool
full_disk(const fs::path& out) {
    const project::DemoSource source = source_of(out / "copy");
    ServedSources github;
    github.serve(out / "good", 1);
    project::DemoSources demos([&](const fs::path& log, const std::stop_token& stop) -> loupe::update::Fetch {
        return [answer = github.fetch()(log, stop)](const std::string& url, const std::string& accept,
                                                    const fs::path& to, std::string* why) {
            if (!answer(url, accept, to, why) || url.find("/tags/") != std::string::npos) {
                return why->empty();
            }
            fs::resize_file(to, fs::file_size(to) / 2);
            *why = "The download could not be written\nThe disk may be full.";
            return false;
        };
    });
    std::string why;
    const bool got = demos.ensure(source, &why);
    return check(!got && why.find("disk may be full") != std::string::npos && kept(source).empty(),
                 "nothing is left of a full disk's: " + why);
}
#endif

bool
cancelled_and_shared(const fs::path& out, const project::DemoSource& source) {
    ServedSources github;
    github.serve(out / "good", 0.5F);
    project::DemoSources demos(github.fetch());
    std::string why;
    std::optional<bool> got;
    std::jthread first([&](const std::stop_token& stop) { got = demos.ensure(source, &why, stop); });
    const auto halfway = [&] {
        const auto progress = demos.progress(source.name);
        return progress && progress->fraction.value_or(0) > 0.4F && *progress->fraction < 0.6F
               && progress->doing == "Fetching Attic's source";
    };
    bool ok = check(soon(halfway), "half way, its progress says half");
    first.request_stop();
    first.join();
    ok &= check(got == false && why == "cancelled" && kept(source).empty() && !demos.progress(source.name),
                "cancelled there, nothing is left of it: " + why);

    // Two waits for one source, the second through another Loupe's fetch.
    project::DemoSources other(github.fetch());
    const int asked = github.asked();
    std::string second_why;
    std::optional<bool> second_got;
    std::jthread one([&] { got = demos.ensure(source, &why); });
    ok &= check(soon(halfway), "asked again, it starts over");
    std::jthread two([&] { second_got = other.ensure(source, &second_why); });
    ok &= check(soon([&] { return other.progress(source.name).has_value(); }), "another Loupe waits for it");
    github.serve(out / "good", 1);
    one.join();
    two.join();
    ok &= check(got == true && second_got == true && github.asked() == asked + 2, "both have it, downloaded once");
    forget(source);
    return ok;
}

bool
compare_waits(const fs::path& out, const fs::path& copy) {
    const project::DemoSource source = source_of(copy);
    const fs::path scene = copy / ATTIC / "attic.scene.toml";
    ServedSources github;
    github.serve(out / "good", 0.5F);
    project::DemoSources demos(github.fetch());
    loupe::window::SourceFetch fetch(demos);
    fetch.start(scene);
    double now_s = 0;
    const auto bar = [&] { return fetch.progress(scene, now_s); };
    const auto says = [&] {
        const auto now = bar();
        return now ? now->text : std::string("no bar");
    };
    bool ok = check(soon([&] { return says().empty(); }),
                    "a scene that opens starts its fetch, with no bar while it is brief");
    now_s = 1;
    ok &= check(soon([&] { return says().ends_with(" 50%") || says().ends_with(" 49%"); }),
                "then its bar says how far it is");
    std::optional<loupe::window::ReferenceRead> read;
    std::jthread compare([&](const std::stop_token& stop) {
        read = loupe::window::read_reference(
            {.scene = scene, .other = {}, .config = {}, .unpack = true, .demos = &demos}, stop);
    });
    std::this_thread::sleep_for(std::chrono::milliseconds(200));
    ok &= check(!read && bar().has_value(), "a compare asked for early waits for it");
    github.serve(out / "good", 1);
    compare.join();
    ok &= check(read && read->picture && read->why.empty() && read->name == "attic.obj",
                "then reads the source by itself" + (read ? ": " + read->why : std::string()));
    ok &= check(soon([&] {
                    fetch.take();
                    return !bar();
                }),
                "and the fetch is over");
    forget(source);

    github.serve(out / "nowhere", 1);
    const auto offline =
        loupe::window::read_reference({.scene = scene, .other = {}, .config = {}, .unpack = true, .demos = &demos}, {});
    ok &= check(!offline.picture && offline.why.find("online") != std::string::npos,
                "offline it says so: " + offline.why);
    github.serve(out / "good", 1);
    ok &= check(
        loupe::window::read_reference({.scene = scene, .other = {}, .config = {}, .unpack = true, .demos = &demos}, {})
            .picture.has_value(),
        "and asked again once online it opens");
    forget(source);
    return ok;
}

// A .glb of one triangle.
std::string
triangle_glb() {
    std::string json =
        R"({"asset":{"version":"2.0"},"scenes":[{"nodes":[0]}],"nodes":[{"mesh":0}],)"
        R"("meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}],)"
        R"("accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"}],)"
        R"("bufferViews":[{"buffer":0,"byteLength":36}],"buffers":[{"byteLength":36,)"
        R"("uri":"data:application/octet-stream;base64,AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAA"}]})";
    json.resize((json.size() + 3) / 4 * 4, ' ');
    const auto word = [](size_t value) {
        std::string bytes;
        for (int i = 0; i < 4; ++i, value >>= 8U) {
            bytes += static_cast<char>(value & 0xFFU);
        }
        return bytes;
    };
    return "glTF" + word(2) + word(json.size() + 20) + word(json.size()) + "JSON" + json;
}

// A scene that draws a .blend: the sources Loupe reads are fetched and read
// without it, and with it once its .glb is there.
bool
blend_left_out(const fs::path& out) {
    const fs::path attic = demo_copy(out / "mixed", MESH) / ATTIC;
    const project::DemoSource source = source_of(out / "mixed");
    const std::string blend = "[[objects]]\nname = \"pet\"\n[objects.skinned_renderer]\nmesh = \"pet.import.toml\"\n";
    put(attic / "pet.import.toml", "[source]\npath = \"source/pet.blend\"\n");
    put(attic / "source/pet.blend", "BLENDER");
    put(attic / "mixed.scene.toml", blend + read_file(attic / "attic.scene.toml"));
    put(attic / "pet.scene.toml", blend);
    ServedSources github;
    github.serve(served(out / "mixed-served", source, MESH), 1);
    project::DemoSources demos(github.fetch());
    const auto read = [&](const char* scene) {
        return loupe::window::read_reference(
            {.scene = attic / scene, .other = {}, .config = {}, .unpack = true, .demos = &demos}, {});
    };
    bool ok = check(loupe::window::missing_sources(attic / "pet.scene.toml").empty(), "a .blend alone fetches nothing");
    const auto refused = read("pet.scene.toml");
    ok &= check(!refused.picture && refused.why.find("Blender") != std::string::npos && github.asked() == 0,
                "and is refused, saying so: " + refused.why);
    const auto missing = loupe::window::missing_sources(attic / "mixed.scene.toml");
    ok &= check(missing.size() == 1 && missing.front().name == source.name, "beside one, the other source is fetched");
    const auto mixed = read("mixed.scene.toml");
    ok &= check(mixed.picture && mixed.parts.size() == 1 && mixed.parts.front().object == "attic",
                "and read alone: " + mixed.why);
    ok &= check(mixed.left_out == std::vector{attic / "source/pet.blend"}, "the .blend named as left out");
    put(attic / "source/pet.glb", triangle_glb());
    const auto both = read("mixed.scene.toml");
    ok &= check(both.picture && both.parts.size() == 2 && both.left_out.empty(),
                "with a .glb of its name it is drawn from that: " + both.why);
    put(attic / "source/pet.glb", "none");
    const auto broken = read("mixed.scene.toml");
    ok &= check(!broken.picture && broken.why.starts_with("pet.glb: "),
                "a .glb that does not read is refused: " + broken.why);
    forget(source);
    return ok;
}

// The archives a copy of the demos this build carries asks for, as tools/ci/demo_sources.py names them.
int
print_names() {
    std::string why;
    if (!loupe::packages::ensure_cached(loupe::packages::bundled_demos(), &why)) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return EXIT_FAILURE;
    }
    const loupe::Scratch scratch("loupe-demo-names-");
    const fs::path copy = scratch.path() / "demos";
    if (!project::copy_demos(copy, &why)) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return EXIT_FAILURE;
    }
    std::set<std::string> names;
    for (const fs::directory_entry& entry : fs::recursive_directory_iterator(copy)) {
        if (const auto source = project::demo_source_of(entry.path()); source && project::lfs_pointer(entry.path())) {
            names.insert(source->name + ".tar.gz");
        }
    }
    std::puts(project::SOURCES_TAG);
    for (const std::string& name : names) {
        std::puts(name.c_str());
    }
    return EXIT_SUCCESS;
}

int
run(int argc, char** argv) {
    if (argc == 2 && std::string(argv[1]) == "--names") {
        return print_names();
    }
    const std::optional<fs::path> out = loupe::test::out_dir(argc, argv, "demo_source_test");
    if (!out) {
        return EXIT_FAILURE;
    }
    const fs::path copy = demo_copy(*out / "copy", MESH);
    const project::DemoSource source = source_of(copy);
    if (!check(!source.name.empty(), "the copy has a source")) {
        return EXIT_FAILURE;
    }
    forget(source);
    bool ok = named_by_its_pointers(*out, copy);
    ok &= fetched_once(*out, copy);
    ok &= broken_ones_refused(*out, source);
    ok &= full_disk(*out);
    ok &= cancelled_and_shared(*out, source);
    ok &= compare_waits(*out, copy);
    ok &= blend_left_out(*out);
    return ok ? EXIT_SUCCESS : EXIT_FAILURE;
}

} // namespace

// An exception out of a check fails the test.
int
main(int argc, char** argv) {
    try {
        return run(argc, argv);
    } catch (const std::exception& error) {
        std::fprintf(stderr, "demo_source_test: FAILED by an exception: %s\n", error.what());
        return EXIT_FAILURE;
    }
}
