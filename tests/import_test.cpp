// An import's settings for the Inspector: import_edit.py read's JSON as tables
// of rows in the file's order, each value as TOML writes it; an invalid file
// keeps its rows and its refusal; JSON of another shape is refused; the import
// an asset shows, for a source no import names and one several name; a TOML
// file's value read as its row copies it; and the real tool on an import of
// the test's own, agreeing with that read, and on an invalid copy.
#include <algorithm>
#include <array>
#include <cstdio>
#include <exception>
#include <filesystem>
#include <functional>
#include <optional>
#include <string>
#include <vector>

#include <nlohmann/json.hpp>

#include "checks.hpp"
#include "paths.hpp"
#include "project/import_read.hpp"
#include "project/project.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;
using loupe::project::Asset;
using loupe::project::AssetKind;
using loupe::project::ImportRead;
using loupe::project::ImportRow;
using loupe::project::ImportTable;

namespace {

constexpr const char TEST[] = "import_test";
constexpr loupe::test::Checks check{TEST};

// import_edit.py read's shape, every kind of table in it: keys before the
// first table, a table, one an inline table opens, an empty one, and an array
// of tables whose item holds a table of its own.
constexpr const char READ_JSON[] = R"({
  "file": "/p/mesh.import.toml", "valid": true, "error": null,
  "keys": [{"key": "note", "value": "top", "line": 1}],
  "tables": [
    {"name": "source", "line": 3, "keys": [
      {"key": "path", "value": "source/mesh.obj", "line": 4},
      {"key": "credit", "value": "a \"quoted\" name", "line": 5}]},
    {"name": "geometry", "line": 7, "keys": []},
    {"name": "geometry.simplify", "line": 8, "keys": [
      {"key": "dense_edge", "value": 300.0, "line": 8},
      {"key": "props", "value": ["a", "b"], "line": 8},
      {"key": "seal_seams", "value": false, "line": 8},
      {"key": "share", "value": 0.13, "line": 8},
      {"key": "back", "value": "a\\b", "line": 8},
      {"key": "none", "value": [], "line": 8},
      {"key": "bare", "value": {}, "line": 8},
      {"key": "on", "value": true, "line": 8}]},
    {"name": "geometry.probes", "line": 9, "keys": []},
    {"name": "variants", "line": 11, "array": true, "items": [
      {"line": 11, "keys": [{"key": "name", "value": "full", "line": 12},
                            {"key": "triangles", "value": 33178, "line": 13}],
       "tables": [{"name": "fit", "line": 14, "keys": [{"key": "steps", "value": [{"a": 1, "b": 0.5}], "line": 15}]}]},
      {"line": 17, "keys": [{"key": "name", "value": "half", "line": 18}], "tables": []}]}
  ]
})";

// An import the pinned import_edit.py accepts, kept here rather than read from
// autana's demo, whose lines move with each pin: a table, inline tables, an
// empty one and an array of tables, on as few of its keys as give each.
constexpr const char MESH_IMPORT[] = R"([source]
path = "source/mesh.obj"
credit = "a test mesh"

[output]
position_scale = 4

[geometry]
alpha_mask = { keep_alpha = 0.5 }
cards = {}

[[variants]]
name = "mesh"
)";

// Every kind of value a recipe checks a copied row against: a string with
// escapes, an integer, a float that keeps its point, a boolean, a list, an
// inline table whose keys keep the file's order, and a key in an array of
// tables' item.
constexpr const char VALUES_TOML[] = R"(note = "a \"quoted\" name"

[geometry.simplify]
dense_edge = 300.0
seal_seams = false
props = ["a", "b"]
alpha = { keep = 0.5, drop = 1 }

[[variants]]
name = "full"
triangles = 33178

[[variants]]
name = "half"
)";

bool
same(const fs::path& a, const fs::path& b) {
    std::error_code error;
    return fs::equivalent(a, b, error);
}

// `table`'s rows as key=value at line, one per entry, for a whole-table comparison.
std::vector<std::string>
said(const ImportTable& table) {
    std::vector<std::string> out;
    out.reserve(table.rows.size());
    for (const ImportRow& row : table.rows) {
        out.push_back(row.key + "=" + row.value + "@" + std::to_string(row.line));
    }
    return out;
}

// Each table's name and line, in order.
std::vector<std::string>
names(const ImportRead& read) {
    std::vector<std::string> out;
    out.reserve(read.tables.size());
    for (const ImportTable& table : read.tables) {
        out.push_back(table.name + "@" + std::to_string(table.line));
    }
    return out;
}

bool
parsing() {
    std::string why;
    const std::optional<ImportRead> read = loupe::project::parse_import_read(READ_JSON, &why);
    if (!read) {
        return check(false, "the read's JSON parses: " + why);
    }
    bool ok = check(read->valid && read->error.empty() && read->file == fs::path("/p/mesh.import.toml"),
                    "valid, no error, its file");
    const std::vector<std::string> order = {"@1",
                                            "source@3",
                                            "geometry@7",
                                            "geometry.simplify@8",
                                            "geometry.probes@9",
                                            "variants[0]@11",
                                            "variants[0].fit@14",
                                            "variants[1]@17"};
    ok &= check(names(*read) == order, "the tables in the file's order, each item of an array one, named from it");
    if (!ok) {
        return false;
    }
    ok &= check(said(read->tables[0]) == std::vector<std::string>{R"(note="top"@1)"}, "the keys before any table");
    ok &= check(said(read->tables[1])
                    == std::vector<std::string>{R"(path="source/mesh.obj"@4)", R"(credit="a \"quoted\" name"@5)"},
                "a table's keys in order, each with its line");
    ok &= check(read->tables[2].rows.empty() && read->tables[4].rows.empty(), "an empty table keeps its place");
    ok &= check(said(read->tables[3])
                    == std::vector<std::string>{"dense_edge=300.0@8", R"(props=["a", "b"]@8)", "seal_seams=false@8",
                                                "share=0.13@8", R"(back="a\\b"@8)", "none=[]@8", "bare={}@8",
                                                "on=true@8"},
                "each value as TOML writes it: a float keeps its point, a string its escapes");
    ok &= check(said(read->tables[5]) == std::vector<std::string>{R"(name="full"@12)", "triangles=33178@13"}
                    && said(read->tables[6]) == std::vector<std::string>{"steps=[{a = 1, b = 0.5}]@15"},
                "an item's keys, then its own table");
    return ok;
}

bool
invalid() {
    nlohmann::json json = nlohmann::json::parse(READ_JSON);
    json["valid"] = false;
    json["error"] = "geometry.probes shapes a fit, which needs geometry.simplify";
    std::string why;
    const std::optional<ImportRead> read = loupe::project::parse_import_read(json.dump(), &why);
    bool ok =
        check(read && !read->valid && read->error == "geometry.probes shapes a fit, which needs geometry.simplify",
              "an invalid file reads, not valid, with its refusal: " + why);
    ok &= check(read && read->tables.size() == 8 && read->tables[1].rows.size() == 2, "and keeps its rows");
    // A file that is not TOML: import_edit.py gives no tables.
    const std::optional<ImportRead> not_toml = loupe::project::parse_import_read(
        R"({"file": "f", "valid": false, "error": "Expected '='", "keys": [], "tables": []})", &why);
    ok &= check(not_toml && !not_toml->valid && not_toml->error == "Expected '='" && not_toml->tables.empty(),
                "a file that is not TOML: not valid, its error, no tables");

    for (const char* bad : {"not json", "[]", R"({"valid": true})", R"({"file": "f", "valid": true, "error": null,
         "keys": [], "tables": [{"name": "t", "line": 1, "keys": [{"key": 1, "value": 2, "line": 1}]}]})"}) {
        why.clear();
        const bool refused = !loupe::project::parse_import_read(bad, &why) && !why.empty();
        ok &= check(refused, "JSON of another shape is refused: " + why);
    }
    return ok;
}

// toml_value_text: each value as a click on its row copies it, and a key the
// file lacks or a file that does not parse refused.
bool
values(const fs::path& out) {
    const fs::path file = out / "values" / "values.toml";
    fs::create_directories(file.parent_path());
    loupe::test::write_file(file, VALUES_TOML);
    bool ok = true;
    const std::array<std::array<const char*, 2>, 7> wanted = {{
        {"note", R"("a \"quoted\" name")"},
        {"geometry.simplify.dense_edge", "300.0"},
        {"geometry.simplify.seal_seams", "false"},
        {"geometry.simplify.props", R"(["a", "b"])"},
        {"geometry.simplify.alpha", "{keep = 0.5, drop = 1}"},
        {"variants[0].triangles", "33178"},
        {"variants[1].name", R"("half")"},
    }};
    for (const auto& [key, text] : wanted) {
        std::string why;
        const std::optional<std::string> value = loupe::project::toml_value_text(file, key, &why);
        ok &= check(value == text, std::string(key) + " reads as " + text + ": " + value.value_or(why));
    }
    for (const char* missing : {"geometry.simplify.none", "variants[2].name", "note.deeper"}) {
        std::string why;
        const bool refused =
            !loupe::project::toml_value_text(file, missing, &why) && why.find(missing) != std::string::npos;
        ok &= check(refused, std::string("a key the file lacks is refused, named: ") + why);
    }
    const fs::path garbled = out / "values" / "garbled.toml";
    loupe::test::write_file(garbled, "[source\n");
    std::string why;
    ok &= check(!loupe::project::toml_value_text(garbled, "source", &why) && !why.empty(),
                "a file that does not parse is refused: " + why);
    return ok;
}

bool
shown() {
    using loupe::project::shown_import;
    const Asset lone{.path = "/p/lone.obj", .root = 0, .kind = AssetKind::Source, .imports = {}, .used_by = {}};
    bool ok = check(!shown_import(lone, {}), "a source no import names shows none");
    const Asset shared{.path = "/p/shared.obj",
                       .root = 0,
                       .kind = AssetKind::Source,
                       .imports = {"/p/a.import.toml", "/p/b.import.toml"},
                       .used_by = {}};
    ok &= check(shown_import(shared, {}) == fs::path("/p/a.import.toml"), "a source several name: the first");
    ok &= check(shown_import(shared, "/p/b.import.toml") == fs::path("/p/b.import.toml"), "or the one picked");
    ok &= check(shown_import(shared, "/p/other.import.toml") == fs::path("/p/a.import.toml"),
                "a pick of none of its imports: the first");
    const Asset import{.path = "/p/a.import.toml", .root = 0, .kind = AssetKind::Import, .imports = {}, .used_by = {}};
    ok &= check(shown_import(import, "/p/b.import.toml") == fs::path("/p/a.import.toml"), "an import shows its own");
    const Asset scene{.path = "/p/s.scene.toml", .root = 0, .kind = AssetKind::Scene, .imports = {}, .used_by = {}};
    ok &= check(!shown_import(scene, {}), "any other kind shows none");
    return ok;
}

// Each row of `read` reads from `file` through toml_value_text as the tool
// gives it: what a recipe expects of a copied row is what the Inspector copies.
bool
read_as_shown(const ImportRead& read, const fs::path& file) {
    bool ok = true;
    for (const ImportTable& table : read.tables) {
        for (const ImportRow& row : table.rows) {
            const std::string key = table.name.empty() ? row.key : table.name + "." + row.key;
            std::string why;
            const std::optional<std::string> value = loupe::project::toml_value_text(file, key, &why);
            ok &= check(value == row.value,
                        key + " reads from the file as the tool gives it: " + row.value + " vs " + value.value_or(why));
        }
    }
    return ok;
}

// The real tool: MESH_IMPORT's tables in the file's order, and a copy made
// invalid that still shows its rows.
bool
tool(const fs::path& out) {
    if (!loupe::pinned_tools()) {
        return check(true, "no pinned checkout: import_edit.py is not run");
    }
    const fs::path mesh = out / "mesh" / "mesh.import.toml";
    fs::create_directories(mesh.parent_path());
    loupe::test::write_file(mesh, MESH_IMPORT);
    std::string why;
    const std::optional<ImportRead> read = loupe::project::read_import(mesh, out, &why);
    const bool valid = read && read->valid && same(read->file, mesh);
    bool ok = check(valid, "the import reads, valid: " + why);
    if (read) {
        const std::vector<std::string> order = {
            "source@1", "output@5", "geometry@8", "geometry.alpha_mask@9", "geometry.cards@10", "variants[0]@12"};
        ok &= check(names(*read) == order, "its tables in its order");
        ok &= read_as_shown(*read, mesh);
    }
    // An unknown key: import_settings refuses it, the read keeps it.
    const fs::path broken = out / "broken" / "mesh.import.toml";
    fs::create_directories(broken.parent_path());
    loupe::test::write_file(broken, std::string(MESH_IMPORT) + "\n[output2]\nscale = 2\n");
    why.clear();
    const std::optional<ImportRead> bad = loupe::project::read_import(broken, out, &why);
    ok &=
        check(bad && !bad->valid && !bad->error.empty() && !bad->tables.empty() && bad->tables.back().name == "output2"
                  && said(bad->tables.back())
                         == std::vector<std::string>{"scale=2@"
                                                     + std::to_string(
                                                         loupe::test::lines(loupe::test::read_file(broken)).size())},
              "an invalid copy reads, not valid, with every row: " + (bad ? bad->error : why));
    // Not TOML: the real tool reads it, not valid, with no tables.
    const fs::path garbled = out / "garbled" / "garbled.import.toml";
    fs::create_directories(garbled.parent_path());
    loupe::test::write_file(garbled, "[source\n");
    why.clear();
    const std::optional<ImportRead> not_toml = loupe::project::read_import(garbled, out, &why);
    ok &= check(not_toml && !not_toml->valid && !not_toml->error.empty() && not_toml->tables.empty(),
                "a file that is not TOML reads, not valid, no tables: " + (not_toml ? not_toml->error : why));
    why.clear();
    const bool refused = !loupe::project::read_import(out / "missing.import.toml", out, &why) && !why.empty();
    ok &= check(refused, "a file that is not there is refused: " + why);
    return ok;
}

int
run(int argc, char** argv) {
    const std::optional<fs::path> dir = loupe::test::out_dir(argc, argv, TEST);
    if (!dir) {
        return 2;
    }
    // Every part runs, whatever an earlier one says.
    const std::array passed = {parsing(), invalid(), values(*dir), shown(), tool(*dir)};
    return std::ranges::all_of(passed, std::identity{}) ? 0 : 1;
}

} // namespace

int
main(int argc, char** argv) {
    try {
        return run(argc, argv);
    } catch (const std::exception& error) {
        std::fprintf(stderr, "%s: FAILED by an exception: %s\n", TEST, error.what());
        return 1;
    }
}
