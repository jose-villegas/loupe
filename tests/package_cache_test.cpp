// The package cache (src/packages/cache.cpp), on the archive this build carries
// unpacked into a folder of the test's own (OUT): unpacked once and
// marked done; kept as it is while its archive is the same; unpacked again
// when the folder is removed and when its done mark is missing or names
// another archive; and several unpackings at once, as two Loupes or a Loupe's
// jobs make them, each end with it whole, whether the folder is missing or
// another archive's, and leave nothing beside it.
#include <algorithm>
#include <array>
#include <cstdio>
#include <filesystem>
#include <string>
#include <system_error>
#include <thread>
#include <vector>

#include "checks.hpp"
#include "engine/renderer.hpp"
#include "packages/packages.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace {

constexpr const char TEST[] = "package_cache_test";
constexpr loupe::test::Checks check{TEST};
// A file every autana archive holds.
const fs::path BUILD_PACK = fs::path("launcher") / "tools" / "r3d" / "build_pack.py";

bool
unpacked(const fs::path& folder) {
    std::error_code error;
    return fs::is_regular_file(folder / BUILD_PACK, error) && fs::is_regular_file(folder / "done", error);
}

// `archive` into `folder` through ensure_unpacked(), saying why when it fails.
bool
ensure(const fs::path& archive, const fs::path& folder) {
    std::string why;
    const bool ok = loupe::packages::ensure_unpacked(archive, folder, &why);
    if (!ok) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
    }
    return ok;
}

// Whether each of several unpackings of `archive` into `folder` at once finds
// it whole when done, and it stays so as the others end.
bool
at_once(const fs::path& archive, const fs::path& folder) {
    std::array<bool, 4> whole = {};
    {
        std::vector<std::jthread> jobs;
        jobs.reserve(whole.size());
        for (bool& one : whole) {
            jobs.emplace_back([&archive, &folder, &one] { one = ensure(archive, folder) && unpacked(folder); });
        }
    }
    return std::ranges::all_of(whole, [](bool one) { return one; }) && unpacked(folder);
}

bool
its_head(const loupe::packages::Version& version, const fs::path& out) {
    if (loupe::autana_dir().empty()) {
        return true;
    }
    const loupe::Head head = loupe::packages::bundled_head();
    const auto now = loupe::head_of(loupe::autana_dir(), out / "head.log");
    fs::remove(out / "head.log");
    return check(now && version.commit.starts_with(now->commit) && head.date == now->date
                     && head.subject == now->subject && !head.subject.empty(),
                 "and says when that was committed, and as what: " + head.date + " " + head.subject);
}

} // namespace

int
main(int argc, char** argv) try {
    if (argc != 2) {
        std::fprintf(stderr, "usage: %s OUT\n", TEST);
        return 2;
    }
    const fs::path out = argv[1];
    std::error_code error;
    fs::remove_all(out, error);
    fs::create_directories(out);
    const loupe::packages::Version version = loupe::packages::bundled();
    const fs::path archive = loupe::packages::archive(version);
    const fs::path folder = out / (version.package + "@" + version.commit);
    bool ok = true;

    ok &= check(!archive.empty(), "the build carries its autana " + version.commit);
    ok &= its_head(version, out);
    ok &= check(ensure(archive, folder) && unpacked(folder), "unpacked on first use, marked done");
    const auto renderer = "autana-render-" + version.commit + fs::path(loupe::RENDER_FILE).extension().string();
    ok &= check(fs::is_regular_file(archive.parent_path() / renderer)
                    && !fs::exists(archive.parent_path() / loupe::RENDER_FILE)
                    && !fs::exists(folder / loupe::RENDER_FILE),
                "the bundled renderer names the archive's commit and lives beside it");
    std::string why;
    ok &= check(loupe::bundled_renderer(&why) && loupe::renderer_loaded(archive.parent_path() / renderer),
                "the reader actually loaded is the one named for the tools");

    // Kept while the archive is the same: a file put in it stays.
    loupe::test::write_file(folder / "kept", "");
    ok &= check(ensure(archive, folder) && fs::exists(folder / "kept"), "kept while its archive is the same");

    fs::remove_all(folder, error);
    ok &= check(ensure(archive, folder) && unpacked(folder), "unpacked again once removed");

    fs::remove(folder / "done", error);
    loupe::test::write_file(folder / "kept", "");
    ok &= check(ensure(archive, folder) && unpacked(folder) && !fs::exists(folder / "kept"),
                "unpacked again with no done mark");

    loupe::test::write_file(folder / "done", "another archive's\n");
    loupe::test::write_file(folder / "kept", "");
    ok &= check(ensure(archive, folder) && unpacked(folder) && !fs::exists(folder / "kept"),
                "unpacked again when done names another archive");

    fs::remove_all(folder, error);
    ok &= check(at_once(archive, folder), "several at once all find it whole, the folder missing");
    loupe::test::write_file(folder / "done", "another archive's\n");
    ok &= check(at_once(archive, folder), "several at once all find it whole, another archive's there");
    std::string beside;
    for (const fs::directory_entry& entry : fs::directory_iterator(out, error)) {
        if (entry.path() != folder) {
            beside += " " + entry.path().filename().string();
        }
    }
    ok &= check(beside.empty(), "and leave nothing beside it:" + beside);
    return ok ? 0 : 1;
} catch (const std::exception& error) {

    std::fprintf(stderr, "%s: %s\n", TEST, error.what());
    return 1;
}
