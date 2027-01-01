#include "window/autana_question.hpp"

#include <format>

#include "imgui.h"
#include "paths.hpp"
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "window/panels.hpp"
#include "window/visuals.hpp"

namespace loupe::window {

std::string
question_text(const AutanaQuestion& question) {
    constexpr std::string_view CHOICE =
        "Which autana to use is your choice, kept in your settings and changed in Packages.";
    if (!question.address.empty() && !question.unfit.empty()) {
        return std::format("This project's file names an autana to fetch with Git:\n{}\n\n{}\n\n{}", question.address,
                           question.unfit, CHOICE);
    }
    if (!question.address.empty()) {
        return std::format("This project's file names an autana to fetch with Git:\n{}\n\nLoupe has asked nothing "
                           "there and fetched nothing. Fetch... shows what is there in Packages, and nothing of it "
                           "runs until you trust it.\n\n{}",
                           question.address, CHOICE);
    }
    std::string text = std::format("{}\n{}\n",
                                   question.named ? "This project's file names an autana to draw its scenes with:"
                                                  : "You chose this autana for the project:",
                                   shown(question.folder));
    if (folder_tag(question.spelled) != folder_tag(question.folder)) {
        text += std::format("written as {}, which leads there\n", shown(question.spelled));
    }
    if (question.source) {
        text += std::format("fetched from {}\n", said(*question.source));
    }
    text += "\n";
    if (!question.unfit.empty()) {
        return text + question.unfit + ".";
    }
    if (!question.trusted) {
        text += "Nothing from this folder has run. Trusting it lets its build scripts and its renderer run "
                "with your permissions, after it changes too.\n\n";
    }
    return text.append(CHOICE);
}

AutanaAnswer
draw_question(const AutanaQuestion& question, bool* drop_line) {
    AutanaAnswer answer = AutanaAnswer::None;
    ImGui::TextWrapped("%s", question_text(question).c_str());
    if (question.named) {
        ui::checkbox("Also remove this line from loupe.project.toml", drop_line);
    }
    if (!question.address.empty()) {
        if (question.unfit.empty()) {
            if (ImGui::Button("Fetch...")) {
                answer = AutanaAnswer::Fetch;
            }
            ui::flow(ui::button_width("Use bundled"));
        }
    } else if (question.unfit.empty()) {
        if (question.trusted ? ImGui::Button("Use it") : ImGui::Button("Trust and use it")) {
            answer = AutanaAnswer::Use;
        }
        ui::flow(ui::button_width("Use bundled"));
    }
    if (ImGui::Button("Use bundled")) {
        answer = AutanaAnswer::Bundled;
    }
    ui::flow(ui::button_width(ui::titled(PACKAGES.icon, "Open Packages").data()));
    if (ImGui::Button(ui::titled(PACKAGES.icon, "Open Packages").data())) {
        answer = AutanaAnswer::Packages;
    }
    return answer;
}

} // namespace loupe::window
