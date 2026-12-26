// Selection, nested repositories, failed publication and cancelling CMake.
#include "packages/packages.hpp"
#include "packages/render_build.hpp"
#include "paths.hpp"
#include "window/background_job.hpp"

#include <chrono>
#include <cstdio>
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

bool
exercise(std::string_view job, const fs::path& out) {
    const auto root = out / "checkout";
    const loupe::packages::RendererTrust trust{.config = out};
    std::string why;
    if (job == "untrusted") {
        const auto rows = loupe::packages::list(trust, {{.project = "test", .checkout = root}}, out);
        return rows.size() == 2 && rows.back().tree == loupe::packages::Tree::Untrusted && rows.back().commit.empty()
               && !fs::exists(out / "packages.log") && !loupe::packages::refresh(trust, rows.back(), out, &why)
               && !loupe::packages::prepare_renderer(trust, root, out, &why, {}) && why.starts_with("not trusted");
    }
    if (!trust.add(root)) {
        return false;
    }
    if (job == "cancel") {
        return cancel(out);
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
    return argc == 3 && exercise(argv[1], argv[2]) ? 0 : 1;
}
