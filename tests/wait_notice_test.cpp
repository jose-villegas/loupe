// A wait's bar: nothing before half a second, a percentage only for measured
// work, seconds after three. Measured or not, and at any second, it has one
// size, the size wait_size() gives, at every panel width and DPI scale, while
// the unmeasured one's segment moves. A source read's Cancel ends the read. A
// row's bar and its Cancel stay on the row, however little room it has.
#include <array>
#include <chrono>
#include <cstdio>
#include <format>
#include <string>
#include <thread>

#include "checks.hpp"
#include "imgui.h"
#include "packages/render_build.hpp"
#include "ui/fonts.hpp"
#include "ui/wait_notice.hpp"
#include "window/compare_view.hpp"

namespace {

constexpr const char TEST[] = "wait_notice_test";
constexpr loupe::test::Checks check{TEST};
constexpr const char LABEL[] = "Building renderer";
constexpr double EARLY = 0.49;
constexpr double SHOWN = 0.5;
constexpr double SOON = 0.6;
constexpr double LATER = 3.2;
constexpr double LONG = 640;
constexpr float QUARTER = 0.25F;
// The DPI scales a monitor gives, and panel widths from a narrow dock's.
constexpr std::array<float, 4> DPI_SCALES = {1.0F, 1.25F, 1.5F, 2.0F};
constexpr std::array<float, 4> WIDTHS = {120.0F, 200.0F, 320.0F, 900.0F};
// A fixed width too narrow for the label, as a trace's in a narrow panel.
constexpr float FIXED = 90.0F;
constexpr float DISPLAY = 1024.0F;
constexpr float FRAME_S = 1.0F / 60;

using loupe::ui::wait_notice;
using loupe::ui::wait_notice_at_once;
using loupe::ui::WaitNotice;

bool
words() {
    bool ok = check(loupe::ui::wait_notice(LABEL, EARLY).text.empty()
                        && loupe::ui::wait_notice(LABEL, EARLY, QUARTER).text.empty(),
                    "brief waits show nothing");
    ok &= check(loupe::ui::wait_notice_at_once(LABEL, EARLY).text == LABEL, "but one asked for at once shows");
    const auto first = loupe::ui::wait_notice(LABEL, SHOWN);
    ok &= check(first.text == LABEL && !first.fraction && loupe::ui::wait_notice(LABEL, LATER).text.ends_with("  3 s"),
                "unmeasured work gives no percentage, and its seconds after three");
    ok &= check(loupe::ui::bar_fraction(first) < 0
                    && loupe::ui::bar_fraction(loupe::ui::wait_notice(LABEL, SOON)) < loupe::ui::bar_fraction(first),
                "its segment moves on with the clock");
    ok &= check(loupe::ui::bar_fraction(loupe::ui::wait_notice(LABEL, LATER, QUARTER)) == QUARTER,
                "measured work fills its fraction");
    loupe::packages::BuildProgress steps;
    steps.read("-- Configuring done");
    steps.read("[1/0] invalid");
    ok &= check(!steps.fraction(), "no fraction during configuration");
    steps.read("[1/4] Compiling");
    const auto quarter = loupe::ui::wait_notice(LABEL, LATER, steps.fraction());
    steps.read("[2/4] Compiling");
    steps.read("warning: ignored");
    ok &=
        check(quarter.fraction == QUARTER && quarter.text.find("25%") != std::string::npos && steps.fraction() == 0.5F,
              "only completed Ninja steps advance the bar");
    steps.read("[4/4] Linking");
    ok &= check(steps.fraction() == 1.0F, "the last step completes the bar");
    steps.reset();
    return check(!steps.fraction() && loupe::ui::wait_notice(LABEL, 0, steps.fraction()).text.empty(),
                 "no indicator remains at idle")
           && ok;
}

// The room `notice`'s bar, and Cancel when asked for, take from the cursor.
ImVec2
drawn(const loupe::ui::WaitNotice& notice, bool cancel, float width) {
    ImGui::BeginGroup();
    (void)loupe::ui::draw_wait_notice(notice, cancel, width);
    ImGui::EndGroup();
    return ImGui::GetItemRectSize();
}

bool
same(ImVec2 a, ImVec2 b) {
    return a.x == b.x && a.y == b.y;
}

// In the current window: the bar's size whatever it measures and however long it has run.
bool
size_stays_put(const std::string& at) {
    bool ok = true;
    const float room = ImGui::GetContentRegionAvail().x;
    for (const bool cancel : {false, true}) {
        const ImVec2 first = drawn(loupe::ui::wait_notice(LABEL, SHOWN), cancel, 0);
        ok &= check(first.x <= room && first.y > 0, std::format("{}: cancel {}: inside the panel", at, cancel));
        ok &= check(same(first, drawn(loupe::ui::wait_notice(LABEL, LATER), cancel, 0))
                        && same(first, drawn(loupe::ui::wait_notice(LABEL, LONG, QUARTER), cancel, 0))
                        && same(first, drawn(loupe::ui::wait_notice(LABEL, LONG, 1.0F), cancel, 0)),
                    std::format("{}: cancel {}: one size, measured or not", at, cancel));
    }
    ok &= check(same(loupe::ui::wait_size(loupe::ui::wait_notice(LABEL, SHOWN)),
                     drawn(loupe::ui::wait_notice(LABEL, SHOWN), false, 0)),
                at + ": wait_size() is the size drawn");
    return check(same(drawn(loupe::ui::wait_notice(LABEL, LONG, QUARTER), false, FIXED),
                      {FIXED, ImGui::GetFrameHeight()}),
                 at + ": a fixed width stays one line")
           && ok;
}

// One frame of `job`'s bar under the mouse at `mouse`; Cancel's centre, or true in `pressed`.
ImVec2
reading_frame(loupe::window::BackgroundJob<loupe::window::ReferenceRead>& job, ImVec2 mouse, bool down, bool* pressed) {
    ImGui::GetIO().AddMousePosEvent(mouse.x, mouse.y);
    ImGui::GetIO().AddMouseButtonEvent(ImGuiMouseButton_Left, down);
    ImGui::NewFrame();
    ImGui::Begin("reading", nullptr, ImGuiWindowFlags_NoDecoration);
    *pressed = loupe::window::draw_reading(job, LABEL, std::nullopt);
    const ImVec2 least = ImGui::GetItemRectMin(), most = ImGui::GetItemRectMax();
    ImGui::End();
    ImGui::EndFrame();
    return {(least.x + most.x) / 2, (least.y + most.y) / 2};
}

// A read that goes on until it is stopped ends at a click on its Cancel.
bool
cancel_ends_a_read() {
    loupe::window::BackgroundJob<loupe::window::ReferenceRead> job;
    job.start([](const std::stop_token& stop) {
        while (!stop.stop_requested()) {
            std::this_thread::sleep_for(std::chrono::milliseconds(1));
        }
        return loupe::window::ReferenceRead{};
    });
    std::this_thread::sleep_for(std::chrono::duration<double>(SOON));
    bool pressed = false;
    ImVec2 at = reading_frame(job, {}, false, &pressed);
    at = reading_frame(job, at, false, &pressed);
    (void)reading_frame(job, at, true, &pressed);
    bool ok = check(!pressed && !job.cancelled(), "a read goes on until Cancel is clicked");
    (void)reading_frame(job, at, false, &pressed);
    ok &= check(pressed && job.cancelled(), "Cancel asks the read to end");
    const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(10);
    while (!job.take() && std::chrono::steady_clock::now() < deadline) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    return check(!job.running(), "and it ends") && ok;
}

// A list's row, its bar and Cancel, at any width: no taller than the row alone, its bar no wider than its
// room, inside the panel, and of one size whatever is measured.
bool
a_row(const std::string& at) {
    const auto row = [](const loupe::ui::WaitNotice& notice) {
        ImGui::BeginGroup();
        ImGui::TextUnformatted("p");
        (void)loupe::ui::draw_row_wait(notice, true);
        ImGui::EndGroup();
        return ImGui::GetItemRectSize();
    };
    const ImVec2 first = row(loupe::ui::wait_notice(LABEL, SHOWN));
    bool ok = check(same(first, row(loupe::ui::wait_notice(LABEL, LONG, QUARTER)))
                        && same(first, row(loupe::ui::wait_notice(LABEL, LONG, 1.0F))),
                    at + ": a row's wait has one size, measured or not");
    ok &= check(first.x <= ImGui::GetContentRegionAvail().x + 1, at + ": and stays in the panel");
    return check(first.y <= ImGui::GetTextLineHeight(), at + ": and on the row") && ok;
}

bool
in_a_window() {
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = ImVec2(DISPLAY, DISPLAY);
    io.DeltaTime = FRAME_S;
    loupe::ui::load_fonts();
    bool ok = true;
    for (const float dpi : DPI_SCALES) {
        ImGui::GetStyle().FontScaleDpi = dpi;
        for (const float width : WIDTHS) {
            ImGui::NewFrame();
            ImGui::SetNextWindowSize(ImVec2(width, DISPLAY));
            ImGui::Begin("wait", nullptr, ImGuiWindowFlags_NoDecoration);
            ok &= size_stays_put(std::format("{} px at DPI scale {}", width, dpi));
            ok &= a_row(std::format("{} px at DPI scale {}", width, dpi));
            ImGui::End();
            ImGui::EndFrame();
        }
    }
    ImGui::GetStyle().FontScaleDpi = 1;
    ok &= cancel_ends_a_read();
    ImGui::DestroyContext();
    return ok;
}

} // namespace

int
main() {
    bool ok = words();
    ok &= in_a_window();
    std::fprintf(stderr, "%s: %s\n", TEST, ok ? "passed" : "FAILED");
    return ok ? 0 : 1;
}
