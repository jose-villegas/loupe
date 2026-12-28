#include "project/new_import.hpp"

#include <algorithm>
#include <array>
#include <format>
#include <fstream>
#include <set>
#include <sstream>
#include <system_error>
#include <toml++/toml.hpp>

#include "failure.hpp"
#include "paths.hpp"
#include "project/authoring.hpp"
#include "project/project.hpp"
#include "project/toml_file.hpp"

namespace fs = std::filesystem;

namespace loupe::project {

namespace {

constexpr std::string_view IMPORT_SUFFIX = ".import.toml";
// What a mesh is called when its file's name holds nothing autana takes.
constexpr std::string_view NAMELESS = "object";
// The longest name autana takes, less room for the number that tells two apart.
constexpr size_t NAME_ROOM = 27;
// What autana's importer reads without another program.
constexpr std::array<std::string_view, 3> IMPORTED = {".obj", ".glb", ".fbx"};
// The importer asks who made a source; only the person adding it knows.
constexpr std::string_view CREDIT = "Not given: say who made this mesh, and its licence.";

// `text` as TOML writes a string.
std::string
toml_string(const std::string& text) {
    std::ostringstream out;
    out << toml::value<std::string>(text);
    return out.str();
}

std::string
slashed(const fs::path& path) {
    const std::u8string text = path.generic_u8string();
    return {text.begin(), text.end()};
}

// `source`'s extension, in lower case.
std::string
extension(const fs::path& source) {
    std::string out = utf8(source.extension());
    std::ranges::transform(out, out.begin(),
                           [](char c) { return c >= 'A' && c <= 'Z' ? static_cast<char>(c - 'A' + 'a') : c; });
    return out;
}

// Whether a line of the .obj `source` puts its faces on a material.
bool
names_material(const fs::path& source, const std::stop_token& stop) {
    constexpr std::string_view LINE = "\nusemtl ";
    constexpr size_t BLOCK = size_t{1} << 20U;
    std::ifstream in(source, std::ios::binary);
    std::string block(BLOCK, '\0');
    std::string text = "\n"; // what is searched: the end of the last block first, as the line may lie across two
    while (in && !stop.stop_requested()) {
        in.read(block.data(), static_cast<std::streamsize>(block.size()));
        text.append(block, 0, static_cast<size_t>(in.gcount()));
        if (text.find(LINE) != std::string::npos) {
            return true;
        }
        text.erase(0, text.size() - std::min(text.size(), LINE.size() - 1));
    }
    return false;
}

// The first variant the import `file` names; empty for one of none.
std::string
first_variant(const fs::path& file) {
    std::string unread; // the pack tool's to refuse
    const std::optional<toml::table> table = parse_file(file, &unread);
    return table ? table->at_path("variants[0].name").value_or(std::string()) : std::string();
}

// `name` as autana reads a material file: each byte a character, \ a /.
fs::path
texture_path(const std::string& name) {
    std::string text;
    for (const char c : name) {
        const auto byte = static_cast<unsigned char>(c);
        if (byte < 0x80) {
            text += c == '\\' ? '/' : c;
        } else {
            text += static_cast<char>(0xC0 | (byte >> 6));
            text += static_cast<char>(0x80 | (byte & 0x3F));
        }
    }
    return from_utf8(text);
}

// The names of the variants an import's `table` gives, in its order; none for an import of none.
std::vector<std::string>
variants_in(const toml::table& table) {
    std::vector<std::string> names;
    const toml::array* variants = table["variants"].as_array();
    for (size_t i = 0; variants != nullptr && i < variants->size(); i++) {
        names.push_back((*variants)[i].at_path("name").value_or(std::string()));
    }
    return names;
}

} // namespace

std::string
identifier_from(std::string_view wanted) {
    std::string name;
    for (const char c : wanted.substr(0, NAME_ROOM)) {
        name += is_identifier(std::string("_") + c) ? c : '_';
    }
    if (name.empty()) {
        return std::string(NAMELESS);
    }
    return is_identifier(name) ? name : "_" + name; // it starts with a digit
}

std::string
import_lacks(const fs::path& source) {
    const std::string name = utf8(source.filename());
    const std::string kind = extension(source);
    if (std::ranges::find(IMPORTED, kind) == IMPORTED.end()) {
        return std::format("autana does not import {}: export it as .glb, .fbx or .obj", name);
    }
    std::error_code error;
    if (!fs::is_regular_file(source, error)) {
        return std::format("{} is not there", name);
    }
    if (kind != ".obj") {
        return "";
    }
    const fs::path materials = fs::path(source).replace_extension(".mtl");
    if (!fs::is_regular_file(materials, error)) {
        return std::format("{} needs its materials beside it, in {}", name, utf8(materials.filename()));
    }
    return "";
}

std::string
import_refused(const fs::path& source, const std::stop_token& stop) {
    if (std::string why = import_lacks(source); !why.empty() || extension(source) != ".obj") {
        return why;
    }
    return names_material(source, stop)
               ? std::string()
               : std::format("{} has no usemtl line: autana draws only faces with a material", utf8(source.filename()));
}

std::vector<fs::path>
materials_of(const fs::path& source) {
    if (extension(source) != ".obj") {
        return {};
    }
    std::vector<fs::path> found = {fs::path(source).replace_extension(".mtl")};
    for (const std::string& line : read_lines(found.front())) {
        std::istringstream words(line);
        std::string key;
        std::string name;
        if (words >> key >> name && (key == "map_Kd" || key == "map_d")) {
            found.push_back(source.parent_path() / texture_path(name));
        }
    }
    return found;
}

std::vector<fs::path>
imports_in(const fs::path& folder) {
    std::vector<fs::path> found;
    std::error_code error;
    for (fs::directory_iterator it(folder, error), end; !error && it != end; it.increment(error)) {
        if (kind_of(it->path()) == AssetKind::Import && !hidden(it->path())) {
            found.push_back(it->path());
        }
    }
    std::ranges::sort(found);
    return found;
}

std::optional<fs::path>
source_of(const fs::path& import) {
    std::string unread; // the pack tool's to refuse
    const std::optional<toml::table> table = parse_file(import, &unread);
    const auto path = table ? (*table)["source"]["path"].value<std::string>() : std::nullopt;
    return path ? std::optional((import.parent_path() / from_utf8(*path)).lexically_normal()) : std::nullopt;
}

std::optional<std::vector<std::string>>
variant_names(const fs::path& import, std::string* why) {
    const std::optional<toml::table> table = parse_file(import, why);
    return table ? std::optional(variants_in(*table)) : std::nullopt;
}

std::vector<std::string>
mesh_names(const fs::path& import) {
    std::string unread;
    const std::optional<toml::table> table = parse_file(import, &unread);
    if (!table) {
        return {};
    }
    std::vector<std::string> names = variants_in(*table);
    if (names.empty()) {
        names.push_back((*table)["output"]["name"].value_or(std::string()));
    }
    return names;
}

std::optional<fs::path>
create_import(const fs::path& source, std::string* why, const std::stop_token& stop) {
    *why = import_refused(source, stop);
    if (stop.stop_requested()) {
        *why = "stopped";
    }
    if (!why->empty()) {
        return std::nullopt;
    }
    const std::string base = identifier_from(utf8(source.stem()));
    const fs::path folder = source.parent_path();
    std::set<std::string> taken; // in lower case, as Windows tells files apart
    for (const fs::path& import : imports_in(folder)) {
        if (const std::optional<fs::path> from = source_of(import); from && told_apart(*from) == told_apart(source)) {
            return import;
        }
        for (const std::string& mesh : mesh_names(import)) {
            taken.insert(lowered(mesh));
        }
    }
    std::string name = base;
    std::error_code error;
    for (int i = 2; taken.contains(lowered(name)) || fs::exists(folder / (name + std::string(IMPORT_SUFFIX)), error);
         i++) {
        name = std::format("{}_{}", base, i);
    }
    fs::path file = folder / (name + std::string(IMPORT_SUFFIX));
    if (!write_lines(file,
                     {
                         "[source]",
                         "path = " + toml_string(slashed(source.filename())),
                         "credit = " + toml_string(std::string(CREDIT)),
                         "",
                         "[output]",
                         "name = " + toml_string(name),
                     },
                     &error)) {
        *why = failure("Not made", error, file);
        return std::nullopt;
    }
    return file;
}

std::vector<std::string>
mesh_object(const std::string& name, const fs::path& import, const fs::path& folder) {
    const fs::path relative = import.lexically_normal().lexically_relative(folder.lexically_normal());
    std::vector<std::string> lines = {
        "[[objects]]",
        "name = " + toml_string(name),
        "",
        "[objects.mesh_renderer]",
        "mesh = " + toml_string(slashed(relative.empty() ? import : relative)), // another drive has no relative path
    };
    if (const std::string variant = first_variant(import); !variant.empty()) {
        lines.push_back("variant = " + toml_string(variant));
    }
    return lines;
}

} // namespace loupe::project
