// Selection, nested repositories, Git LFS files without git-lfs, failed
// publication, a program planted where Loupe was started, and cancelling CMake.
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "window/background_job.hpp"

#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <thread>

namespace fs = std::filesystem;
using namespace std::chrono_literals;

namespace {

bool
cancel(const fs::path& out) {
    loupe::window::BackgroundJob<loupe::RendererPtr> build;
    build.start([out](const std::stop_token& stop) {
        std::string why;
        return loupe::packages::prepare_renderer({.config = out}, out / "checkout", out, &why, stop);
    });
    const auto deadline = std::chrono::steady_clock::now() + 30s;
    while (!fs::exists(out / "ready")) {
        if (build.take() || std::chrono::steady_clock::now() > deadline) {
            return false;
        }
        std::this_thread::sleep_for(20ms);
    }
    const auto closing = std::chrono::steady_clock::now();
    build.stop();
    const bool prompt = std::chrono::steady_clock::now() - closing < 3s;
    std::this_thread::sleep_until(closing + 7s);
    return prompt && !fs::exists(out / "survived");
}

// The bundled autana and `root`, which the project test uses.
std::vector<loupe::packages::Copy>
rows(const loupe::packages::RendererTrust& trust, const fs::path& root, const fs::path& out) {
    return loupe::packages::list(trust, {.added = {}, .uses = {{.project = "test", .checkout = root}}, .named = {}},
                                 out);
}

// A row says where it comes from and what it is; one that left the list needs trust again.
bool
told_apart(const loupe::packages::RendererTrust& trust, const fs::path& root, const fs::path& out) {
    const auto listed = loupe::packages::list(
        trust,
        {.added = {root},
         .uses = {},
         .named = {{.project = "A", .checkout = root}, {.project = "B", .checkout = out / "gone"}}},
        out);
    if (listed.size() != 3) {
        return false;
    }
    const auto& row = listed[1];
    std::fprintf(stderr, "%s; %s; %s; %s: %s\n", origin(listed[0]).c_str(), origin(row).c_str(),
                 origin(listed[2]).c_str(), row.branch.c_str(), row.subject.c_str());
    return origin(listed[0]) == "bundled with Loupe" && origin(row) == "added by you, named by project A"
           && origin(listed[2]) == "named by project B"
           && listed[2].incompatible.find("no such folder") != std::string::npos && !row.branch.empty()
           && row.subject == "fixture" && !row.date.empty() && trust.remove(root) && !trust.contains(root)
           && trust.add(root);
}

// Without git-lfs: a Git LFS file Git has to read again is unchanged while its
// bytes are its pointer's, and changed when they are not, in the checkout and
// in its submodule; and Refresh, which cannot do without, moves nothing.
bool
lfs(const loupe::packages::RendererTrust& trust, const fs::path& root, const fs::path& out) {
    using loupe::packages::Tree;
    const auto row = [&] { return rows(trust, root, out).back(); };
    const auto cache = out / "renderers" / loupe::folder_tag(root);
    std::string why;
    // Whether the row says `tree` and the renderer is kept as one `builds`th build.
    const auto told = [&](const char* what, Tree tree, std::ptrdiff_t builds) {
        const bool built = loupe::packages::prepare_renderer(trust, root, out, &why, {}) != nullptr;
        const auto kept = built ? std::distance(fs::directory_iterator(cache), fs::directory_iterator{}) : 0;
        const auto said = loupe::packages::name(row().tree);
        const bool ok = said == loupe::packages::name(tree) && kept == builds;
        std::fprintf(stderr, "%s %s: %.*s, %d kept %s\n", ok ? "ok" : "FAILED", what, static_cast<int>(said.size()),
                     said.data(), static_cast<int>(kept), why.c_str());
        return ok;
    };
    const fs::path files[] = {root / "launcher/asset.bin", root / "third_party/upstream/small3dlib/launcher/asset.bin"};
    const auto write = [](const fs::path& file, const char* text) {
        std::ofstream(file) << text;
        fs::last_write_time(file, fs::last_write_time(file) + 1h);
    };
    for (const auto& file : files) {
        write(file, "one");
    }
    bool ok = told("read again, the same", Tree::Clean, 1);
    std::string said;
    ok &= !loupe::packages::refresh(trust, row(), out, &said) && said.find("git-lfs on PATH") != std::string::npos;
    std::fprintf(stderr, "Refresh: %s\n", said.c_str());
    for (const auto& file : files) {
        write(file, "two");
        ok &= told("same size, other bytes", Tree::Dirty, 2);
        write(file, "one");
        ok &= told("put back", Tree::Clean, 2);
    }
#if !defined(_WIN32)
    fs::permissions(files[0], fs::perms::owner_exec, fs::perm_options::add);
    ok &= row().tree == Tree::Dirty;
#endif
    return ok;
}

#if defined(_WIN32)
// The name CMake asks for a linker by.
constexpr std::string_view PLANTED = "ld";

// Builds from a folder with this program in it as the linker, which then says it ran.
bool
planted(const loupe::packages::RendererTrust& trust, const fs::path& root, const fs::path& out) {
    const fs::path folder = out / "planted";
    fs::create_directories(folder);
    fs::copy_file(loupe::exe_path(), folder / (std::string(PLANTED) + ".exe"));
    // A shell may have set it already, which would hide what this looks for.
    (void)_putenv_s("NoDefaultCurrentDirectoryInExePath", "");
    fs::current_path(folder);
    std::string why;
    const bool built = loupe::packages::prepare_renderer(trust, root, out, &why, {}) != nullptr;
    const bool ran = fs::exists(folder / "ran");
    std::fprintf(stderr, "built %d, planted linker ran %d %s\n", built, ran, why.c_str());
    return built && !ran;
}
#endif

bool
exercise(std::string_view job, const fs::path& out) {
    const auto root = out / "checkout";
    const loupe::packages::RendererTrust trust{.config = out};
    std::string why;
    if (job == "untrusted") {
        const auto listed = rows(trust, root, out);
        const auto& row = listed.back();
        return listed.size() == 2 && row.tree == loupe::packages::Tree::Untrusted && row.commit.empty()
               && row.branch.empty() && row.subject.empty() && !fs::exists(out / "packages.log")
               && !loupe::packages::refresh(trust, row, out, &why)
               && !loupe::packages::prepare_renderer(trust, root, out, &why, {}) && why.starts_with("not trusted");
    }
    if (!trust.add(root)) {
        return false;
    }
    if (job == "nested" && !told_apart(trust, root, out)) {
        return false;
    }
    if (job == "cancel") {
        return cancel(out);
    }
#if defined(_WIN32)
    if (job == "planted") {
        return planted(trust, root, out);
    }
#endif
    if (job == "lfs") {
        return lfs(trust, root, out);
    }
    const auto load = [&] { return loupe::packages::prepare_renderer(trust, root, out, &why, {}); };
    auto first = load();
    if (job == "broken") {
        return !first && !fs::exists(out / "renderers");
    }
    if (!first) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return false;
    }
    if (job == "letters") {
        return true;
    }
    std::ofstream(root / "third_party/upstream/small3dlib/file") << "two";
    const auto second = load();
    const auto cache = out / "renderers" / loupe::folder_tag(root);
    if (!second || std::distance(fs::directory_iterator(cache), fs::directory_iterator{}) != 2) {
        return false;
    }
    first.reset();
    std::ofstream(root / "third_party/upstream/small3dlib/file") << "three";
    const auto third = load();
    return third && std::distance(fs::directory_iterator(cache), fs::directory_iterator{}) == 2;
}

} // namespace

int
main(int argc, char** argv) {
#if defined(_WIN32)
    if (loupe::exe_path().stem() == PLANTED) {
        std::ofstream(loupe::exe_path().parent_path() / "ran") << argc;
        return 1;
    }
#endif
    return argc == 3 && exercise(argv[1], argv[2]) ? 0 : 1;
}
