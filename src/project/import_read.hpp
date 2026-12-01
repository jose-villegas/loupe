// A mesh import's settings as the Inspector shows them: autana's
// import_edit.py read, its tables as written, each key's value and line, and
// whether import_settings accepts the file. Read-only; editing is P2's.
#pragma once

#include <filesystem>
#include <optional>
#include <string>
#include <vector>

#include <nlohmann/json.hpp>

#include "project/project.hpp"

namespace loupe::project {

// One key of a table: its name, its value as TOML writes it, and its line in the file.
struct ImportRow {
    std::string key;
    std::string value;
    int line = 0;
};

// A table of the file, in the file's order: its dotted name (`geometry.simplify`),
// empty for the keys before the first table; an array of tables' items each
// one table, `variants[0]`, their own tables named from it (`variants[0].fit`).
// Its line is its header's, or that of the key that opens it.
struct ImportTable {
    std::string name;
    int line = 0;
    std::vector<ImportRow> rows;
};

struct ImportRead {
    std::filesystem::path file;
    bool valid = false;
    std::string error; // import_settings' refusal; empty when valid
    std::vector<ImportTable> tables;
};

// `value` as TOML writes it: a string quoted, a list in brackets, a table in braces.
std::string value_text(const nlohmann::ordered_json& value);
// import_edit.py read's JSON as tables of rows; none, with `why` set, for JSON
// of another shape.
std::optional<ImportRead> parse_import_read(const std::string& json, std::string* why);
// import_edit.py read on `import`, its log into `folder`; none, with `why` set,
// when the tool refused or failed. An invalid file reads, not valid.
std::optional<ImportRead> read_import(const std::filesystem::path& import, const std::filesystem::path& folder,
                                      std::string* why);

// The import whose settings `asset` shows: an import its own; a source the one
// of its imports `picked` names, or its first; none for a source no import
// names and for any other kind.
std::optional<std::filesystem::path> shown_import(const Asset& asset, const std::filesystem::path& picked);

} // namespace loupe::project
