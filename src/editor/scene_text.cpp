#include "editor/scene_text.hpp"

#include <algorithm>
#include <array>
#include <format>
#include <map>
#include <set>
#include <toml++/toml.hpp>
#include <utility>

#include "project/authoring.hpp"
#include "project/new_import.hpp"

namespace loupe::editor {

namespace {

constexpr std::string_view OBJECTS = "objects";
constexpr std::string_view NAME = "name";
constexpr std::string_view PARENT = "parent";
// The components that follow other objects, by the target of each of their sources.
constexpr std::array<std::string_view, 2> CONSTRAINTS = {"position_constraint", "aim_constraint"};

// The line, from 0, of each table's header, to the object it is in; null for a table of the scene's own.
using Headers = std::map<size_t, const toml::table*>;

// A scene's text by line, each with its end, and as parsed.
struct Scene {
    std::vector<std::string> lines;
    toml::table table;
    const toml::array* objects = nullptr;
    Headers headers;
};

// Lines [first, last) of a scene.
struct Span {
    size_t first = 0, last = 0;
};

std::vector<std::string>
split(const std::string& text) {
    std::vector<std::string> lines;
    for (size_t at = 0; at < text.size();) {
        const size_t end = std::min(text.find('\n', at), text.size() - 1) + 1;
        lines.push_back(text.substr(at, end - at));
        at = end;
    }
    return lines;
}

std::string
joined(const std::vector<std::string>& lines) {
    std::string text;
    for (const std::string& line : lines) {
        text += line;
    }
    return text;
}

// The end its lines have: a scene written on Windows keeps its own.
std::string
line_end(const std::string& text) {
    return text.find("\r\n") == std::string::npos ? "\n" : "\r\n";
}

// Adds the headers of `node` and of the tables in it, all in `owner`.
void
add_headers(const toml::node& node, const toml::table* owner, Headers& headers) {
    if (const toml::array* array = node.as_array()) {
        for (const toml::node& each : *array) {
            add_headers(each, owner, headers);
        }
    } else if (const toml::table* table = node.as_table(); table != nullptr && !table->is_inline()) {
        headers.emplace(table->source().begin.line - 1, owner);
        for (const auto& [key, value] : *table) {
            add_headers(value, owner, headers);
        }
    }
}

Headers
headers_of(const Scene& scene) {
    Headers headers;
    for (const auto& [key, node] : scene.table) {
        if (&node != scene.objects) {
            add_headers(node, nullptr, headers);
        }
    }
    for (const toml::node& object : *scene.objects) {
        add_headers(object, object.as_table(), headers);
    }
    return headers;
}

// Why an object's lines are not one block: a table of it comes after another's. Empty when all are.
std::string
apart(const Headers& headers) {
    std::set<const toml::table*> seen;
    const toml::table* last = nullptr;
    for (const auto& [line, owner] : headers) {
        if (owner != nullptr && owner != last && !seen.insert(owner).second) {
            return std::format("line {}: a table of {} is apart from its others: put it with them", line + 1,
                               (*owner)[NAME].value_or(std::string()));
        }
        last = owner;
    }
    return "";
}

std::optional<Scene>
parsed(const std::string& text, std::string* why) {
    toml::parse_result result = toml::parse(text);
    if (!result) {
        *why = std::format("line {}: {}", result.error().source().begin.line, result.error().description());
        return std::nullopt;
    }
    Scene scene{.lines = split(text), .table = std::move(result).table(), .objects = nullptr, .headers = {}};
    scene.objects = scene.table[OBJECTS].as_array();
    const bool tables = scene.objects != nullptr && std::ranges::all_of(*scene.objects, [](const toml::node& node) {
                            return node.is_table() && !node.as_table()->is_inline();
                        });
    if (!tables) {
        *why = "its objects are not [[objects]] tables";
        return std::nullopt;
    }
    if (!std::ranges::all_of(*scene.objects,
                             [](const toml::node& node) { return (*node.as_table())[NAME].is_string(); })) {
        *why = "an object of it has no name";
        return std::nullopt;
    }
    scene.headers = headers_of(scene);
    if (std::string split_up = apart(scene.headers); !split_up.empty()) {
        *why = std::move(split_up);
        return std::nullopt;
    }
    return scene;
}

// `text` when it still parses as a scene, its names each used once; what every edit ends with.
std::optional<std::string>
checked(std::string text, std::string* why) {
    const std::optional<Scene> scene = parsed(text, why);
    if (!scene) {
        return std::nullopt;
    }
    std::set<std::string> names;
    for (const toml::node& object : *scene->objects) {
        const std::string name = (*object.as_table())[NAME].value_or(std::string());
        if (!names.insert(name).second) {
            *why = std::format("the scene has a {} already", name);
            return std::nullopt;
        }
    }
    return text;
}

const toml::table*
object_named(const Scene& scene, const std::string& name) {
    for (const toml::node& object : *scene.objects) {
        if ((*object.as_table())[NAME].value<std::string>() == name) {
            return object.as_table();
        }
    }
    return nullptr;
}

// object_named(), said in `why` when there is none.
const toml::table*
wanted_object(const Scene& scene, const std::string& name, std::string* why) {
    const toml::table* object = object_named(scene, name);
    if (object == nullptr) {
        *why = std::format("the scene has no object {}", name);
    }
    return object;
}

// wanted_object(), to be called `to` or copied as it: none, too, with `why` set, for a name no object can have,
// and for one baked: its baked mesh goes by its name, and the pack tool refuses a scene without it.
const toml::table*
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the object, then the name it is to have.
object_to_name(const Scene& scene, const std::string& name, const std::string& to, std::string* why) {
    const toml::table* object = wanted_object(scene, name, why);
    if (object != nullptr) {
        *why = project::object_name_refused(to);
    }
    if (object != nullptr && why->empty() && (*object)["mesh_renderer"]["bake"].value_or(false)) {
        *why = std::format("{} has bake = true, and its baked lighting goes by its name alone", name);
    }
    return why->empty() ? object : nullptr;
}

bool
is_comment(const std::string& line) {
    const size_t first = line.find_first_not_of(" \t");
    return first != std::string::npos && line[first] == '#';
}

// The line the table headed on `header` begins on: that of the comment right
// above it, but one that opens the file, which is the file's own.
size_t
begins(const Scene& scene, size_t header) {
    size_t first = header;
    while (first > 0 && is_comment(scene.lines[first - 1])) {
        first--;
    }
    return first == 0 ? header : first;
}

// `object`'s lines: its comment, its header and all up to the next table that is not its own.
Span
span_of(const Scene& scene, const toml::table& object) {
    const size_t header = object.source().begin.line - 1;
    const auto next = std::find_if(scene.headers.upper_bound(header), scene.headers.end(),
                                   [&object](const auto& each) { return each.second != &object; });
    return {.first = begins(scene, header),
            .last = next == scene.headers.end() ? scene.lines.size() : begins(scene, next->first)};
}

// The byte `column`, counted from 1 in characters, is at in `line`.
size_t
byte_at(const std::string& line, size_t column) {
    constexpr unsigned char CONTINUES = 0x80, TOP_TWO = 0xC0;
    size_t at = 0;
    for (size_t character = 1; character < column && at < line.size(); character++) {
        at++;
        while (at < line.size() && (static_cast<unsigned char>(line[at]) & TOP_TWO) == CONTINUES) {
            at++;
        }
    }
    return at;
}

// Writes `to` over the string `value`, which is on one line.
void
write_over(std::vector<std::string>& lines, const toml::node& value, const std::string& to) {
    const toml::source_region& at = value.source();
    std::string& line = lines[at.begin.line - 1];
    const size_t first = byte_at(line, at.begin.column);
    line.replace(first, byte_at(line, at.end.column) - first, std::format("\"{}\"", to));
}

// A string of an object that names another, and what the object does with it.
struct Naming {
    const toml::node* value;
    std::string_view does;
};

// Every string of `object` that names another but its parent: the objects its
// director binds, and those its constraints follow.
std::vector<Naming>
names_others(const toml::table& object) {
    std::vector<Naming> found;
    if (const toml::table* bind = object["director"]["bind"].as_table()) {
        for (const auto& [role, target] : *bind) {
            found.push_back({.value = &target, .does = "binds"});
        }
    }
    for (const std::string_view constraint : CONSTRAINTS) {
        const auto held = object[constraint];
        const toml::array* sources = held["sources"].as_array();
        for (size_t i = 0; sources != nullptr && i < sources->size(); i++) {
            found.push_back({.value = (*sources)[i].at_path("target").node(), .does = "follows"});
        }
        found.push_back({.value = held["world_up_object"].node(), .does = "follows"});
    }
    std::erase_if(found, [](const Naming& each) { return each.value == nullptr; });
    return found;
}

// `name` and every object under it.
std::set<std::string>
family(const Scene& scene, const std::string& name) {
    std::set<std::string> found = {name};
    for (size_t before = 0; before != found.size();) {
        before = found.size();
        for (const toml::node& node : *scene.objects) {
            const toml::table& object = *node.as_table();
            if (found.contains(object[PARENT].value_or(std::string()))) {
                found.insert(object[NAME].value_or(std::string()));
            }
        }
    }
    return found;
}

// The object outside `leaving` that names one of them, and which; empty for none.
std::string
still_named(const Scene& scene, const std::set<std::string>& leaving) {
    for (const toml::node& node : *scene.objects) {
        const toml::table& object = *node.as_table();
        const std::string name = object[NAME].value_or(std::string());
        if (leaving.contains(name)) {
            continue;
        }
        for (const Naming& each : names_others(object)) {
            if (const std::string held = each.value->value_or(std::string()); leaving.contains(held)) {
                return std::format("{} {} {}", name, each.does, held);
            }
        }
    }
    return "";
}

} // namespace

std::string
free_object_name(const std::string& text, std::string_view wanted) {
    const std::string base = project::identifier_from(wanted);

    std::string why;
    const std::optional<Scene> scene = parsed(text, &why);
    std::string name = base;
    for (int i = 2; scene && object_named(*scene, name) != nullptr; i++) {
        name = std::format("{}_{}", base, i);
    }
    return name;
}

std::optional<std::string>
with_object(const std::string& text, const std::vector<std::string>& lines, std::string* why) {
    const std::optional<Scene> scene = parsed(text, why);
    if (!scene) {
        return std::nullopt;
    }
    const std::string end = line_end(text);
    size_t at = scene->lines.size();
    if (!scene->objects->empty()) {
        at = span_of(*scene, *scene->objects->back().as_table()).last;
    }
    std::vector<std::string> out(scene->lines.begin(), scene->lines.begin() + static_cast<std::ptrdiff_t>(at));
    if (!out.empty() && !out.back().ends_with('\n')) {
        out.back() += end;
    }
    const auto blank = [](const std::string& line) { return line.find_first_not_of(" \t\r\n") == std::string::npos; };
    if (!out.empty() && !blank(out.back())) {
        out.push_back(end);
    }
    for (const std::string& line : lines) {
        out.push_back(line + end);
    }
    if (at < scene->lines.size()) {
        out.push_back(end);
        out.insert(out.end(), scene->lines.begin() + static_cast<std::ptrdiff_t>(at), scene->lines.end());
    }
    return checked(joined(out), why);
}

std::optional<std::string>
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the scene, then the object.
without_object(const std::string& text, const std::string& name, std::string* why) {
    const std::optional<Scene> scene = parsed(text, why);
    if (!scene || wanted_object(*scene, name, why) == nullptr) {
        return std::nullopt;
    }
    const std::set<std::string> leaving = family(*scene, name);
    if (*why = still_named(*scene, leaving); !why->empty()) {
        return std::nullopt;
    }
    if (leaving.size() == scene->objects->size()) {
        *why = "a scene keeps one object";
        return std::nullopt;
    }
    std::vector<bool> kept(scene->lines.size(), true);
    for (const std::string& each : leaving) {
        const Span span = span_of(*scene, *object_named(*scene, each));
        std::fill(kept.begin() + static_cast<std::ptrdiff_t>(span.first),
                  kept.begin() + static_cast<std::ptrdiff_t>(span.last), false);
    }
    std::string out;
    for (size_t i = 0; i < kept.size(); i++) {
        out += kept[i] ? scene->lines[i] : "";
    }
    return checked(std::move(out), why);
}

std::optional<std::string>
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the object, then its copy.
with_copy(const std::string& text, const std::string& name, const std::string& copy, std::string* why) {
    const std::optional<Scene> scene = parsed(text, why);
    if (!scene) {
        return std::nullopt;
    }
    const toml::table* object = object_to_name(*scene, name, copy, why);
    if (object == nullptr) {
        return std::nullopt;
    }
    const Span span = span_of(*scene, *object);
    std::vector<std::string> renamed = scene->lines;
    write_over(renamed, *object->get(NAME), copy);
    std::vector<std::string> block(renamed.begin() + static_cast<std::ptrdiff_t>(span.first),
                                   renamed.begin() + static_cast<std::ptrdiff_t>(span.last));
    std::vector<std::string> out = scene->lines;
    const std::string end = line_end(text);
    if (!out[span.last - 1].ends_with('\n')) {
        out[span.last - 1] += end;
    }
    // Where the object ends the file no blank line parts it from its copy.
    if (span.last == out.size()) {
        block.insert(block.begin(), end);
    }
    out.insert(out.begin() + static_cast<std::ptrdiff_t>(span.last), block.begin(), block.end());
    return checked(joined(out), why);
}

std::optional<std::string>
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the old name, then the new.
with_renamed(const std::string& text, const std::string& name, const std::string& to, std::string* why) {
    std::optional<Scene> scene = parsed(text, why);
    if (!scene) {
        return std::nullopt;
    }
    const toml::table* object = object_to_name(*scene, name, to, why);
    if (object == nullptr) {
        return std::nullopt;
    }
    // Every string that names it, the last in the text first, so a change moves none still to come.
    std::vector<const toml::node*> naming = {object->get(NAME)};
    const auto add = [&](const toml::node* value) {
        if (value != nullptr && value->value<std::string>() == name) {
            naming.push_back(value);
        }
    };
    for (const toml::node& node : *scene->objects) {
        add(node.as_table()->get(PARENT));
        for (const Naming& each : names_others(*node.as_table())) {
            add(each.value);
        }
    }
    const auto place = [](const toml::node* node) {
        return std::pair(node->source().begin.line, node->source().begin.column);
    };
    std::ranges::sort(naming, std::ranges::greater{}, place);
    for (const toml::node* value : naming) {
        write_over(scene->lines, *value, to);
    }
    return checked(joined(scene->lines), why);
}

} // namespace loupe::editor
