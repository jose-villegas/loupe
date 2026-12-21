// A scene's text edited: an object added, taken out with those under it, copied
// and renamed everywhere it is named, every other line keeping its bytes; and
// the edits that are refused.
#include <optional>
#include <string>
#include <vector>

#include "checks.hpp"
#include "editor/scene_text.hpp"

namespace {

using loupe::editor::free_object_name;
using loupe::editor::with_copy;
using loupe::editor::with_object;
using loupe::editor::with_renamed;
using loupe::editor::without_object;

loupe::test::Tally check{.test = "scene_text_test"};

const std::string SCENE = "# The yard. [not a header]\n"
                          "[[objects]]\n"
                          "name = \"yard\" # its ground\n"
                          "\n"
                          "# The dog\n"
                          "[[objects]]\n"
                          "name = \"dog\"\n"
                          "parent = \"yard\"\n"
                          "position = [\n"
                          "    [1.0, 2.0, 3.0][0], 0.0, 0.0,\n"
                          "]\n";
const std::string YARD = "# The yard. [not a header]\n"
                         "[[objects]]\n"
                         "name = \"yard\" # its ground\n"
                         "\n";
const std::string DOG = "# The dog\n"
                        "[[objects]]\n"
                        "name = \"dog\"\n"
                        "parent = \"yard\"\n"
                        "position = [\n"
                        "    1.0,\n"
                        "    0.0, 0.0,\n"
                        "]\n"
                        "[objects.mesh_renderer]\n"
                        "mesh = \"dog.import.toml\"\n"
                        "\n";
const std::string COLLAR = "[[objects]]\n"
                           "name = 'collar'\n"
                           "parent = 'dog'\n"
                           "\n";
const std::string DIRECTOR = "[[objects]]\n"
                             "name = \"cut\"\n"
                             "[objects.director]\n"
                             "bind = { \"h\xC3\xA9ro\" = \"dog\", eye = \"yard\" }\n"
                             "\n";
const std::string WATCHER = "[[objects]]\n"
                            "name = \"watcher\"\n"
                            "[objects.aim_constraint]\n"
                            "world_up_object = \"yard\"\n"
                            "[[objects.aim_constraint.sources]]\n"
                            "target = \"dog\"\n"
                            "\n";
const std::string BAKED = "[[objects]]\n"
                          "name = \"wall\"\n"
                          "[objects.mesh_renderer]\n"
                          "mesh = \"wall.import.toml\"\n"
                          "bake = true\n";
const std::string SKY = "# Its light\n"
                        "[ambient]\n"
                        "intensity = 1.0\n";

// `got` is `wanted`; said with what came instead.
void
is(const std::optional<std::string>& got, const std::string& wanted, const std::string& what, const std::string& why) {
    check(got == wanted, what + (got == wanted ? "" : ": " + (got ? "got\n" + *got : "refused, " + why)));
}

// Refused, for the reason that says `wanted`: a refusal for another hides the one under test.
void
refused(const std::optional<std::string>& got, const std::string& what, const std::string& wanted, std::string& why) {
    check(!got && why.find(wanted) != std::string::npos, what + " refused as " + wanted + ": " + why);
    why.clear();
}

void
added() {
    std::string why;
    const std::vector<std::string> lines = {"[[objects]]", "name = \"cat\""};
    const std::string cat = "[[objects]]\nname = \"cat\"\n";
    is(with_object(YARD + DOG + SKY, lines, &why), YARD + DOG + cat + "\n" + SKY, "added after the last object", why);
    is(with_object("[[objects]]\nname = \"a\"", lines, &why), "[[objects]]\nname = \"a\"\n\n" + cat,
       "added to a file with no last line end", why);
    is(with_object("[[objects]]\r\nname = \"a\"\r\n", lines, &why),
       "[[objects]]\r\nname = \"a\"\r\n\r\n[[objects]]\r\nname = \"cat\"\r\n", "a Windows file keeps its line ends",
       why);
    refused(with_object(YARD, {"[[objects]]", "name = \"yard\""}, &why), "a name twice", "has a yard already", why);
    refused(with_object("objects = [{name = \"a\"}]\n", lines, &why), "inline objects", "not [[objects]] tables", why);
    refused(with_object(SCENE, lines, &why), "a scene that does not parse", "line 10", why);
}

void
removed() {
    std::string why;
    is(without_object(YARD + DOG + COLLAR + SKY, "collar", &why), YARD + DOG + SKY, "one taken out", why);
    is(without_object(YARD + DOG + COLLAR + SKY, "dog", &why), YARD + SKY, "one taken out with those under it", why);
    refused(without_object(YARD + DOG + DIRECTOR, "dog", &why), "one a director binds", "cut binds dog", why);
    refused(without_object(YARD + DOG + WATCHER, "dog", &why), "one a constraint follows", "watcher follows dog", why);
    refused(without_object(YARD + DOG + WATCHER, "yard", &why), "one a constraint turns by", "watcher follows", why);
    is(without_object(YARD + DOG + WATCHER + SKY, "watcher", &why), YARD + DOG + SKY, "its own tables go with it", why);
    const std::string bake = "[bake]\nsamples = 4\n\n";
    const std::string more = "[bake.ao]\nrays = 8\n";
    is(without_object(bake + YARD + DOG + more, "dog", &why), bake + YARD + more,
       "a table of the scene's after the object, begun above it, stays", why);
    const std::string late = "[objects.camera]\nnear_z = 0.1\n";
    refused(without_object(YARD + DOG + SKY + late, "dog", &why), "one with a table after another's", "dog is apart",
            why);
    refused(with_object(YARD + DOG + SKY + late, {"[[objects]]", "name = \"cat\""}, &why),
            "one added before a table of the last", "dog is apart", why);
    refused(without_object(YARD + DOG + "[[objects]]\nparent = \"dog\"\n", "dog", &why), "one over a nameless",
            "has no name", why);
    refused(without_object(YARD + DOG, "yard", &why), "the last of a scene", "keeps one object", why);
    refused(without_object(YARD + DOG, "cat", &why), "one not there", "no object cat", why);
}

void
copied() {
    std::string why;
    std::string copy = DOG;
    copy.replace(copy.find("\"dog\""), 5, "\"dog_2\"");
    is(with_copy(YARD + DOG + SKY, "dog", "dog_2", &why), YARD + DOG + copy + SKY, "copied right after it", why);
    is(with_copy("[[objects]]\nname = \"a\"", "a", "b", &why), "[[objects]]\nname = \"a\"\n\n[[objects]]\nname = \"b\"",
       "copied at the end of the file", why);
    refused(with_copy(YARD + DOG, "dog", "yard", &why), "a copy by a name taken", "has a yard already", why);
    refused(with_copy(YARD + BAKED, "wall", "wall_2", &why), "a baked one's copy", "wall has bake = true", why);
}

void
renamed() {
    std::string why;
    std::string after = YARD + DOG + COLLAR + DIRECTOR;
    for (const std::string& old :
         {std::string("name = \"dog\""), std::string("parent = 'dog'"), std::string("\"h\xC3\xA9ro\" = \"dog\"")}) {
        const size_t at = after.find(old) + old.size() - 5;
        after.replace(at, 5, "\"hound\"");
    }
    is(with_renamed(YARD + DOG + COLLAR + DIRECTOR, "dog", "hound", &why), after,
       "renamed in its object, its child and its director, its mesh left alone", why);
    std::string watcher = WATCHER;
    watcher.replace(watcher.find("\"dog\""), 5, "\"hound\"");
    std::string hound = DOG;
    hound.replace(hound.find("\"dog\""), 5, "\"hound\"");
    is(with_renamed(YARD + DOG + WATCHER, "dog", "hound", &why), YARD + hound + watcher,
       "renamed in a constraint's sources", why);
    watcher = WATCHER;
    watcher.replace(watcher.find("\"yard\""), 6, "\"lawn\"");
    is(with_renamed("[[objects]]\nname = \"yard\"\n" + WATCHER, "yard", "lawn", &why),
       "[[objects]]\nname = \"lawn\"\n" + watcher, "renamed where a constraint turns by it", why);
    refused(with_renamed(YARD + DOG, "dog", "yard", &why), "a name taken", "has a yard already", why);
    refused(with_renamed(YARD + DOG, "dog", "two words", &why), "a name autana refuses", "cannot name an object", why);
    refused(with_renamed(YARD + BAKED, "wall", "fence", &why), "a baked one's name", "wall has bake = true", why);
    is(with_renamed(YARD + BAKED, "yard", "lawn", &why),
       "# The yard. [not a header]\n[[objects]]\nname = \"lawn\" # its ground\n\n" + BAKED, "one beside it renamed",
       why);
}

void
names() {
    check(free_object_name(YARD, "dog") == "dog", "a free name is kept");
    check(free_object_name(YARD + DOG, "dog") == "dog_2", "a taken one is numbered");
    check(free_object_name(YARD, "my dog.v2") == "my_dog_v2", "what autana refuses becomes _");
    check(free_object_name(YARD, "2nd") == "_2nd", "a first digit is put after _");
    check(free_object_name(YARD, "") == "object", "no name is object");
    check(free_object_name(YARD, std::string(80, 'a')).size() <= 31, "a long one is cut");
}

} // namespace

int
main() {
    added();
    removed();
    copied();
    renamed();
    names();
    return check.passed ? 0 : 1;
}
