#!/usr/bin/env python3
"""The manual's gate: every piece of Loupe a person meets has its page or row
in docs/, and every page or row names a piece Loupe still has.

The pieces are read from the source on each run, never from a list kept by
hand:

| Kind | Read from |
|---|---|
| window | visuals.hpp's window_id()s and named strings, and any ImGui::Begin("...") |
| menu | MenuItem and BeginMenu inside the menu bar, and the panels dock_panels.hpp's table names |
| control | every call of a function that takes `const char* label`, as imgui.h and Loupe's headers declare them |
| key | every ImGuiKey chord in Loupe's sources |
| mouse | every IsMouse*(ImGuiMouseButton_*) and IsItemClicked, the wheel and the right-click menus |
| kind | kind_name(), the suffix table and icon::of() |
| setting, file, project key | settings.txt's *_KEY= lines, the *_FILE and *_DIR names, PROJECT_KEYS |
| flag, storyboard flag | every literal options.cpp and loupe-storyboard's main.cpp hold that is a flag |
| state | About's status_line() |
| build option | option(LOUPE_*) and set(LOUPE_* ... CACHE) |
| recipe step | the loupe.* keys runner.cpp and recipe.cpp know |

A control whose label the gate cannot read, such as a name from the scene,
is a gap unless its call is marked `// manual: data` on its line or the one
before; so is a mouse query the gate cannot name. So is a window begun with an
x outside dock_panels.cpp, whose table the Window menu lists. A label with a literal on
one side and data on the other counts only the literal. Which window page a
control's row is on is not checked, and SeparatorText headings are layout,
not controls.

The docs side is read from tables: a table whose first header cell names a
kind (Item, Control, Keys, Mouse, Kind, Setting, File, Key, Flag, State,
Option, Step) lists that kind in its first column. One cell may name several,
split at ", "; backticks and ** are dropped. Only the pages named below are
read, so how-to pages stay free prose.

    manual_gate.py SOURCE_DIR       the self-test, then the check; exit 1 naming each gap
    manual_gate.py --self-test      the scanners on a snippet of each shape alone
"""

from __future__ import annotations

import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

# The pages each kind is documented on, under docs/.
REFERENCE = "reference"
WINDOWS = f"{REFERENCE}/windows"
PAGES = {
    "menu": [f"{REFERENCE}/Menus.md"],
    "key": [f"{REFERENCE}/Shortcuts.md"],
    "mouse": [f"{REFERENCE}/Shortcuts.md"],
    "kind": [f"{REFERENCE}/Asset-Kinds.md"],
    "setting": [f"{REFERENCE}/Settings.md"],
    "file": [f"{REFERENCE}/Settings.md"],
    "project key": [f"{REFERENCE}/Settings.md"],
    "flag": [f"{REFERENCE}/Command-Line.md"],
    "state": [f"{WINDOWS}/About.md"],
    "build option": ["start/Build.md"],
    "recipe step": ["development/Recipes.md"],
    "storyboard flag": ["development/Recipes.md"],
}
# The first header cell of the tables that list each kind.
HEADERS = {
    "menu": "Item",
    "control": "Control",
    "key": "Keys",
    "mouse": "Mouse",
    "kind": "Kind",
    "setting": "Setting",
    "file": "File",
    "project key": "Key",
    "flag": "Flag",
    "state": "State",
    "build option": "Option",
    "recipe step": "Step",
    "storyboard flag": "Flag",
}
# The menu scanner reads these, in the bar's order.
MENU_CALLS = {"BeginMenu", "MenuItem", "MenuItemEx"}
# A call marked so takes its label from data, such as the scene's object names.
DATA_MARK = "// manual: data"

STRING = re.compile(r'"((?:[^"\\]|\\.)*)"')
FLAG = re.compile(r'"(-{1,2}[a-z][-\w]*)"')
CHORD = re.compile(r"((?:ImGuiMod_\w+\s*\|\s*)*)ImGuiKey_(\w+)")
MENU_TOKENS = re.compile(r"ImGui::(BeginMenuBar|EndMenuBar|BeginMenu|EndMenu|MenuItemEx|MenuItem)\(")
# A mouse button as a gesture's name starts: the left button is the plain one.
BUTTONS = {"Left": "", "Right": "right ", "Middle": "middle "}
GESTURES = {
    "Clicked": "click",
    "DoubleClicked": "double-click",
    "Down": "drag",
    "Dragging": "drag",
    "DragPastThreshold": "drag",
    "Released": "release",
}
UNREAD = f"a control whose label the gate cannot read; give it one, or mark it {DATA_MARK!r}"

UNLISTED = "a window with an x that the Window menu does not list; give it a row in dock_panels.hpp"


@dataclass
class Pieces:
    """Each kind's pieces, each with where it was found."""

    found: dict[str, dict[str, str]] = field(default_factory=dict)

    def add(self, kind: str, piece: str, where: str) -> None:
        self.found.setdefault(kind, {}).setdefault(piece, where)


def line_of(text: str, at: int) -> int:
    return text.count("\n", 0, at) + 1


def arguments(text: str, start: int, first_only: bool = True) -> str:
    """The text of the call whose '(' is just before `start`: its first
    argument, or with `first_only` false all of them."""
    depth = 0
    i = start
    while i < len(text):
        c = text[i]
        if c == '"':
            i = STRING.match(text, i).end()
            continue
        if c in "([{":
            depth += 1
        elif c in ")]}":
            if depth == 0:
                return text[start:i]
            depth -= 1
        elif c == "," and depth == 0 and first_only:
            return text[start:i]
        i += 1
    return text[start:]


def joined_value(definition: str, names: dict[str, str]) -> str:
    """The text a built label spells: its literals and windows' .names in order, icons left out."""
    parts = re.finditer(r'"((?:[^"\\]|\\.)*)"|\b([A-Z][A-Z0-9_]*)\.name\b', definition)
    return "".join(m.group(1) if m.group(1) is not None else names.get(m.group(2), "") for m in parts)


def constants(text: str, names: dict[str, str]) -> dict[str, str]:
    """A file's constexpr strings, plain or built by any function of literals and .names, by name."""
    found = {}
    for m in re.finditer(r'constexpr\s+(?:const\s+)?char\s+(\w+)\[\]\s*=\s*"((?:[^"\\]|\\.)*)"', text):
        found[m.group(1)] = m.group(2)
    for m in re.finditer(r"constexpr\s+auto\s+(\w+)\s*=\s*(?:ui::)?\w+\(", text):
        found[m.group(1)] = joined_value(arguments(text, m.end(), first_only=False), names)
    return found


def arrays(sources: dict[str, str]) -> dict[str, list[str]]:
    """Every constexpr array of strings in the sources, by name: its `.name =` strings, or all of them."""
    found = {}
    for text in sources.values():
        for m in re.finditer(r"constexpr\s+std::array<[^;=]*>\s+(\w+)\s*=\s*\{", text):
            body = arguments(text, m.end(), first_only=False)
            named = re.findall(r'\.name\s*=\s*"([^"]*)"', body)
            found[m.group(1)] = named or STRING.findall(body)
    return found


def panel_table(text: str, names: dict[str, str]) -> list[str]:
    """The names of the panels dock_panels.hpp's table lists."""
    return [names[m] for m in re.findall(r"\.window = named\((\w+)\)", text)]


def looped(text: str, at: int, arg: str, arrs: dict[str, list[str]]) -> list[str]:
    """The strings of the array whose loop, begun above `at`, gives the name `arg` reads."""
    row = re.match(r"\s*(\w+)\.(?:\w+\.)*name\s*$", arg)
    loops = re.findall(rf"\b{row.group(1)}\s*:\s*(\w+)\)", text[:at]) if row else []
    return arrs.get(loops[-1], []) if loops else []


def label(raw: str) -> str:
    """A widget's label as the person reads it: its ID part dropped, a leading
    icon's {} dropped, each other {} or printf value shown as …."""
    text = raw.split("##", 1)[0]
    text = re.sub(r"^\{\}\s*", "", text)
    text = re.sub(r"\{[^}]*\}", "…", text)
    text = re.sub(r"%[-+ #0-9.]*[a-z]", "…", text)
    return " ".join(text.split())


def candidates(arg: str, consts: dict[str, str], names: dict[str, str]) -> list[str]:
    """The texts a call's first argument may be: each literal, window .name and constant it names."""
    out = []
    for m in re.finditer(r'"((?:[^"\\]|\\.)*)"|\b([A-Z][A-Z0-9_]*)\.name\b|\b([A-Z][A-Z0-9_]+)\b(?!\s*\[|\.icon\b)', arg):
        if m.group(1) is not None:
            out.append(m.group(1))
        elif m.group(2):
            out.append(names[m.group(2)])
        elif m.group(3) in consts:
            out.append(consts[m.group(3)])
    return out


def scan_names(visuals: str) -> dict[str, str]:
    """Each window_id(icon, "name") in visuals.hpp, and each string it spells out."""
    names = dict(re.findall(r'constexpr\s+auto\s+(\w+)\s*=\s*window_id\(\s*[^,]+,\s*"([^"]+)"\s*\);', visuals))
    names.update(re.findall(r'constexpr const char (\w+)\[\] = "([^"]+)";', visuals))
    return names


def label_calls(imgui_h: str, window_headers: list[str]) -> re.Pattern[str]:
    """A call of any function that takes a label: imgui.h's, as ImGui:: or a
    member (ImGuiTextFilter::Draw), and Loupe's own; the menu's left to the menu scanner."""
    imgui = set(re.findall(r"IMGUI_API\s+bool\s+(\w+)\(const char\*\s+label", imgui_h)) - MENU_CALLS
    own = {n for h in window_headers for n in re.findall(r"^\s*bool\s+(\w+)\(const char\*\s+label", h, re.M)}
    if not imgui:
        raise SystemExit("imgui.h declares no function taking a label: the gate's reading of it must follow")
    parts = [rf"(?:ImGui::|\.)(?:{'|'.join(sorted(imgui))})"]
    if own:
        parts.append(rf"(?<![\w:.])(?:ui::)?(?:{'|'.join(sorted(own))})")
    return re.compile(rf"(?:{'|'.join(parts)})\(")


def marked(text: str, at: int) -> bool:
    """Whether the call at `at` is marked as taking its label from data: on its
    line, or on a comment line just before it."""
    line_start = text.rfind("\n", 0, at) + 1
    end = text.find("\n", at)
    before = text[text.rfind("\n", 0, max(line_start - 1, 0)) + 1 : line_start].strip()
    return DATA_MARK in text[line_start : end if end >= 0 else len(text)] or (
        before.startswith("//") and DATA_MARK in before
    )


def scan_window_code(
    file: str, text: str, names: dict[str, str], arrs: dict[str, list[str]], calls: re.Pattern[str], pieces: Pieces
) -> list[str]:
    """A panel file's windows, menus, controls and mouse; the calls whose label it cannot read."""
    unread = []
    consts = constants(text, names)
    for m in re.finditer(r'ImGui::Begin\("([^"]+)"', text):
        if not marked(text, m.start()):
            pieces.add("window", label(m.group(1)) or m.group(1), f"{file}:{line_of(text, m.start())}")
    for m in re.finditer(r"ImGui::Begin\(", text):
        given = arguments(text, m.end(), first_only=False)[len(arguments(text, m.end())) + 1 :]
        if given and arguments(given, 0).strip() != "nullptr" and not file.endswith("/dock_panels.cpp"):
            unread.append(f"{file}:{line_of(text, m.start())}: {UNLISTED}")
    # Menus: MenuItems in the bar under their menu, the others controls.
    in_bar = False
    stack: list[str] = []
    for m in MENU_TOKENS.finditer(text):
        where = f"{file}:{line_of(text, m.start())}"
        token = m.group(1)
        if token == "BeginMenuBar":
            in_bar = True
        elif token == "EndMenuBar":
            in_bar, stack = False, []
        elif token == "BeginMenu":
            stack.append(candidates(arguments(text, m.end()), consts, names)[0])
        elif token == "EndMenu":
            stack.pop()
        else:
            arg = arguments(text, m.end())
            texts = candidates(arg, consts, names) or looped(text, m.start(), arg, arrs)
            in_menu = in_bar or bool(stack)
            for text_of in texts:
                item = label(text_of)
                pieces.add("menu" if in_menu else "control", " > ".join([*stack, item]) if in_menu else item, where)
            if not texts and not marked(text, m.start()):
                unread.append(f"{where}: {UNREAD}")
    # Controls: every labelled call but a definition, which starts its line.
    found = [m for m in calls.finditer(text) if m.start() > 0 and text[m.start() - 1] != "\n"]
    for n, m in enumerate(found):
        where = f"{file}:{line_of(text, m.start())}"
        arg = arguments(text, m.end())
        texts = candidates(arg, consts, names)
        refs = re.findall(r"\b(\w+)\[", arg)
        element = re.match(r"\s*(\w+)\.\w+\s*$", arg)
        if not texts and not refs and element:
            # A row's label from the array element its loop takes, on the lines just above.
            above = "\n".join(text[: m.start()].splitlines()[-3:])
            refs = re.findall(rf"\b{element.group(1)}\s*=\s*(?:\w+::)*(\w+)\[", above)
        for ref in refs:
            texts += arrs.get(ref, [])
        end = found[n + 1].start() if n + 1 < len(found) else len(text)
        shown = []
        for raw in texts:
            if label(raw):
                shown.append(label(raw))
            elif "##" in raw:
                # An icon or a bare field: its tooltip names it, else its ID.
                tips = re.search(r"SetItemTooltip\(([^;]*)\);", text[m.end() : end])
                said = [label(t) for t in STRING.findall(tips.group(1))] if tips else []
                shown += [t for t in said if t and t != "…"] or [raw.split("##", 1)[1].lstrip("#")]
        if texts == [""]:
            continue  # no label at all: a part of the control around it
        if shown:
            for s in shown:
                pieces.add("control", s, where)
        elif not marked(text, m.start()):
            unread.append(f"{where}: {UNREAD}")
    # Mouse: every button query; one whose gesture the gate cannot name is a gap.
    for m in re.finditer(r"IsMouse(\w+)\(ImGuiMouseButton_(\w+)|IsItemClicked\((?:ImGuiMouseButton_(\w+))?\)", text):
        verb, button = ("Clicked", m.group(3) or "Left") if m.group(1) is None else (m.group(1), m.group(2))
        where = f"{file}:{line_of(text, m.start())}"
        if verb in GESTURES and button in BUTTONS:
            pieces.add("mouse", BUTTONS[button] + GESTURES[verb], where)
        else:
            unread.append(f"{where}: a mouse gesture the gate cannot name; add it to GESTURES or BUTTONS")
    for pattern, gesture in ((r"\.MouseWheel\b", "wheel"), (r"BeginPopupContext\w+\(", "right click")):
        for m in re.finditer(pattern, text):
            pieces.add("mouse", gesture, f"{file}:{line_of(text, m.start())}")
    return unread


def scan_keys(file: str, text: str, pieces: Pieces) -> None:
    for m in CHORD.finditer(text):
        mods = re.findall(r"ImGuiMod_(\w+)", m.group(1))
        pieces.add("key", "+".join([*mods, m.group(2)]), f"{file}:{line_of(text, m.start())}")


def scan_kinds(project_cpp: str, pack_hpp: str, visuals: str, icons: str, pieces: Pieces) -> dict[str, list[str]]:
    """Each kind's name, suffixes and Lucide image as the row must show them."""
    body = re.search(r"kind_name\(AssetKind kind\)\s*\{(.*?)\n\}", project_cpp, re.S).group(1)
    fallback = STRING.findall(body)[-1]
    by_enum = {}
    for m in re.finditer(r"case AssetKind::(\w+):\s*(?:return \"([^\"]+)\"|break)", body):
        by_enum[m.group(1)] = m.group(2) or fallback
    consts = dict(re.findall(r'(\w+_SUFFIX) = "([^"]+)"', pack_hpp + project_cpp))
    wants: dict[str, list[str]] = {name: [] for name in by_enum.values()}
    for m in re.finditer(r"\.suffix = (?:\"([^\"]+)\"|(\w+)), \.kind = AssetKind::(\w+)", project_cpp):
        wants[by_enum[m.group(3)]].append(m.group(1) or consts[m.group(2)])
    glyphs = dict(re.findall(r"constexpr const char (\w+)\[\] = ICON_LC_(\w+);", icons))
    of = re.search(r"of\(project::AssetKind kind\)\s*\{(.*?)\n\}", visuals, re.S).group(1)
    for m in re.finditer(r"case project::AssetKind::(\w+): return (\w+);", of):
        glyph = glyphs[m.group(2)].lower().replace("_", "-")
        wants[by_enum[m.group(1)]].append(f"![](../icons/{glyph}.svg)")
    for enum, name in by_enum.items():
        pieces.add("kind", name, f"src/project/project.cpp (AssetKind::{enum})")
    return wants


def scan(root: Path) -> tuple[Pieces, dict[str, dict[str, list[str]]], list[str]]:
    """Every piece the source names, what the kind and setting rows must say,
    and the controls whose label could not be read."""
    pieces = Pieces()

    def read(path: str) -> str:
        return (root / path).read_text(encoding="utf-8")

    visuals_path = "src/window/visuals.hpp"
    visuals = read(visuals_path)
    names = scan_names(visuals)
    for name in names.values():
        pieces.add("window", name, visuals_path)
    sources = {p.relative_to(root).as_posix(): p.read_text(encoding="utf-8")
               for folder in ("src", "packages/ui/include", "packages/ui/src")
               for p in sorted((root / folder).rglob("*.[ch]pp"))}
    # The program's own sources: loupe-storyboard drives the window, it is not a part of it.
    app = {f: t for f, t in sources.items() if not f.startswith("src/storyboard/")}
    arrs = arrays(sources)
    arrs["PANELS"] = panel_table(read("src/window/dock_panels.hpp"), names)
    if not (root / "third_party/imgui/imgui.h").is_file():
        raise SystemExit("third_party/imgui is not checked out: the gate reads its widgets from imgui.h")
    calls = label_calls(read("third_party/imgui/imgui.h"), [t for f, t in app.items() if f.endswith(".hpp")])
    unread = []
    for file, text in app.items():
        if file.endswith(".cpp"):
            unread += scan_window_code(file, text, names, arrs, calls, pieces)
        scan_keys(file, text, pieces)

    wants = {"kind": scan_kinds(read("src/project/project.cpp"), read("src/pack.hpp"),
                                visuals, read("packages/ui/include/ui/icons.hpp"), pieces)}
    # Settings: settings.txt's keys and the words each takes; the settings folder's files and folders.
    wants["setting"] = {}
    for file, text in app.items():
        for m in re.finditer(r'constexpr const char (\w+)_KEY\[\] = "(\w+)=";', text):
            pieces.add("setting", m.group(2), f"{file} ({m.group(1)}_KEY)")
            words = re.search(rf"{m.group(1)}_WORDS\[\] = \{{([^}}]*)\}}", text)
            wants["setting"][m.group(2)] = STRING.findall(words.group(1)) if words else []
        for m in re.finditer(r'constexpr (?:const char|std::string_view) (\w+_(?:FILE|DIR))(?:\[\])? = "([^"]+)"', text):
            # The project file lives wherever its project does, not in the settings folder.
            if m.group(1) != "PROJECT_FILE":
                pieces.add("file", m.group(2), f"{file}:{line_of(text, m.start())}")
    # The project file's keys.
    project_cpp = read("src/project/project.cpp")
    keys = re.search(r"PROJECT_KEYS = \{([^}]*)\}", project_cpp).group(1)
    for ident in re.findall(r"\w+", keys):
        value = re.search(rf'{ident} = "([^"]+)"', project_cpp).group(1)
        pieces.add("project key", value, f"src/project/project.cpp ({ident})")

    for path, kind in (("src/options.cpp", "flag"), ("src/storyboard/main.cpp", "storyboard flag")):
        text = read(path)
        for m in FLAG.finditer(text):
            pieces.add(kind, m.group(1), f"{path}:{line_of(text, m.start())}")

    # About's update states, by the words their line starts with.
    panels = read("src/window/panels.cpp")
    for m in re.finditer(r"case update::State::(\w+): return (?:std::format\()?\"([^\"]*)\"", panels):
        state = re.split(r"[:{]|\.\.\.", m.group(2))[0].strip()
        pieces.add("state", state, f"src/window/panels.cpp (State::{m.group(1)})")

    for m in re.finditer(r"^(?:option\((LOUPE_\w+)|set\((LOUPE_\w+)\s[^)]*\bCACHE\b)", read("CMakeLists.txt"), re.M):
        pieces.add("build option", m.group(1) or m.group(2), "CMakeLists.txt")
    for source in ("src/storyboard/runner.cpp", "src/storyboard/recipe.cpp"):
        text = read(source)
        for m in re.finditer(r'"(loupe\.\w+)"', text):
            pieces.add("recipe step", m.group(1), f"{source}:{line_of(text, m.start())}")
    return pieces, wants, unread


def cells(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def plain(cell: str) -> str:
    return cell.replace("**", "").replace("`", "").strip()


def tables(text: str) -> list[tuple[str, int, list[list[str]]]]:
    """Each table: its first header cell, its header's line, and its rows' cells."""
    lines = text.splitlines()
    out = []
    i = 0
    while i + 1 < len(lines):
        if lines[i].lstrip().startswith("|") and re.match(r"^\s*\|[\s:|-]+\|\s*$", lines[i + 1]):
            head = plain(cells(lines[i])[0])
            rows = []
            j = i + 2
            while j < len(lines) and lines[j].lstrip().startswith("|"):
                rows.append(cells(lines[j]))
                j += 1
            out.append((head, i + 1, rows))
            i = j
        else:
            i += 1
    return out


def named(kind: str, cell: str) -> list[str]:
    """The pieces a first cell names."""
    if kind in ("flag", "storyboard flag"):
        return re.findall(r"(?<![\w-])(-{1,2}[a-z][-\w]*)", plain(cell))
    if kind == "recipe step":
        return re.findall(r"loupe\.\w+", cell)
    if kind == "file":
        return [p.rstrip("/") for p in re.split(r",\s+", plain(cell))]
    return [p for p in re.split(r",\s+", plain(cell)) if p]


def slug(name: str) -> str:
    return "-".join(w[:1].upper() + w[1:] for w in name.split())


def documented(docs: Path) -> tuple[Pieces, dict[str, dict[str, str]], list[str]]:
    """What the docs name, each row's whole text by kind and piece, and the problems the pages have on their own."""
    pieces = Pieces()
    rows_of: dict[str, dict[str, str]] = {}
    problems = []
    win_dir = docs / WINDOWS
    window_pages = sorted(win_dir.glob("*.md")) if win_dir.is_dir() else []
    for page in window_pages:
        rel = page.relative_to(docs).as_posix()
        text = page.read_text(encoding="utf-8")
        h1 = re.search(r"^# (.+)$", text, re.M)
        if not h1:
            problems.append(f"docs/{rel}: no # title")
            continue
        name = h1.group(1).strip()
        pieces.add("window", name, f"docs/{rel}")
        if page.stem != slug(name):
            problems.append(f"docs/{rel}: a page titled {name!r} is {slug(name)}.md")
        shots = re.findall(r"!\[[^\]]*\]\(\.\./\.\./shots/([^)\s]+\.png)\)", text)
        if not shots:
            problems.append(f"docs/{rel}: no picture from docs/shots")
        for shot in shots:
            if not (docs / "shots" / shot).is_file():
                problems.append(f"docs/{rel}: docs/shots/{shot} is not drawn")
    pages_by_kind = dict(PAGES)
    pages_by_kind["control"] = [p.relative_to(docs).as_posix() for p in window_pages]
    for kind, pages in pages_by_kind.items():
        for rel in pages:
            path = docs / rel
            if not path.is_file():
                continue
            for head, line, rows in tables(path.read_text(encoding="utf-8")):
                if head != HEADERS[kind]:
                    continue
                for row in rows:
                    for piece in named(kind, row[0]):
                        pieces.add(kind, piece, f"docs/{rel}:{line}")
                        rows_of.setdefault(kind, {})[piece] = " | ".join(row)
    return pieces, rows_of, problems


def links(docs: Path) -> list[str]:
    """reference/README.md names every reference page, and each reference page's links reach a file."""
    problems = []
    ref = docs / REFERENCE
    if not ref.is_dir():
        return [f"docs/{REFERENCE}/ does not exist"]
    index = ref / "README.md"
    listed = index.read_text(encoding="utf-8") if index.is_file() else ""
    if not index.is_file():
        problems.append(f"docs/{REFERENCE}/README.md does not exist")
    for page in sorted(ref.rglob("*.md")):
        rel = page.relative_to(ref).as_posix()
        if rel != "README.md" and f"]({rel})" not in listed:
            problems.append(f"docs/{REFERENCE}/README.md does not link {rel}")
        for target in re.findall(r"\]\(([^)\s#]+)(?:#[^)]*)?\)", page.read_text(encoding="utf-8")):
            if re.match(r"^[a-z]+:", target):
                continue
            # A submodule's docs are checked where it is checked out, as CI's is.
            submodule = re.match(r"((?:\.\./)*third_party/[^/]+)/", target)
            if submodule and not any((page.parent / submodule.group(1)).glob("*")):
                continue
            if not (page.parent / target).resolve().exists():
                problems.append(f"docs/{REFERENCE}/{rel}: {target} does not exist")
    return problems


def compare(
    src: Pieces, docs: Pieces, wants: dict[str, dict[str, list[str]]], rows_of: dict[str, dict[str, str]]
) -> list[str]:
    problems = []
    for kind in sorted(set(src.found) | set(docs.found) | set(HEADERS)):
        have = src.found.get(kind, {})
        said = docs.found.get(kind, {})
        where_doc = "docs/" + (
            f"{WINDOWS}/<Name>.md" if kind == "window" else f"{WINDOWS}/*.md" if kind == "control" else " or ".join(PAGES[kind])
        )
        for piece, where in sorted(have.items()):
            if piece not in said:
                problems.append(f"{kind} {piece!r} ({where}) has no {'page' if kind == 'window' else 'row'} in {where_doc}")
        for piece, where in sorted(said.items()):
            if piece not in have:
                problems.append(f"{where}: {kind} {piece!r} is not in the source")
    for kind, by_piece in wants.items():
        for piece, words in by_piece.items():
            row = rows_of.get(kind, {}).get(piece)
            if row is None:
                continue
            for word in words:
                expected = word if word.startswith("![") else f"`{word}`"
                if expected not in row:
                    problems.append(f"{kind} {piece!r}: its row does not show {expected!r}")
    return problems


def check(root: Path) -> int:
    if self_test():
        return 1
    src, wants, problems = scan(root)
    docs_pieces, rows_of, page_problems = documented(root / "docs")
    problems += page_problems + links(root / "docs") + compare(src, docs_pieces, wants, rows_of)
    for p in problems:
        print(p)
    count = sum(len(v) for v in src.found.values())
    if problems:
        print(f"{len(problems)} gaps between the manual and the source's {count} pieces")
        return 1
    print(f"the manual names every one of the source's {count} pieces, and nothing else")
    return 0


def self_test() -> int:
    """The scanners on a snippet of each shape they read."""
    names = {"CONSOLE": "Console", "ABOUT": "About"}
    imgui_h = "\n".join(
        f"    IMGUI_API bool          {n}(const char* label, int x);"
        for n in ("Button", "Checkbox", "SliderInt", "RadioButton", "Selectable", "MenuItem")
    ) + "\n    IMGUI_API bool      Draw(const char* label = \"Filter\", float width = 0.0f);"
    calls = label_calls(imgui_h, ["bool field_row(const char* label, float column);"])
    code = r'''
constexpr auto READY = joined(ABOUT.name, " (update ready)###", ABOUT.name);
constexpr auto RECORD = titled(icon::RECORD, "Record");
constexpr const char FILTER[] = "Filter";
constexpr ImGuiKeyChord KEYS = ImGuiMod_Ctrl | ImGuiMod_Shift | ImGuiKey_C;
void bar() {
    if (!ImGui::BeginMenuBar()) { return; }
    if (ImGui::BeginMenu("File")) {
        a = ImGui::MenuItemEx("Open...", icon::OPEN);
        ImGui::EndMenu();
    }
    if (ImGui::BeginMenu("Window")) {
        for (const PanelRow& row : PANELS) { ImGui::MenuItemEx(row.window.name, row.window.icon, keys, x); }
        ImGui::EndMenu();
    }
    ImGui::MenuItemEx(ready ? READY.data() : ABOUT.name, ABOUT.icon);
    ImGui::EndMenuBar();
}
bool
field_row(const char* label, float column) {
    ImGui::DragFloat("", value);
}
void panel() {
    if (ImGui::MenuItem("Copy line")) {}
    static constexpr auto PLAY = joined(icon::PLAY, "###play");
    static constexpr auto PAUSE = joined(icon::PAUSE, "###play");
    if (ImGui::Button(playing ? PAUSE.data() : PLAY.data())) {}
    ImGui::SetItemTooltip(playing ? "Pause" : "Play");
    ImGui::SliderInt("##frame", &f, 0, 9, "frame %d");
    ImGui::Button(std::format("{} Add key at {:.2f} s", icon::ADD, at).c_str());
    ImGui::Button(RECORD.data());
    ImGui::RadioButton("eye##handle", &h, 0);
    filter.Draw(FILTER);
    for (size_t i = 0; i < FIELDS.size(); i++) {
        const Field& f = FIELDS[i];
        if (field_row(f.name, column)) {}
    }
    field_row(LABELS[0], column);
    ImGui::Selectable(row.name.c_str()); // manual: data, the views' names
    ImGui::Button(export_label.c_str());
    if (ImGui::IsKeyPressed(ImGuiKey_W, false) && ImGui::IsKeyChordPressed(ImGuiMod_Ctrl | ImGuiKey_Z)) {}
    if (ImGui::IsMouseDown(ImGuiMouseButton_Right) && ImGui::IsMouseDoubleClicked(ImGuiMouseButton_Left)) {}
    ImGui::Begin("Spinner");
    ImGui::MenuItem(recent.c_str());
    if (ImGui::IsMouseReleased(ImGuiMouseButton_Left) || ImGui::IsMouseClicked(ImGuiMouseButton_X1)) {}
    ImGui::Begin(CONSOLE.title.data(), &open);
    ImGui::Begin(CONSOLE.title.data(), nullptr, flags);
}
'''
    arrs = arrays({"a": 'constexpr std::array<F, 2> FIELDS = {{{.name = "position"}, {.name = "scale"}}};\n'
                         'constexpr std::array<const char*, 2> LABELS = {"t (s)", "eye"};'})
    arrs["PANELS"] = panel_table("PanelRow{.panel = Panel::Console, .window = named(CONSOLE)},", names)
    pieces = Pieces()
    unread = scan_window_code("snippet.cpp", code, names, arrs, calls, pieces)
    scan_keys("snippet.cpp", code, pieces)
    expect = {
        "window": {"Spinner"},
        "menu": {"File > Open...", "Window > Console", "About", "About (update ready)"},
        "control": {"Copy line", "Pause", "Play", "frame", "Add key at … s", "Record", "eye", "Filter",
                    "position", "scale", "t (s)"},
        "key": {"Ctrl+Shift+C", "W", "Ctrl+Z"},
        "mouse": {"right drag", "double-click", "release"},
    }
    failed = 0
    for kind, want in expect.items():
        got = set(pieces.found.get(kind, {}))
        if got != want:
            print(f"self-test {kind}: got {sorted(got)}, want {sorted(want)}")
            failed = 1
    lines = sorted(int(u.split(":")[1]) for u in unread)
    if lines != [40, 44, 45, 46]:
        print(f"self-test: the unread are line 40's button, 44's menu item, 45's X1 click and 46's x, got {unread}")
        failed = 1
    table = "| Flag | Does |\n|---|---|\n| `--frames N`, `--dt MS` | x |\n| `-o out.bmp` | y |\n"
    flags = [p for _, _, rows in tables(table) for row in rows for p in named("flag", row[0])]
    if flags != ["--frames", "--dt", "-o"]:
        print(f"self-test flag cells: got {flags}")
        failed = 1
    print("self-test: the scanners read every shape" if not failed else "self-test failed")
    return failed


def main(argv: list[str]) -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    if argv[1:] == ["--self-test"]:
        return self_test()
    if len(argv) != 2:
        print(__doc__)
        return 2
    return check(Path(argv[1]))


if __name__ == "__main__":
    sys.exit(main(sys.argv))
