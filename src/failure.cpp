#include "failure.hpp"

#include <algorithm>
#include <array>
#include <cstdint>
#include <format>

#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe {

namespace {

constexpr std::string_view LINE_ENDS = "\r\n";
constexpr std::string_view BLANK = " \t\r\n";
// As much of a program's output as a tooltip holds.
constexpr size_t DETAIL_LINES = 12;
// A disk with less room than this is full: a program stops at the first file that does not fit.
constexpr std::uintmax_t LEAST_ROOM = std::uintmax_t{1} << 20;
// How Git, tar, curl, Python and a compiler say it: the system's words, or Python's name for its number.
constexpr std::array<std::string_view, 4> FULL = {"No space left on device", "not enough space on the disk",
                                                  "[Errno 28]", "[WinError 112]"};
constexpr std::array<std::string_view, 4> DENIED = {"Permission denied", "Access is denied", "[Errno 13]",
                                                    "[WinError 5]"};
// What starts the line in which Git, or a tool of autana's, gives its error.
constexpr std::array<std::string_view, 3> ERRORS = {"fatal: ", "error: ", "ERROR: "};

// Gives `take` each line of `text` that is not blank, until it returns true.
template <typename Take>
void
each_line(std::string_view text, Take take) {
    while (!text.empty()) {
        const size_t end = std::min(text.find_first_of(LINE_ENDS), text.size());
        const std::string_view line = text.substr(0, end);
        if (line.find_first_not_of(BLANK) != std::string_view::npos && take(line)) {
            return;
        }
        text.remove_prefix(std::min(end + 1, text.size()));
    }
}

std::string
trimmed(std::string_view line) {
    line.remove_prefix(std::min(line.find_first_not_of(BLANK), line.size()));
    return std::string(line.substr(0, line.find_last_not_of(BLANK) + 1));
}

} // namespace

std::string
failure(std::string_view what, std::string_view reason, const fs::path& at) {
    return std::format("{}: {}\n{}", what, reason, shown(at));
}

std::string
failure(std::string_view what, const std::error_code& error, const fs::path& at) {
    return failure(what, short_reason(error), at);
}

std::string
said_reason(std::string_view said, // NOLINT(bugprone-easily-swappable-parameters): the text, then what stands in for it
            std::string_view otherwise) {
    const auto says = [said](std::string_view words) { return said.find(words) != std::string_view::npos; };
    if (std::ranges::any_of(FULL, says)) {
        return short_reason(std::make_error_code(std::errc::no_space_on_device));
    }
    if (std::ranges::any_of(DENIED, says)) {
        return short_reason(std::make_error_code(std::errc::permission_denied));
    }
    if (!otherwise.empty()) {
        return std::string(otherwise);
    }
    std::string reason;
    each_line(said, [&reason](std::string_view line) {
        const auto start =
            std::ranges::find_if(ERRORS, [line](std::string_view each) { return line.starts_with(each); });
        reason = trimmed(start == ERRORS.end() ? line : line.substr(start->size()));
        return start != ERRORS.end();
    });
    return reason.empty() ? "it gave no reason" : shown(std::string_view(reason));
}

std::string
logged_reason(const fs::path& log, std::string_view otherwise) {
    std::error_code error;
    const fs::space_info room = fs::space(log.parent_path(), error);
    if (!error && room.available < LEAST_ROOM) {
        return short_reason(std::make_error_code(std::errc::no_space_on_device));
    }
    return said_reason(read_text(log), otherwise);
}

std::string
failure_of(const fs::path& file, std::string why) {
    why.insert(headline(why).size(), std::format(" ({})\n{}", shown(file.filename()), shown(file)));
    return why;
}

std::string
headline(std::string_view why) {
    return std::string(why.substr(0, why.find('\n')));
}

std::string
detail(std::string_view why) {
    std::string text;
    size_t lines = 0;
    each_line(why.substr(std::min(why.find('\n'), why.size())), [&](std::string_view line) {
        if (++lines > DETAIL_LINES) {
            text += "\nThe Console has the rest.";
            return true;
        }
        text += (text.empty() ? "" : "\n") + std::string(line);
        return false;
    });
    return text;
}

} // namespace loupe
