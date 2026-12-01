#include "project/import_read.hpp"

#include <algorithm>
#include <format>
#include <utility>

#include <nlohmann/json.hpp>

#include "paths.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr const char* IMPORT_EDIT = "r3d/import_edit.py";

std::string value_text(const nlohmann::ordered_json& value);

// A table's rows from its JSON "keys"; throws nlohmann's errors on another shape.
std::vector<ImportRow>
rows(const nlohmann::ordered_json& keys) {
    std::vector<ImportRow> out;
    for (const nlohmann::ordered_json& key : keys) {
        out.push_back({.key = key.at("key").get<std::string>(),
                       .value = value_text(key.at("value")),
                       .line = key.at("line").get<int>()});
    }
    return out;
}

// `tables`, a list of the read's tables, appended to `out`, each name after
// `prefix`: an array of tables as one table per item, then the item's own tables.
void
add_tables(const nlohmann::ordered_json& tables, const std::string& prefix, std::vector<ImportTable>& out) {
    for (const nlohmann::ordered_json& table : tables) {
        const std::string name = prefix + table.at("name").get<std::string>();
        if (!table.value("array", false)) {
            out.push_back({.name = name, .line = table.at("line").get<int>(), .rows = rows(table.at("keys"))});
            continue;
        }
        const nlohmann::ordered_json& items = table.at("items");
        for (size_t i = 0; i < items.size(); i++) {
            const std::string item = std::format("{}[{}]", name, i);
            out.push_back({.name = item, .line = items[i].at("line").get<int>(), .rows = rows(items[i].at("keys"))});
            add_tables(items[i].at("tables"), item + ".", out);
        }
    }
}

// `text` in TOML's basic string quotes, its quotes, backslashes and control characters escaped.
std::string
quoted(const std::string& text) {
    std::string out = "\"";
    for (const char c : text) {
        switch (c) {
            case '"': out += "\\\""; break;
            case '\\': out += "\\\\"; break;
            case '\n': out += "\\n"; break;
            case '\t': out += "\\t"; break;
            case '\r': out += "\\r"; break;
            default: out += c;
        }
    }
    return out + "\"";
}

// `value` as TOML writes it: a string quoted, a list in brackets, a table in braces.
std::string
value_text(const nlohmann::ordered_json& value) {
    if (value.is_string()) {
        return quoted(value.get<std::string>());
    }
    if (value.is_array()) {
        std::string out = "[";
        for (size_t i = 0; i < value.size(); i++) {
            out += (i > 0 ? ", " : "") + value_text(value[i]);
        }
        return out + "]";
    }
    if (value.is_object()) {
        std::string out = "{";
        bool first = true;
        for (const auto& [key, held] : value.items()) {
            out += (first ? "" : ", ") + key + " = " + value_text(held);
            first = false;
        }
        return out + "}";
    }
    // A number as JSON writes it: a float keeps its point (300.0), an integer has none.
    return value.dump();
}

} // namespace

std::optional<ImportRead>
parse_import_read(const std::string& json, std::string* why) {
    try {
        const nlohmann::ordered_json read = nlohmann::ordered_json::parse(json);
        ImportRead out{.file = from_utf8(read.at("file").get<std::string>()),
                       .valid = read.at("valid").get<bool>(),
                       .error = read.at("error").is_null() ? "" : read.at("error").get<std::string>(),
                       .tables = {}};
        const nlohmann::ordered_json& keys = read.at("keys");
        if (!keys.empty()) {
            out.tables.push_back({.name = "", .line = keys.front().at("line").get<int>(), .rows = rows(keys)});
        }
        add_tables(read.at("tables"), "", out.tables);
        return out;
    } catch (const nlohmann::json::exception& error) {
        *why = std::format("import_edit.py read's JSON: {}", error.what());
        return std::nullopt;
    }
}

std::optional<ImportRead>
read_import(const fs::path& import, const fs::path& folder, std::string* why) {
    const std::optional<std::string> json = autana_read(IMPORT_EDIT, "read", import, folder, why);
    if (!json) {
        return std::nullopt;
    }
    return parse_import_read(*json, why);
}

std::optional<fs::path>
shown_import(const Asset& asset, const fs::path& picked) {
    if (asset.kind == AssetKind::Import) {
        return asset.path;
    }
    if (asset.kind != AssetKind::Source || asset.imports.empty()) {
        return std::nullopt;
    }
    const auto found = std::ranges::find(asset.imports, picked);
    return found != asset.imports.end() ? *found : asset.imports.front();
}

} // namespace loupe::project
