// What Loupe remembers between runs (window/store.hpp): kept from one Store to
// the next, whole whoever writes; a file that cannot be used gives the
// defaults and one line in the log.
#include <chrono>
#include <cstdint>
#include <filesystem>
#include <format>
#include <future>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

#include "checks.hpp"
#include "log/log.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "window/store.hpp"
#include "window/window_place.hpp"

namespace fs = std::filesystem;

namespace {

using loupe::window::Area;
using loupe::window::Store;

loupe::test::Tally check{.test = "store"};

// The modes other processes run this in.
constexpr const char WRITE[] = "write";
constexpr const char PLACE_WINDOW[] = "place";
constexpr const char PLACE[] = "/loupe/window";
constexpr int WRITES = 60;

void
remember(const fs::path& file, const std::string& place, int value) {
    Store store(file);
    store.keep(place, value);
}

// The lines logged since `seq` that name `file`.
std::vector<std::string>
said_of(const fs::path& file, uint64_t seq) {
    std::vector<std::string> said;
    (void)loupe::log::sink().read_since(seq, [&](const loupe::log::Line& line) {
        if (line.text.find(loupe::utf8(file)) != std::string::npos) {
            said.push_back(line.text);
        }
    });
    return said;
}

uint64_t
last_line() {
    return loupe::log::sink().read_since(0, [](const loupe::log::Line&) {});
}

size_t
files_in(const fs::path& folder) {
    size_t count = 0;
    for ([[maybe_unused]] const fs::directory_entry& entry : fs::directory_iterator(folder)) {
        count++;
    }
    return count;
}

void
between_runs(const fs::path& out) {
    const fs::path file = out / "runs" / "state.json";
    {
        Store store(file);
        store.keep(PLACE, Area{.x = -5, .y = 7, .width = 900, .height = 600});
    }
    // Places other levels will take: a project's and a scene's, by their tags.
    remember(file, "/projects/0123456789abcdef/scene", 3);
    const uint64_t before = last_line();
    const Store next(file);
    const std::optional<Area> area = next.read<Area>(PLACE);
    check(area && area->x == -5 && area->y == 7 && area->width == 900 && area->height == 600, "the next run has it");
    check(next.read<int>("/projects/0123456789abcdef/scene") == 3, "and what was kept elsewhere");
    check(!next.read<int>("/scenes/none"), "a place never kept has nothing");
    check(!next.read<int>(PLACE), "nor has one of another shape");
    check(said_of(file, before).empty(), "a file that reads is not spoken of");
    check(files_in(file.parent_path()) == 1, "no other file is left beside it");
}

// `text` as the file gives nothing, says one line, and is written over with what is kept next.
void
unusable(const fs::path& file, const std::string& what, const std::optional<std::string>& text) {
    fs::remove(file);
    if (text) {
        loupe::test::write_file(file, *text);
    }
    const uint64_t before = last_line();
    {
        Store store(file);
        check(!store.read<int>(PLACE), what + " gives nothing");
        const std::vector<std::string> said = said_of(file, before);
        check(said.size() == 1, std::format("{} is said in one line, not {}", what, said.size()));
        check(!text || loupe::test::read_file(file) == *text, what + " is left alone by reading");
        store.keep(PLACE, 8);
    }
    check(Store(file).read<int>(PLACE) == 8, what + " is replaced by what is kept next");
}

void
not_usable(const fs::path& out) {
    const fs::path file = out / "damaged" / "state.json";
    remember(file, PLACE, 7);
    const std::string good = loupe::test::read_file(file);
    if (!check(good.find("\"version\": 1") != std::string::npos && good.find(": 7") != std::string::npos,
               "the file says its version and value")) {
        return;
    }
    const auto with = [&good](std::string_view from, std::string_view to) {
        std::string text = good;
        return text.replace(text.find(from), from.size(), to);
    };
    unusable(file, "a missing file", std::nullopt);
    unusable(file, "an empty file", "");
    unusable(file, "a file cut short", good.substr(0, good.size() / 2));
    unusable(file, "a file with one letter changed", with(": 7", ": 6"));
    unusable(file, "a file of another shape", "[1, 2]");
    unusable(file, "an older version's file", with("\"version\": 1", "\"version\": 0"));
    unusable(file, "a newer version's file", with("\"version\": 1", "\"version\": 2"));
}

// Two processes write while this one reads: every read finds the file whole.
void
two_at_once(const fs::path& out) {
    const fs::path file = out / "two" / "state.json";
    remember(file, PLACE, 1);
    const auto other = [&](const std::string& name) {
        return std::async(std::launch::async, [&, name] {
            return loupe::run_logged({loupe::utf8(loupe::exe_path()), WRITE, loupe::utf8(file), "/projects/" + name},
                                     out / (name + ".log"));
        });
    };
    std::future<bool> one = other("one");
    std::future<bool> two = other("two");
    int reads = 0;
    int whole = 0;
    const auto running = [](const std::future<bool>& job) {
        return job.wait_for(std::chrono::milliseconds(1)) != std::future_status::ready;
    };
    while (running(one) || running(two)) {
        reads++;
        whole += Store(file).read<int>(PLACE) == 1 ? 1 : 0;
    }
    check(one.get() && two.get(), "both write");
    check(reads > 0 && whole == reads, std::format("{} of {} reads meanwhile are whole", whole, reads));
    const Store after(file);
    check(after.read<int>("/projects/one") == WRITES || after.read<int>("/projects/two") == WRITES,
          "the last to write has its value kept");
    check(files_in(file.parent_path()) == 1, "neither leaves a file of its own");
}

// A file whose tag has no letter keeps its place among the others, and the file keeps the last opened of each level.
void
places(const fs::path& out) {
    const fs::path file = out / "places" / "state.json";
    const auto all_digits = [](const fs::path& named) {
        return loupe::folder_tag(named).find_first_of("abcdef") == std::string::npos;
    };
    int n = 0;
    while (!all_digits(out / std::to_string(n))) {
        n++;
    }
    const std::string digits = Store::place("scenes", out / std::to_string(n));
    remember(file, digits, 5);
    remember(file, Store::place("scenes", out / "other"), 6);
    const Store next(file);
    check(next.read<int>(digits) == 5 && next.read<int>(Store::place("scenes", out / "other")) == 6,
          digits + " is a name, not a number");

    const fs::path many = out / "many" / "state.json";
    const int count = static_cast<int>(Store::KEPT_EACH) + 5;
    const auto scene = [&out](int i) { return Store::place("scenes", out / "scene" / std::to_string(i)); };
    const std::string project = Store::place("projects", out / "project");
    {
        Store store(many);
        store.keep(PLACE, 1);
        store.keep(project, {{"opened", 0}});
        for (int i = 0; i < count; i++) {
            store.keep(scene(i), {{"opened", count - i}});
        }
    }
    const Store kept(many);
    check(kept.read<nlohmann::json>("/scenes").value_or(nlohmann::json()).size() == Store::KEPT_EACH,
          "the file keeps no more scenes than that");
    check(kept.read<nlohmann::json>(scene(0)) && !kept.read<nlohmann::json>(scene(count - 1)),
          "the one opened longest ago goes");
    check(kept.read<int>(PLACE) == 1 && kept.read<nlohmann::json>(project), "what is no scene stays");
}

int
write_often(const fs::path& file, const std::string& place) {
    for (int i = 1; i <= WRITES; i++) {
        remember(file, place, i);
    }
    return 0;
}

// `file` with its window at `x`, `width` and `height` large, for window_kept.cmake.
int
place_window(const fs::path& file, int x, int width, int height) {
    Store store(file);
    store.keep(PLACE, loupe::window::WindowPlace{.area = {.x = x, .y = 10, .width = width, .height = height}});
    return 0;
}

// A write that cannot be done, and is tried for a second, holds nobody up.
void
off_the_thread(const fs::path& out) {
    const fs::path file = out / "blocked" / "state.json";
    loupe::test::put(file / "in the way.txt", "a folder where the file goes");
    Store store(file);
    const uint64_t before = last_line();
    const auto began = std::chrono::steady_clock::now();
    store.keep(PLACE, 1);
    store.tick();
    store.keep(PLACE, 2);
    store.tick();
    const std::chrono::duration<double> took = std::chrono::steady_clock::now() - began;
    check(took.count() < 0.5, std::format("a tick does not wait for a write: {:.3f} s", took.count()));
    store.finish();
    check(!said_of(file, before).empty(), "a write that failed is in the log");
    check(files_in(file.parent_path()) == 1, "and leaves nothing beside it");
}

void
scripted() {
    Store store;
    store.keep(PLACE, 1);
    store.tick();
    check(!store.keeps() && !store.read<int>(PLACE), "a scripted window's store keeps nothing");
}

} // namespace

int
main(int argc, char** argv) {
    if (argc == 4 && std::string_view(argv[1]) == WRITE) {
        return write_often(loupe::from_utf8(argv[2]), argv[3]);
    }
    if (argc == 6 && std::string_view(argv[1]) == PLACE_WINDOW) {
        return place_window(loupe::from_utf8(argv[2]), std::stoi(argv[3]), std::stoi(argv[4]), std::stoi(argv[5]));
    }
    const std::optional<fs::path> out = loupe::test::out_dir(argc, argv, "store_test");
    if (!out) {
        return 2;
    }
    between_runs(*out);
    not_usable(*out);
    two_at_once(*out);
    off_the_thread(*out);
    places(*out);
    scripted();
    return check.passed ? 0 : 1;
}
