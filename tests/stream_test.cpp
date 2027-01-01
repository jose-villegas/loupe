// A frame record stream opens like a scene: a host run's --record, opened as
// a .framerec, draws every frame with each keyframe's CHECK the same, and a
// seek back draws the bytes the forward step drew. Fed live in pieces, its
// count grows as frames arrive and draws them alike; bytes that are no stream
// are refused, and so is a stream naming a pack its folder lacks, by name. Where
// loupe has the pack tool, its build made the pin's firmware packs, and they draw the stream.
// A save cut at a keyframe of a scene whose built mesh carries curves, or
// texturing, keeps them, replays, and seeks to its later keyframe.
#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <filesystem>
#include <memory>
#include <optional>
#include <span>
#include <string>
#include <vector>

#include "frames_fixture.hpp"
#include "pack.hpp"
#include "paths.hpp"
#include "read_bytes.hpp"
#include "record/stream_saver.hpp"
#include "tools.hpp"
#include "version.hpp"

namespace fs = std::filesystem;

namespace {

constexpr const char TEST[] = "stream_test";
// Past two keyframes at the recorder's default interval, so seeks start from several.
constexpr int FRAMES = 70;
// Backwards and across keyframes after the forward pass.
const int SEEKS[] = {45, 5, 61, 0, 30, 29};
// A piece of the live feed: smaller than most frames, so frames arrive split.
constexpr size_t PIECE = 1000;
// The recording, in the test's folder.
constexpr const char STREAM[] = "host.framerec";
// The pack the recorded scene names, and one only a board's firmware carries.
constexpr const char SCENE_PACK[] = "sponza";
constexpr const char FIRMWARE_ONLY_PACK[] = "bistro";

// Where the scene's packs are, where the test writes, and the saved recordings it reads.
struct Folders {
    fs::path packs, out, recordings{};
};

// Saved recordings whose built mesh sends its curves, or its texturing, once a
// keyframe interval, named by id: a frame naming one its stream lacks is refused.
const char* const CUT_SOURCES[] = {"curves.framerec", "textured.framerec"};
// The keyframe interval the saved recordings were made with (their README):
// a cut started past the first keyframe begins at this source frame.
constexpr int KEYFRAME_EVERY = 30;
// Frames a cut keeps: from a keyframe, past the next one.
constexpr int CUT_FRAMES = KEYFRAME_EVERY + 5;
// In a cut: its later keyframe, past it, back to its first, and the frame before the later one.
const int CUT_SEEKS[] = {KEYFRAME_EVERY, KEYFRAME_EVERY + 3, 0, KEYFRAME_EVERY - 1};
// A board's own live stream (the README says which scene and pin).
constexpr const char BOARD_STREAM[] = "board-foliage-near.framerec";
// A host recording with frame generation on (the README says how), a drawn
// frame of it that a generated one follows, and seeks back and forth over both.
constexpr const char GENERATED_STREAM[] = "generated.framerec";
constexpr int DRAWN = 40;
const int GENERATED_SEEKS[] = {41, 5, 62, 0, 31, 32};

bool
expect(bool ok, const char* what) {
    std::fprintf(stderr, "%s: %s %s\n", TEST, what, ok ? "ok" : "FAILED");
    return ok;
}

// Records `FRAMES` frames of `scene` into STREAM; false when the run failed.
bool
record(const fs::path& scene, const Folders& at) {
    loupe::Options options;
    options.scene = scene;
    options.out_bmp = loupe::utf8(at.out / "record.bmp");
    options.frames = FRAMES;
    options.record = loupe::utf8(at.out / STREAM);
    std::string why;
    if (!loupe::render(options, &why)) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    return true;
}

// Draws every frame forward, keeping each one's bytes; true when every drawn
// frame's CHECK is the same or absent, and at least one is the same.
bool
forward(loupe::Frames& frames, loupe::test::Straight* drawn) {
    int same = 0, differ = 0;
    bool stepped = frames.seek(0);
    (*drawn)[0] = loupe::test::pixels(frames);
    while (stepped && frames.index() < frames.count()) {
        stepped = frames.step(frames.dt_ms());
        (*drawn)[frames.index() - 1] = loupe::test::pixels(frames);
    }
    for (int i = 0; i < frames.count(); i++) {
        const loupe::Frames::Check check = frames.check(i);
        same += check == loupe::Frames::Check::Same ? 1 : 0;
        differ += check == loupe::Frames::Check::Differs || check == loupe::Frames::Check::OtherSize ? 1 : 0;
    }
    std::fprintf(stderr, "%s: %d CHECKs same, %d differ\n", TEST, same, differ);
    return stepped && same > 0 && differ == 0;
}

// The stream `id`, from `scene` (live when empty), writing `<id>.bmp`; null,
// said on stderr, when it does not open.
std::unique_ptr<loupe::Frames>
open(const Folders& at, const std::string& id, const fs::path& scene = {}) {
    loupe::Options options;
    options.scene = scene;
    options.out_bmp = loupe::utf8(at.out / (id + ".bmp"));
    std::string why;
    std::unique_ptr<loupe::Frames> frames = loupe::Frames::open_stream(options, at.packs, id, &why);
    if (frames == nullptr) {
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
    }
    return frames;
}

bool
saved_stream(const Folders& at, loupe::test::Straight* drawn) {
    const std::unique_ptr<loupe::Frames> frames = open(at, "saved", at.out / STREAM);
    if (frames == nullptr) {
        return false;
    }
    bool ok = expect(frames->count() == FRAMES && !frames->live(), "the saved stream holds every frame");
    ok &= expect(frames->first_seekable() == 0, "a stream seeks from frame 0");
    ok &= expect(forward(*frames, drawn), "every keyframe's CHECK is the same");
    ok &= expect(loupe::test::same_each(TEST, *frames, SEEKS, *drawn, "saved"), "seeks draw the forward bytes");
    return frames->close() && ok;
}

bool
live_stream(const std::vector<uint8_t>& bytes, const Folders& at, const loupe::test::Straight& drawn) {
    const std::unique_ptr<loupe::Frames> frames = open(at, "live");
    if (frames == nullptr) {
        return false;
    }
    bool ok = expect(frames->live() && frames->count() == 0, "a live stream opens empty");
    bool grew = true, fed = true;
    int last = 0;
    for (size_t from = 0; from < bytes.size(); from += PIECE) {
        const size_t count = std::min(PIECE, bytes.size() - from);
        fed &= frames->feed(std::span(bytes).subspan(from, count));
        grew &= frames->count() >= last;
        last = frames->count();
    }
    ok &= expect(fed && grew && frames->count() == FRAMES, "its count grows to every frame as bytes arrive");
    ok &= expect(loupe::test::same_each(TEST, *frames, SEEKS, drawn, "live"), "live frames draw the saved bytes");
    ok &= expect(frames->close(), "it closes");
    return ok;
}

bool
refused(const Folders& at) {
    const std::unique_ptr<loupe::Frames> frames = open(at, "refused");
    if (frames == nullptr) {
        return false;
    }
    const std::vector<uint8_t> noise(PIECE, 0xA5);
    const bool fed = frames->feed(noise);
    const std::optional<loupe::Frames::StreamState> state = frames->stream_state();
    const bool ok =
        expect(!fed && state && state->refused && !state->why.empty(), "bytes that are no stream are refused");
    std::fprintf(stderr, "%s: refused because: %s\n", TEST, state ? state->why.c_str() : "");
    (void)frames->close();
    return ok;
}

// The live stream fed whole into a stream over `packs`: its state after.
std::optional<loupe::Frames::StreamState>
fed_over(const std::vector<uint8_t>& bytes, const Folders& at, const fs::path& packs, const std::string& id) {
    const std::unique_ptr<loupe::Frames> frames = open({.packs = packs, .out = at.out}, id);
    if (frames == nullptr) {
        return std::nullopt;
    }
    for (size_t from = 0; from < bytes.size(); from += PIECE) {
        (void)frames->feed(std::span(bytes).subspan(from, std::min(PIECE, bytes.size() - from)));
    }
    std::optional<loupe::Frames::StreamState> state = frames->stream_state();
    (void)frames->close();
    return state;
}

// The middle of a live feed, saved: a file that opens on its own from a
// keyframe and draws with every CHECK the same.
bool
saved_part(const std::vector<uint8_t>& bytes, const Folders& at) {
    loupe::StreamSaver saver;
    const fs::path file = at.out / "part.framerec";
    std::string why;
    bool ok = true;
    for (size_t from = 0; from < bytes.size(); from += PIECE) {
        if (from >= bytes.size() / 4 && saver.state() == loupe::StreamSaver::State::Off && saver.frames() == 0) {
            ok &= expect(saver.start(file, &why), "a save starts mid-stream");
        }
        if (from >= bytes.size() * 3 / 4) {
            saver.stop();
        }
        saver.feed(std::span(bytes).subspan(from, std::min(PIECE, bytes.size() - from)));
    }
    ok &= expect(saver.state() == loupe::StreamSaver::State::Off, "it ends at the frame after stop");
    const int saved = saver.frames();
    std::fprintf(stderr, "%s: saved %d of %d frames\n", TEST, saved, FRAMES);
    ok &= expect(saved > 0 && saved < FRAMES, "it holds some frames, not all");
    const std::unique_ptr<loupe::Frames> frames = open(at, "part", file);
    if (frames == nullptr) {
        return false;
    }
    loupe::test::Straight drawn;
    ok &= expect(frames->count() == saved, "the file opens with the frames saved");
    ok &= expect(forward(*frames, &drawn), "they draw from its keyframe with every CHECK the same");
    return frames->close() && ok;
}

// Recording `name` saved from its second keyframe for CUT_FRAMES frames: the
// file replays, naming nothing it lacks, drawing each frame as the whole
// recording drew it from that keyframe on, and seeks to its later keyframe
// from a fresh open.
bool
cut_at_keyframe(const char* name, const Folders& at) {
    const std::string id = std::string("cut_") + name;
    loupe::test::Straight source;
    int source_frames = 0;
    {
        const std::unique_ptr<loupe::Frames> whole = open(at, id + "_source", at.recordings / name);
        if (whole == nullptr) {
            return false;
        }
        source_frames = whole->count();
        if (!expect(forward(*whole, &source) && whole->close(), "the whole recording draws")) {
            return false;
        }
    }
    const std::vector<uint8_t> bytes = loupe::test::read_bytes(at.recordings / name);
    const fs::path file = at.out / id;
    // Saves from the first frame, so the cut can start once that frame has begun.
    loupe::StreamSaver all;
    loupe::StreamSaver saver;
    std::string why;
    bool ok = expect(all.start(at.out / (id + "_all"), &why), "a save from the first frame starts");
    for (size_t from = 0; from < bytes.size(); from += PIECE) {
        if (all.frames() > 0 && saver.state() == loupe::StreamSaver::State::Off && saver.frames() == 0) {
            ok &= expect(saver.start(file, &why), "a save starts after the first keyframe began");
        }
        if (saver.frames() >= CUT_FRAMES) {
            saver.stop();
        }
        const std::span<const uint8_t> piece = std::span(bytes).subspan(from, std::min(PIECE, bytes.size() - from));
        all.feed(piece);
        saver.feed(piece);
    }
    all.stop();
    ok &= expect(saver.state() == loupe::StreamSaver::State::Off, "the cut ends");
    std::fprintf(stderr, "%s: %s cut: %d frames\n", TEST, name, saver.frames());
    ok &= expect(saver.frames() > KEYFRAME_EVERY && saver.frames() < source_frames, "it holds two keyframes, not all");
    const std::unique_ptr<loupe::Frames> frames = open(at, id, file);
    if (frames == nullptr) {
        return false;
    }
    loupe::test::Straight drawn;
    ok &= expect(frames->count() == saver.frames(), "the cut opens with the frames saved");
    ok &= expect(forward(*frames, &drawn), "it replays from its keyframe with every CHECK the same");
    ok &= frames->close();
    bool as_whole = true;
    for (const auto& [index, pixels] : drawn) {
        const auto kept = source.find(KEYFRAME_EVERY + index);
        as_whole &= kept != source.end() && kept->second == pixels;
    }
    ok &= expect(as_whole, "each frame draws as the whole recording drew it from its second keyframe");
    const std::unique_ptr<loupe::Frames> fresh = open(at, id + "_seek", file);
    if (fresh == nullptr) {
        return false;
    }
    ok &= expect(loupe::test::same_each(TEST, *fresh, CUT_SEEKS, drawn, "cut"),
                 "a fresh open seeks to its later keyframe and draws the forward bytes");
    return fresh->close() && ok;
}

bool
missing_pack(const std::vector<uint8_t>& bytes, const Folders& at) {
    const fs::path empty = at.out / "no_packs";
    fs::create_directories(empty);
    const auto state = fed_over(bytes, at, empty, "missing");
    std::fprintf(stderr, "%s: missing pack refused because: %s\n", TEST, state ? state->why.c_str() : "");
    return expect(state && state->refused
                      && state->why.find(std::string("missing pack ") + SCENE_PACK) != std::string::npos,
                  "a stream naming a pack its folder lacks is refused, naming the pack");
}

bool
firmware_packs_draw(const std::vector<uint8_t>& bytes, const Folders& at) {
    if (!loupe::pinned_tools()) {
        std::fprintf(stderr, "%s: no pack tool in this build: no firmware packs built with it\n", TEST);
        return true;
    }
    const std::string pin = loupe::build_id(at.out).autana_commit;
    const fs::path cached = loupe::pack_cache() / ("firmware-" + pin);
    std::error_code error;
    fs::remove_all(cached, error);
    std::string why;
    const std::optional<fs::path> packs = loupe::firmware_packs(pin, at.out / "not_installed", &why);
    if (!packs.has_value()) {
        (void)expect(false, "the build made the pin's firmware packs");
        std::fprintf(stderr, "%s: %s\n", TEST, why.c_str());
        return false;
    }
    (void)expect(true, "the build made the pin's firmware packs");
    const fs::path& folder = *packs;
    const auto pack = [&](const char* name) { return folder / (std::string(name) + std::string(loupe::PACK_SUFFIX)); };
    bool ok = expect(fs::is_regular_file(pack(SCENE_PACK)) && fs::is_regular_file(pack(FIRMWARE_ONLY_PACK)),
                     "they hold the recorded scene's pack and one only the firmware carries");
    ok &= expect(!fs::exists(cached, error), "asking for them builds nothing");
    const auto state = fed_over(bytes, at, folder, "firmware");
    ok &= expect(state && !state->refused && state->frames == FRAMES, "the stream draws over them");
    return ok;
}

// A board's own stream `name`, of a scene whose meshes and texturing it
// builds itself, fed live and played as the window plays one: each piece
// fed, then one tick of play_live_tick().
// Each piece may move the stream's bytes; it plays to its last frame
// without reading where they were (the sanitizers see it on Linux).
bool
board_stream_played_live(const char* name, const Folders& at) {
    const std::unique_ptr<loupe::Frames> frames = open(at, "board_live");
    if (frames == nullptr) {
        return false;
    }
    const std::vector<uint8_t> bytes = loupe::test::read_bytes(at.recordings / name);
    bool played = true;
    for (size_t from = 0; from < bytes.size(); from += PIECE) {
        (void)frames->feed(std::span(bytes).subspan(from, std::min(PIECE, bytes.size() - from)));
        if (frames->index() < frames->count()) {
            played &= frames->play_live_tick();
        }
    }
    while (played && frames->index() < frames->count()) {
        played = frames->step(frames->dt_ms());
    }
    const std::optional<loupe::Frames::StreamState> state = frames->stream_state();
    std::fprintf(stderr, "%s: %s played live: %d frames, at %d\n", TEST, name, frames->count(), frames->index());
    const bool ok = expect(played && state && !state->refused && frames->count() > 0,
                           "a board's stream plays live to its last frame");
    return frames->close() && ok;
}

// A recording with generated frames: each odd frame but a keyframe's turn says
// so, a seek onto it draws the forward bytes, and the observer, which a warp
// cannot follow, shows the drawn frame before it from where that one stood.
bool
generated_frames(const Folders& at) {
    const std::unique_ptr<loupe::Frames> frames = open(at, "generated", at.recordings / GENERATED_STREAM);
    if (frames == nullptr) {
        return false;
    }
    loupe::test::Straight drawn;
    bool ok = expect(forward(*frames, &drawn), "a stream with generated frames draws every frame");
    ok &= expect(loupe::test::same_each(TEST, *frames, GENERATED_SEEKS, drawn, "generated"),
                 "seeks onto and off generated frames draw the forward bytes");
    ok &= expect(frames->seek(DRAWN) && !frames->generated(), "a drawn frame is not a generated one");
    ok &= expect(drawn[DRAWN + 1] != drawn[DRAWN], "the camera moves between them");
    const std::vector<loupe::DebugView> views = loupe::debug_views();
    const auto cull = std::ranges::find(views, "cull", &loupe::DebugView::name);
    ok &= expect(cull != views.end() && frames->set_view(cull->id), "the cull view is picked");
    std::optional<transformf_t> pose = frames->observer_pose();
    ok &= expect(pose.has_value(), "the observer has a start pose on a drawn frame");
    if (!ok || !pose) {
        return false;
    }
    pose->position.y += 1.0F;
    ok &= expect(frames->observe(pose), "it observes the drawn frame");
    const auto observed = loupe::test::pixels(*frames);
    ok &= expect(frames->observe(std::nullopt) && frames->seek(DRAWN + 1) && frames->generated(),
                 "the next is a generated frame");
    const auto warped = loupe::test::pixels(*frames);
    ok &= expect(frames->observer_pose().has_value(), "the observer has a start pose on a generated frame");
    ok &= expect(frames->observe(pose) && loupe::test::pixels(*frames) == observed,
                 "it shows the drawn frame before, observed");
    ok &= expect(frames->observe(std::nullopt) && loupe::test::pixels(*frames) == warped && frames->generated(),
                 "leaving it shows the generated frame again");
    return frames->close() && ok;
}
} // namespace

int
main(int argc, char** argv) {
    if (argc != 4) {
        std::fprintf(stderr, "usage: %s SCENE.apak FOLDER RECORDINGS\n", TEST);
        return 2;
    }
    const fs::path scene = argv[1];
    const Folders at{.packs = scene.parent_path(), .out = argv[2], .recordings = argv[3]};
    fs::create_directories(at.out);
    if (!record(scene, at)) {
        return 1;
    }
    loupe::test::Straight drawn;
    bool ok = saved_stream(at, &drawn);
    ok &= live_stream(loupe::test::read_bytes(at.out / STREAM), at, drawn);
    ok &= refused(at);
    const std::vector<uint8_t> bytes = loupe::test::read_bytes(at.out / STREAM);
    ok &= saved_part(bytes, at);
    ok &= missing_pack(bytes, at);
    ok &= firmware_packs_draw(bytes, at);
    for (const char* name : CUT_SOURCES) {
        ok &= cut_at_keyframe(name, at);
    }
    ok &= board_stream_played_live(BOARD_STREAM, at);
    ok &= generated_frames(at);
    return ok ? 0 : 1;
}
