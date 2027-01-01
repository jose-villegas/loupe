// How a failure is worded (src/failure.cpp): the reason in what Git, tar,
// Python and the system say of a full disk and of a folder nobody may write
// in, and what of it is on the line a window shows; and how it is drawn, that
// line alone, in the colour of errors.
#include <cstdio>
#include <string>
#include <system_error>
#include <vector>

#include "checks.hpp"
#include "failure.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "ui/draw_failure.hpp"
#include "ui/fonts.hpp"
#include "ui/theme.hpp"

namespace {

constexpr const char TEST[] = "failure_test";
constexpr loupe::test::Checks check{TEST};
constexpr const char FULL[] = "the disk is full";
constexpr const char DENIED[] = "no permission";
constexpr float DISPLAY = 512;

// What a program wrote, and the reason in it.
struct Said {
    const char *text, *reason;
};

bool
reasons() {
    bool ok = true;
    for (const auto& [text, reason] : std::vector<Said>{
             {.text = "error: unable to write file launcher/a.c: No space left on device\nfatal: unable to checkout",
              .reason = FULL},
             {.text = "tar: a.c: Cannot write: No space left on device\ntar: Exiting with failure status",
              .reason = FULL},
             {.text = "Traceback (most recent call last):\n  x\nOSError: [Errno 28] No space left on device\n",
              .reason = FULL},
             {.text = "OSError: [WinError 112] Es steht nicht genug Speicherplatz auf dem Datentr\xC3\xA4ger zur "
                      "Verf\xC3\xBCgung",
              .reason = FULL},
             {.text = "fatal: cannot mkdir /srv/a: Permission denied", .reason = DENIED},
             {.text =
                  "Traceback (most recent call last):\n  x\nPermissionError: [WinError 5] Zugriff verweigert: 'a'\r\n",
              .reason = DENIED},
             {.text = "hint: x\nfatal: something new\nmore", .reason = "something new"},
             {.text = "Traceback (most recent call last):\n  x\nValueError: no faces\r\n\r\n",
              .reason = "ValueError: no faces"},
             {.text = "", .reason = "it gave no reason"},
         }) {
        const std::string got = loupe::said_reason(text);
        ok &= check(got == reason, std::string(text) + " -> " + got);
    }
    ok &= check(loupe::said_reason("tar: exiting now", "its archive is broken") == "its archive is broken",
                "a program that says it worse than its caller");
    return check(loupe::said_reason("tar: No space left on device", "its archive is broken") == FULL,
                 "but not of a full disk")
           && ok;
}

bool
lines() {
    const std::string why =
        loupe::failure("Not unpacked", std::make_error_code(std::errc::no_space_on_device), "there");
    bool ok = check(why == "Not unpacked: the disk is full\nthere", why);
    ok &= check(loupe::headline(why) == "Not unpacked: the disk is full" && loupe::detail(why) == "there",
                "the reason first, the path after it");
    ok &= check(loupe::detail("one line").empty(), "one line has no more to say");
    const std::string scene = loupe::failure_of("in/a.toml", why);
    ok &= check(scene
                    == "Not unpacked: the disk is full (a.toml)\n" + loupe::failure_of("in/a.toml", "").substr(10)
                           + "\nthere",
                scene);
    std::string log = "it failed";
    for (int i = 0; i < 100; i++) {
        log += "\nline";
    }
    return check(loupe::detail(log).ends_with("line\nThe Console has the rest.") && loupe::detail(log).size() < 100,
                 "a long log is cut")
           && ok;
}

// Whether any of what is drawn in the current window has `colour`.
bool
drawn_in(ImU32 colour) {
    for (const ImDrawVert& vertex : ImGui::GetWindowDrawList()->VtxBuffer) {
        if (vertex.col == colour) {
            return true;
        }
    }
    return false;
}

bool
drawn() {
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.BackendFlags |= ImGuiBackendFlags_RendererHasTextures;
    io.IniFilename = nullptr;
    io.DisplaySize = ImVec2(DISPLAY, DISPLAY);
    loupe::ui::load_fonts();
    ImGui::NewFrame();
    ImGui::Begin("failure", nullptr, ImGuiWindowFlags_NoDecoration);
    const ImU32 red = ImGui::GetColorU32(loupe::ui::ERROR_COLOUR);
    ImGui::TextUnformatted("before");
    bool ok = check(!drawn_in(red), "nothing is red yet");
    ImGui::LogToBuffer();
    constexpr const char WHY[] = "Not unpacked: the disk is full\nC:/there";
    loupe::ui::draw_failure(loupe::headline(WHY), loupe::detail(WHY));
    const std::string text = ImGui::GetCurrentContext()->LogBuffer.c_str();
    ImGui::LogFinish();
    ok &= check(drawn_in(red), "a failure is in the colour of errors");
    ok &= check(text.find("the disk is full") != std::string::npos && text.find("there") == std::string::npos,
                "its first line alone: " + text);
    ImGui::End();
    ImGui::EndFrame();
    ImGui::DestroyContext();
    return ok;
}

} // namespace

int
main() {
    bool ok = reasons();
    ok &= lines();
    ok &= drawn();
    std::fprintf(stderr, "%s: %s\n", TEST, ok ? "passed" : "FAILED");
    return ok ? 0 : 1;
}
