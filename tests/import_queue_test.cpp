// When a project's sources are imported: one that comes is, one that was there
// is not until it is asked for; one imported is again when its files change, and
// only then, so an import never sets itself off; and how each stands.
#include <algorithm>
#include <chrono>
#include <filesystem>
#include <optional>
#include <string>
#include <vector>

#include "checks.hpp"
#include "project/import_queue.hpp"
#include "project/new_import.hpp"
#include "project/project.hpp"

namespace fs = std::filesystem;
using loupe::project::ImportQueue;
using loupe::project::ImportStage;

namespace {

constexpr const char TEST[] = "import_queue_test";
constexpr loupe::test::Checks check{TEST};
constexpr const char OBJ[] = "usemtl clay\n";
constexpr const char MTL[] = "newmtl clay\n";

// A project on disk and its queue, its clock moved by hand.
struct Run {
    loupe::project::Project project;
    ImportQueue queue;
    ImportQueue::Clock::time_point now;

    std::vector<loupe::project::Asset>
    scanned() const {
        return loupe::project::scan(project);
    }

    // The watch heard `changed`.
    void
    hears(const std::vector<fs::path>& changed) {
        queue.follow(scanned(), changed, now);
    }

    // The next source once the files have settled.
    std::optional<fs::path>
    next() {
        now += ImportQueue::SETTLE;
        return queue.next(now);
    }

    // Runs the next one, its import made when it has none; whether it was `source`.
    bool
    runs(const fs::path& source, const std::string& why = {}) {
        if (next() != source) {
            return false;
        }
        const std::vector<loupe::project::Asset> assets = scanned();
        const auto asset = std::ranges::find(assets, source, &loupe::project::Asset::path);
        std::vector<fs::path> imports = asset == assets.end() ? std::vector<fs::path>{} : asset->imports;
        std::string refused;
        if (imports.empty()) {
            if (const std::optional<fs::path> made = loupe::project::create_import(source, &refused)) {
                imports.push_back(*made);
            }
        }
        if (!imports.empty()) {
            queue.began(imports);
        }
        queue.landed(refused + why);
        return true;
    }

    bool
    stands(const fs::path& source, ImportStage stage) const {
        return queue.state(source).stage == stage;
    }
};

Run
opened(const fs::path& root, bool takes_new) {
    Run run{.project = {.file = {}, .name = "run", .roots = {root}, .autana = {}}, .queue = {}, .now = {}};
    run.queue.open(run.scanned(), takes_new);
    return run;
}

void
put(const fs::path& file, const std::string& text) {
    fs::create_directories(file.parent_path());
    loupe::test::write_file(file, text);
}

bool
comes(const fs::path& root) {
    const fs::path old = root / "old.glb";
    const fs::path late = root / "new.glb";
    put(old, "old");
    Run run = opened(root, true);
    run.hears({old});
    bool ok = check(!run.next() && run.stands(old, ImportStage::None), "a source there at the start is left");
    put(late, "new");
    run.hears({late});
    ok &= check(run.stands(late, ImportStage::Waiting) && !run.queue.next(run.now), "one that comes waits to settle");
    ok &= check(run.runs(late) && run.stands(late, ImportStage::Imported) && !run.queue.busy(), "and is imported");
    run.queue.want(old);
    ok &= check(run.runs(old) && run.stands(old, ImportStage::Imported), "one asked for is imported");
    Run still = opened(root, false);
    put(root / "another.glb", "another");
    still.hears({root / "another.glb"});
    ok &= check(!still.next(), "where none are taken on their own, one that comes is left");
    still.queue.take_new();
    put(root / "third.glb", "third");
    still.hears({root / "third.glb"});
    ok &= check(still.next() == root / "third.glb", "until they are");
    return ok;
}

// An .obj is imported again for its materials, and not for what the import wrote.
bool
changes(const fs::path& root) {
    const fs::path source = root / "kit" / "shape.obj";
    Run run = opened(root, true);
    put(source, OBJ);
    run.hears({source});
    bool ok = check(!run.next() && run.stands(source, ImportStage::Refused) && !run.queue.state(source).why.empty(),
                    "one without its materials is refused: " + run.queue.state(source).why);
    put(root / "kit" / "shape.mtl", MTL);
    run.hears({root / "kit" / "shape.mtl"});
    ok &= check(run.runs(source), "and imported once they come");
    run.hears({root / "kit", root / "kit" / "shape.import.toml", root / "kit" / "shape.bundle"});
    ok &=
        check(!run.next() && run.stands(source, ImportStage::Imported), "what the import wrote does not run it again");
    put(root / "kit" / "shape.mtl", std::string(MTL) + "Kd 0.1 0.2 0.9\n");
    run.hears({root / "kit" / "shape.mtl"});
    ok &= check(run.runs(source, "broken") && run.stands(source, ImportStage::Failed)
                    && run.queue.state(source).why == "broken",
                "new materials run it again, and one that fails says why");
    run.hears({root / "kit"});
    ok &= check(!run.next() && run.stands(source, ImportStage::Failed), "its own folder's change does not retry it");
    put(source, std::string(OBJ) + "# mended\n");
    run.hears({source});
    ok &= check(run.next() == source, "its source's does");
    put(source, std::string(OBJ) + "# mended again\n");
    run.hears({source});
    run.queue.landed("");
    ok &= check(run.stands(source, ImportStage::Waiting) && run.runs(source),
                "one that changes while it runs runs again");
    return ok;
}

bool
asked_too_soon(const fs::path& root) {
    const fs::path source = root / "bare.obj";
    put(source, OBJ);
    Run run = opened(root, false);
    run.queue.want(source);
    bool ok =
        check(run.runs(source) && run.stands(source, ImportStage::Refused), "one asked for that cannot be is refused");
    put(root / "bare.mtl", MTL);
    run.hears({root / "bare.mtl"});
    ok &= check(run.runs(source) && run.stands(source, ImportStage::Imported), "and is imported once it can");
    fs::remove(source);
    run.hears({source});
    ok &= check(run.queue.states().empty(), "one that goes is forgotten");
    return ok;
}

bool
renames(const fs::path& root) {
    const fs::path from = root / "a.glb";
    const fs::path to = root / "b.glb";
    put(from, "a");
    Run run = opened(root, true);
    fs::rename(from, to);
    run.queue.renamed({.from = from, .to = to});
    run.hears({from, to});
    return check(!run.next(), "one renamed in Loupe is not a new one");
}

} // namespace

int
main(int argc, char** argv) {
    const std::optional<fs::path> out = loupe::test::out_dir(argc, argv, TEST);
    if (!out) {
        return 2;
    }
    bool ok = comes(*out / "comes");
    ok &= changes(*out / "changes");
    ok &= asked_too_soon(*out / "asked");
    ok &= renames(*out / "renames");
    return ok ? 0 : 1;
}
