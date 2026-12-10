#include "storyboard/recipe.hpp"

#include <algorithm>
#include <cstddef>
#include <format>
#include <fstream>
#include <iterator>
#include <sstream>

#include <yaml-cpp/yaml.h>

#include "paths.hpp"
#include "storyboard/check.hpp"

namespace loupe::storyboard {

namespace {

// The key that labels a step.
constexpr const char NAME[] = "name";
// The step that puts another recipe's steps in its place, and how deep
// includes may nest before one is taken for a loop.
constexpr const char INCLUDE[] = "loupe.include";
constexpr int INCLUDE_DEPTH = 8;

// A YAML node as JSON. Scalars stay strings, as YAML gives no type the
// step's reader could trust: the reader asks for what it needs.
nlohmann::json
to_json(const YAML::Node& node) {
    switch (node.Type()) {
        case YAML::NodeType::Sequence: {
            nlohmann::json list = nlohmann::json::array();
            for (const YAML::Node& item : node) {
                list.push_back(to_json(item));
            }
            return list;
        }
        case YAML::NodeType::Map: {
            nlohmann::json map = nlohmann::json::object();
            for (const auto& entry : node) {
                map[entry.first.as<std::string>()] = to_json(entry.second);
            }
            return map;
        }
        case YAML::NodeType::Scalar: return node.Scalar();
        default: return nullptr;
    }
}

} // namespace

std::string
Item::label() const {
    if (raw.contains(NAME) && raw[NAME].is_string()) {
        return raw[NAME].get<std::string>();
    }
    return key;
}

namespace {

// One step of the recipe `name`; none, with `why` set at its line, for one
// that is not a map of one loupe.* key, a name and a check that can be checked.
std::optional<Item>
parse_step(const YAML::Node& step, const std::string& name, std::string* why) {
    const int line = step.Mark().line + 1;
    if (!step.IsMap()) {
        *why = std::format("{}:{}: a step is a map, such as {{loupe.wait: 4}}", name, line);
        return std::nullopt;
    }
    Item item{.raw = to_json(step), .key = "", .file = name, .line = line};
    size_t keys = 0;
    for (const auto& [key, value] : item.raw.items()) {
        if (key != NAME && key != CHECK_KEY) {
            item.key = key;
            keys++;
        }
    }
    if (keys != 1 || !item.key.starts_with(LOUPE_KEY_PREFIX)) {
        *why = std::format("{}:{}: a step is one {}* key, and a name and a check if it has them", name, line,
                           LOUPE_KEY_PREFIX);
        return std::nullopt;
    }
    const std::optional<std::string> refused =
        item.raw.contains(CHECK_KEY) ? check_refused(item.raw[CHECK_KEY]) : std::nullopt;
    if (refused) {
        *why = std::format("{}:{}: {}", name, line, *refused);
        return std::nullopt;
    }
    return item;
}

} // namespace

std::optional<std::vector<Item>>
parse_recipe(const std::string& text, const std::filesystem::path& path, std::string* why) {
    const std::string name = utf8(path);
    YAML::Node root;
    try {
        root = YAML::Load(text);
    } catch (const YAML::Exception& error) {
        *why = std::format("{}:{}: {}", name, error.mark.line + 1, error.msg);
        return std::nullopt;
    }
    if (!root.IsSequence()) {
        *why = std::format("{}: a recipe is a list of steps", name);
        return std::nullopt;
    }
    std::vector<Item> items;
    for (const YAML::Node& step : root) {
        std::optional<Item> item = parse_step(step, name, why);
        if (!item) {
            return std::nullopt;
        }
        items.push_back(std::move(*item));
    }
    return items;
}

namespace {

// The steps of the recipe at `path`, each loupe.include in them replaced by
// the steps of the file it names, relative to `path`, `depth` includes deep.
std::optional<std::vector<Item>>
load_steps(const std::filesystem::path& path, int depth, std::string* why) {
    const std::ifstream file(path, std::ios::binary);
    if (!file) {
        *why = std::format("cannot read {}", utf8(path));
        return std::nullopt;
    }
    std::ostringstream text;
    text << file.rdbuf();
    std::optional<std::vector<Item>> steps = parse_recipe(text.str(), path, why);
    if (!steps) {
        return std::nullopt;
    }
    std::vector<Item> out;
    for (Item& item : *steps) {
        if (item.key != INCLUDE) {
            out.push_back(std::move(item));
            continue;
        }
        const nlohmann::json& named = item.raw[INCLUDE];
        if (!named.is_string() || depth >= INCLUDE_DEPTH) {
            *why = std::format("{}:{}: {} takes a recipe file, included no more than {} deep", utf8(path), item.line,
                               INCLUDE, INCLUDE_DEPTH);
            return std::nullopt;
        }
        std::optional<std::vector<Item>> included =
            load_steps(path.parent_path() / from_utf8(named.get<std::string>()), depth + 1, why);
        if (!included) {
            return std::nullopt;
        }
        std::ranges::move(*included, std::back_inserter(out));
    }
    return out;
}

} // namespace

std::optional<Recipe>
load_recipe(const std::filesystem::path& path, std::string* why) {
    std::optional<std::vector<Item>> steps = load_steps(path, 0, why);
    if (!steps) {
        return std::nullopt;
    }
    return Recipe{.path = path, .steps = std::move(*steps)};
}

} // namespace loupe::storyboard
