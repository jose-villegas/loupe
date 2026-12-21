// Objects added to, taken out of, copied and renamed in a .scene.toml, as
// edits of its text: every line that is not the object's keeps its bytes,
// comments and layout. autana's scene_edit.py reads no scene that draws no
// mesh, so it cannot make a scene's first object; it still judges the result,
// as it reads each scene the window opens.
#pragma once

#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace loupe::editor {

// `wanted`, its characters autana takes in a name alone, with a number after
// it when the scene `text` has that name: what a new object is called.
std::string free_object_name(const std::string& text, std::string_view wanted);

// Each gives the scene's text after the edit; none, with `why` set, when
// `text` does not parse, lists its objects inline, has one without a name or
// with its tables apart, or the edit is refused, as is a copy or another name
// for an object with bake = true.

// With the object `lines` after its last; they begin with [[objects]].
std::optional<std::string> with_object(const std::string& text, const std::vector<std::string>& lines,
                                       std::string* why);
// Without `name` and every object under it; refused for one that a director or a
// constraint left in the scene names, and for the scene's last object.
std::optional<std::string> without_object(const std::string& text, const std::string& name, std::string* why);
// With `name`'s own object again as `copy`, right after it, with the same parent.
std::optional<std::string> with_copy(const std::string& text, const std::string& name, const std::string& copy,
                                     std::string* why);
// With `name` called `to`, in its object, its children's `parent`, and each director and constraint that names it.
std::optional<std::string> with_renamed(const std::string& text, const std::string& name, const std::string& to,
                                        std::string* why);

} // namespace loupe::editor
