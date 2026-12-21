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
        lands(source, why);
        return true;
    }

    // Ends the running `source` as it would, its import made when it has none.
    void
    lands(const fs::path& source, const std::string& why = {}) {
        const std::vector<loupe::project::Asset> assets = scanned();
        const auto asset = std::ranges::find(assets, source, &loupe::project::Asset::path);
        std::vector<fs::path> imports = asset == assets.end() ? std::vector<fs::path>{} : asset->imports;
        std::string refused;
        if (imports.empty()) {
            if (const std::optional<fs::path> made = loupe::project::create_import(source, &refused)) {
                imports.push_back(*made);
            }
        }
        queue.landed({.made_from = loupe::project::import_stamps(source, imports),
                      .no_import = imports.empty(),
                      .why = refused + why},
                     scanned());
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
    const std::string before = loupe::project::import_stamps(source, {root / "kit" / "shape.import.toml"});
    put(source, std::string(OBJ) + "# and while it ran\n");
    run.hears({source});
    run.queue.landed({.made_from = before, .no_import = false, .why = {}}, run.scanned());
    ok &= check(run.stands(source, ImportStage::Waiting) && run.runs(source),
                "one that changes while it runs runs again");
    put(source, std::string(OBJ) + "# the last\n");
    run.hears({source});
    ok &= check(run.next() == source, "once more");
    run.hears({root / "kit"});
    run.lands(source);
    ok &= check(run.stands(source, ImportStage::Imported) && !run.queue.busy(),
                "but not for what it writes itself while it runs");
    return ok;
}

// A texture its materials name outside its folder, and one of a kind Loupe does not show.
bool
textures(const fs::path& root) {
    const fs::path source = root / "models" / "chair.obj";
    const fs::path oak = root / "textures" / "oak.png";
    const fs::path pine = root / "models" / "pine.tga";
    put(source, OBJ);
    put(root / "models" / "chair.mtl", std::string(MTL) + "map_Kd ../textures/oak.png\nmap_d pine.tga\n");
    put(oak, "oak");
    put(pine, "pine");
    Run run = opened(root, true);
    run.queue.want(source);
    bool ok = check(run.runs(source), "an .obj is imported");
    put(oak, "darker oak");
    run.hears({oak});
    ok &= check(run.runs(source), "and again for a texture beside its folder");
    put(pine, "darker pine");
    run.hears({pine});
    ok &= check(run.runs(source), "and for one of another kind");
    put(root / "textures" / "other.png", "other");
    run.hears({root / "textures" / "other.png", root / "textures"});
    ok &= check(!run.next(), "but not for one it does not name");
    return ok;
}

// What was imported before the project opened is made again only when it changes.
bool
made_before(const fs::path& root) {
    const fs::path source = root / "models" / "rock.glb";
    put(source, "rock");
    put(root / "models" / "rock.import.toml", "[source]\npath = 'rock.glb'\n[output]\nname = 'rock'\n");
    Run run = opened(root, true);
    put(root / "models" / "other.txt", "note");
    run.hears({root / "models", root / "models" / "other.txt"});
    bool ok = check(!run.next(), "a change beside it leaves it");
    put(source, "a larger rock");
    run.hears({source});
    ok &= check(run.runs(source), "its own does not");
    Run alone = opened(root, false);
    put(source, "a rock larger still");
    alone.hears({source});
    ok &= check(!alone.next(), "where none are taken on their own, not even that");
    alone.queue.want(source);
    ok &= check(alone.runs(source), "until it is asked for");
    put(source, "the largest rock there is");
    alone.hears({source});
    ok &= check(alone.runs(source), "and followed from then on");
    return ok;
}

// Each source waits for its own files alone: others that change hold up none.
bool
settles(const fs::path& root) {
    const fs::path grown = root / "grown.glb";
    const fs::path still = root / "still.glb";
    Run run = opened(root, true);
    put(still, "still");
    run.hears({still});
    bool ok = true;
    for (size_t i = 1; i < 5; i++) {
        put(grown, std::string(i, 'x'));
        put(root / "log.txt", std::string(i, 'y'));
        run.hears({root, grown, root / "log.txt"});
        ok &= check(run.queue.next(run.now) == (i < 3 ? std::optional<fs::path>() : std::optional(still)),
                    "one still for long enough runs while others change");
        run.queue.put_back();
        run.now += ImportQueue::SETTLE / 2;
    }
    ok &= check(run.runs(still) && run.runs(grown), "one that grows runs once it no longer does");
    const fs::path copied = root / "copied.glb";
    put(copied, "a");
    run.hears({copied});
    put(copied, "a longer part");
    ok &= check(!run.next() && run.stands(copied, ImportStage::Waiting), "one that grew unheard waits again");
    ok &= check(run.runs(copied), "and runs once it stays");
    return ok;
}

// What comes to a source while it runs.
bool
meanwhile(const fs::path& root) {
    const fs::path twice = root / "twice.glb";
    put(twice, "twice");
    Run run = opened(root, true);
    run.queue.want(twice);
    bool ok = check(run.next() == twice, "one asked for runs");
    run.queue.want(twice);
    run.lands(twice);
    ok &= check(run.stands(twice, ImportStage::Imported) && !run.queue.busy(), "asked for again as it runs: once does");
    fs::remove(root / "twice.import.toml");
    run.hears({root / "twice.import.toml", root});
    ok &= check(!run.next(), "its import deleted since is not written again");

    const fs::path bare = root / "bare.obj";
    put(bare, "v 0 0 0\n");
    put(root / "bare.mtl", MTL);
    run.hears({bare});
    ok &= check(run.next() == bare, "one without a material is read");
    const std::string began = loupe::project::import_stamps(bare, {});
    put(bare, OBJ);
    run.hears({bare});
    run.queue.landed({.made_from = began, .no_import = true, .why = "no usemtl line"}, run.scanned());
    ok &= check(run.runs(bare) && run.stands(bare, ImportStage::Imported), "mended meanwhile, it is imported");
    return ok;
}

bool
stopped(const fs::path& root) {
    const fs::path first = root / "first.glb";
    Run run = opened(root, true);
    put(first, "first");
    put(root / "second.glb", "second");
    run.hears({first, root / "second.glb"});
    bool ok = check(run.next() == first, "one runs");
    run.queue.put_back();
    ok &= check(run.stands(first, ImportStage::Waiting) && run.runs(first), "stopped, it is the next again");
    ok &= check(run.next() == root / "second.glb", "then the other");
    fs::remove(root / "second.glb");
    run.hears({root / "second.glb"});
    run.queue.put_back();
    ok &= check(!run.queue.busy() && run.queue.state(root / "second.glb").stage == ImportStage::None,
                "one that went while it ran is not run again");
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
    bool ok = check(!run.next(), "one renamed in Loupe is not a new one");
    const fs::path kit = root / "kit";
    const fs::path moved = root / "set";
    for (const char* name : {"1.glb", "2.glb", "bare.obj"}) {
        put(kit / name, name);
    }
    run.hears({kit});
    ok &= check(run.runs(kit / "1.glb") && run.next() == kit / "2.glb", "some of a folder's are imported");
    fs::rename(kit, moved);
    ok &= check(run.queue.renamed({.from = kit, .to = moved}), "the running one is told to have moved");
    run.queue.put_back();
    run.hears({kit, moved});
    ok &= check(run.stands(moved / "1.glb", ImportStage::Imported) && run.runs(moved / "2.glb") && !run.next(),
                "the rest are where the folder went, and those done are not done again");
    put(moved / "bare.mtl", MTL);
    put(moved / "bare.obj", OBJ);
    run.hears({moved});
    ok &= check(run.runs(moved / "bare.obj"), "one refused before is taken up there once it can be");
    ok &= check(!run.queue.renamed({.from = to, .to = from}), "none runs, so none moved");
    return ok;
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
    ok &= textures(*out / "textures");
    ok &= made_before(*out / "before");
    ok &= settles(*out / "settles");
    ok &= meanwhile(*out / "meanwhile");
    ok &= stopped(*out / "stopped");
    return ok ? 0 : 1;
}
