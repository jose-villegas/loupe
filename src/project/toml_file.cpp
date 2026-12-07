#include "project/toml_file.hpp"

#include <format>
#include <system_error>
#include <utility>

#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

std::optional<toml::table>
parse_file(const fs::path& file, std::string* why) {
    std::error_code error;
    if (!fs::is_regular_file(file, error)) {
        *why = std::format("{}: no such file", utf8(file));
        return std::nullopt;
    }
    toml::parse_result parsed = toml::parse(read_text(file), utf8(file));
    if (!parsed) {
        const toml::parse_error& failure = parsed.error();
        *why = std::format("{}:{}:{}: {}", utf8(file), failure.source().begin.line, failure.source().begin.column,
                           failure.description());
        return std::nullopt;
    }
    return std::move(parsed).table();
}

} // namespace loupe::project
