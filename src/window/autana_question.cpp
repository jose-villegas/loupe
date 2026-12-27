#include "window/autana_question.hpp"

#include <format>

#include "imgui.h"
#include "paths.hpp"
#include "window/flow.hpp"
#include "window/icons.hpp"
#include "window/panels.hpp"

namespace loupe::window {

std::string
question_text(const AutanaQuestion& question) {
    std::string text = std::format("{}\n{}\n",
                                   question.named ? "This project's file names an autana to draw its scenes with:"
                                                  : "You chose this autana for the project:",
                                   shown(question.folder));
    if (folder_tag(question.spelled) != folder_tag(question.folder)) {
        text += std::format("written as {}, which leads there\n", shown(question.spelled));
    }
    text += "\n";
    if (!question.unfit.empty()) {
        return text + question.unfit + ".";
    }
    if (!question.trusted) {
        text += "Nothing from this folder has run. Trusting it lets its build scripts and its renderer run "
                "with your permissions, after it changes too.\n\n";
    }
    return text + "Which autana to use is your choice, kept in your settings and changed in Packages.";
}

AutanaAnswer
draw_question(const AutanaQuestion& question, bool* drop_line) {
    AutanaAnswer answer = AutanaAnswer::None;
    ImGui::TextWrapped("%s", question_text(question).c_str());
    if (question.named) {
        ImGui::Checkbox("Also remove this line from loupe.project.toml", drop_line);
    }
    if (question.unfit.empty()) {
        if (question.trusted ? ImGui::Button("Use it") : ImGui::Button("Trust and use it")) {
            answer = AutanaAnswer::Use;
        }
        flow(button_width("Use bundled"));
    }
    if (ImGui::Button("Use bundled")) {
        answer = AutanaAnswer::Bundled;
    }
    flow(button_width(titled(PACKAGES.icon, "Open Packages").data()));
    if (ImGui::Button(titled(PACKAGES.icon, "Open Packages").data())) {
        answer = AutanaAnswer::Packages;
    }
    return answer;
}

} // namespace loupe::window
