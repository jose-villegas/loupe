// A TOML file read with toml++, for the files of a project. Inside loupe_core
// only: toml++ is linked to it privately.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <toml++/toml.hpp>

namespace loupe::project {

// The TOML document at `file`; none, with `why` set, when it does not read or parse.
std::optional<toml::table> parse_file(const std::filesystem::path& file, std::string* why);

} // namespace loupe::project
