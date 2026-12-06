// What a tick of the window left on screen, as a test reads it.
#pragma once

#include <cstdint>
#include <filesystem>
#include <optional>
#include <string>
#include <vector>

namespace loupe {

// Which screen (start, scene or live), the start panel's refusal, listed
// boards and, for each a command holds, its serial and who holds it; for a live board, where its wait stands (Waiting's names), its
// stream's frames (a saved recording's, for one opened), how long since the
// last one came, and Record's state, frames and file.
struct Observed {
    std::string screen, refusal;
    std::vector<std::string> boards, busy;
    std::string phase;
    int frames = 0;
    double frame_age_s = 0.0;
    std::string saving;
    int saved_frames = 0;
    std::filesystem::path recording;
    uint64_t recording_bytes = 0;
    // In seconds, none before each is known: the last board listing; View to
    // its reservation readied; from autana record's start, each wait step
    // reached; and View to the first frame.
    std::optional<double> listed_s, ready_s, autana_s, linked_s, reading_s, shown_s, view_to_frame_s;
    // A live stream's frames per second, the 95th percentile of its frames'
    // waits from their bytes' arrival to their draw, and its frames since a
    // board control was last pressed or a line sent.
    double fps = 0.0, latency_ms = 0.0;
    int since_press = 0;
    // A saved recording's frames drawn (Frames::index()), and how many of
    // them drew the same as the CHECK the stream holds, and how many differ.
    int index = 0, checks_same = 0, checks_differ = 0;
};

} // namespace loupe
