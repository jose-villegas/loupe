#include "window/arrangement.hpp"

#include <format>
#include <string_view>

namespace loupe::window {

namespace {

constexpr std::string_view DOCKING = "[Docking][Data]\n";
constexpr std::string_view SECTION_END = "\n\n";

// A panel's section, which ImGui names by what follows ### in its title (icons.hpp).
std::string
header_of(std::string_view panel) {
    return std::format("[Window][{}]\n", panel);
}

// What `settings` has under `header`; empty for nothing.
std::string
section(std::string_view settings, std::string_view header) {
    const size_t at = settings.find(header);
    if (at == std::string_view::npos) {
        return "";
    }
    const std::string_view rest = settings.substr(at + header.size());
    return std::string(rest.substr(0, rest.find(SECTION_END)));
}

} // namespace

void
read_windows(Arrangement& arrangement) {
    const std::string settings = ImGui::SaveIniSettingsToMemory();
    for (auto& [name, stand] : arrangement.panels) {
        stand.window = section(settings, header_of(name));
    }
    arrangement.docking = section(settings, DOCKING);
}

void
put_windows(const Arrangement& arrangement) {
    std::string settings;
    for (const auto& [name, stand] : arrangement.panels) {
        if (!stand.window.empty()) {
            settings.append(header_of(name)).append(stand.window).append(SECTION_END);
        }
    }
    settings.append(DOCKING).append(arrangement.docking).append(SECTION_END);
    ImGui::LoadIniSettingsFromMemory(settings.c_str(), settings.size());
}

} // namespace loupe::window
