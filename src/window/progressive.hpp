// One reference's asynchronous source load, acceleration structure and accumulating picture.
#pragma once

#include "draw/path_trace.hpp"
#include "imgui.h"
#include "window/background_job.hpp"

namespace loupe::window {

struct Progressive {
    struct Pass {
        std::shared_ptr<draw::PathTrace> tracer;
        std::vector<uint8_t> pixels;
        std::string why;
    };

    BackgroundJob<Pass> job;
    Pass ready;
    uint64_t revision = 0;
    int64_t frame = -1;
    double changed = 0;
    bool restart = true;
    bool loading = true;
    bool enabled = true;
    bool gpu = false;
    double started = ImGui::GetTime();
};

} // namespace loupe::window
