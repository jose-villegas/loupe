#!/usr/bin/env python3
"""The manual's gate: every piece of Loupe a person meets has its page or row
in docs/, and every page or row names a piece Loupe still has.

The pieces are read from the source on each run, never from a list kept by
hand: the windows from icons.hpp's name::, the menus and controls from the
panels' ImGui calls, the keys from their ImGuiKey chords, the asset kinds from
project.cpp, the settings and their files, the command-line flags each parser
compares against, the build options, About's update states and
loupe-storyboard's flags and recipe steps.

The docs side is read from tables: a table whose first header cell names a
kind (Item, Control, Keys, Kind, Setting, File, Key, Flag, State, Option,
Step) lists that kind in its first column. One cell may name several, split
at ", "; backticks and ** are dropped. Only the pages named below are read,
so how-to pages stay free prose.

    manual_gate.py SOURCE_DIR       the self-test, then the check; exit 1 naming each gap
    manual_gate.py --self-test      the scanners on snippets of each shape alone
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

STRING = re.compile(r'"((?:[^"\\]|\\.)*)"')
MODS = {"Ctrl": "Ctrl", "Shift": "Shift", "Alt": "Alt", "Super": "Super"}
CHORD = re.compile(r"((?:ImGuiMod_\w+\s*\|\s*)*)ImGuiKey_(\w+)")
WIDGETS = re.compile(
    r"(?:ImGui::(?:Button|SmallButton|Checkbox|RadioButton|BeginCombo|Combo|SliderInt|SliderFloat|InputText)"
    r"|\bfield_row|\.Draw)\("
)
MENU_TOKENS = re.compile(r"ImGui::(BeginMenuBar|EndMenuBar|BeginMenu|EndMenu|MenuItemEx|MenuItem)\(")


@dataclass
class Pieces:
    """Each kind's pieces, each with where it was found."""

    found: dict[str, dict[str, str]] = field(default_factory=dict)

    def add(self, kind: str, piece: str, where: str) -> None:
        self.found.setdefault(kind, {}).setdefault(piece, where)


def line_of(text: str, at: int) -> int:
    return text.count("\n", 0, at) + 1


def argument(text: str, start: int) -> str:
    """The first argument of the call whose '(' is just before `start`."""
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
        elif c == "," and depth == 0:
            return text[start:i]
        i += 1
    return text[start:]


def joined_value(definition: str, names: dict[str, str]) -> str:
    """The text a joined()/labeled() definition spells: its literals and name::s in order, icon:: left out."""
    parts = re.finditer(r'"((?:[^"\\]|\\.)*)"|name::(\w+)', definition)
    return "".join(m.group(1) if m.group(1) is not None else names.get(m.group(2), "") for m in parts)


def constants(text: str, names: dict[str, str]) -> dict[str, str]:
    """A file's constexpr strings, plain or built by joined()/labeled(), by name."""
    found = {}
    for m in re.finditer(r'constexpr\s+(?:const\s+)?char\s+(\w+)\[\]\s*=\s*"((?:[^"\\]|\\.)*)"', text):
        found[m.group(1)] = m.group(2)
    for m in re.finditer(r"constexpr\s+auto\s+(\w+)\s*=\s*(?:joined|labeled)\(", text):
        found[m.group(1)] = joined_value(argument_list(text, m.end()), names)
    return found


def argument_list(text: str, start: int) -> str:
    """Everything up to the ')' closing the call whose '(' is just before `start`."""
    depth = 0
    i = start
    while i < len(text):
        c = text[i]
        if c == '"':
            i = STRING.match(text, i).end()
            continue
        if c == "(":
            depth += 1
        elif c == ")":
            if depth == 0:
                return text[start:i]
            depth -= 1
        i += 1
    return text[start:]


def arrays(sources: dict[str, str]) -> dict[str, list[str]]:
    """Every constexpr array of strings in the sources, by name: its `.name =` strings, or all of them."""
    found = {}
    for text in sources.values():
        for m in re.finditer(r"constexpr\s+std::array<[^;=]*>\s+(\w+)\s*=\s*\{", text):
            body = argument_list(text, m.end() - 1)
            named = re.findall(r'\.name\s*=\s*"([^"]*)"', body)
            found[m.group(1)] = named or STRING.findall(body)
    return found


def label(raw: str) -> str:
    """A widget's label as the person reads it: its ID part dropped, a leading
    icon's {} dropped, each other {} a value, shown as …."""
    text = raw.split("##", 1)[0]
    text = re.sub(r"^\{\}\s*", "", text)
    text = re.sub(r"\{[^}]*\}", "…", text)
    text = re.sub(r"%[-+ #0-9.]*[a-z]", "…", text)
    return " ".join(text.split())


def candidates(arg: str, consts: dict[str, str], names: dict[str, str]) -> list[str]:
    """The texts a call's first argument may be."""
    out = []
    for m in re.finditer(r'"((?:[^"\\]|\\.)*)"|name::(\w+)|\b([A-Z][A-Z0-9_]+)\b(?!\s*\[)', arg):
        if m.group(1) is not None:
            out.append(m.group(1))
        elif m.group(2):
            out.append(names[m.group(2)])
        elif m.group(3) in consts:
            out.append(consts[m.group(3)])
    return out


def scan_names(icons: str) -> dict[str, str]:
    block = re.search(r"namespace name \{(.*?)\}", icons, re.S)
    return dict(re.findall(r'constexpr const char (\w+)\[\] = "([^"]+)";', block.group(1))) if block else {}


def scan_window_code(file: str, text: str, names: dict[str, str], arrs: dict[str, list[str]], pieces: Pieces) -> None:
    """A panel file's menus, controls and keys."""
    consts = constants(text, names)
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
            stack.append(candidates(argument(text, m.end()), consts, names)[0])
        elif token == "EndMenu":
            stack.pop()
        else:
            for text_of in candidates(argument(text, m.end()), consts, names):
                item = label(text_of)
                if in_bar:
                    pieces.add("menu", " > ".join([*stack, item]), where)
                else:
                    pieces.add("control", item, where)
    # Controls.
    calls = list(WIDGETS.finditer(text))
    for n, m in enumerate(calls):
        where = f"{file}:{line_of(text, m.start())}"
        arg = argument(text, m.end())
        texts = candidates(arg, consts, names)
        refs = re.findall(r"\b(\w+)\[", arg)
        if not texts and not refs and "field_row" in m.group(0):
            # A row's label from the array its loop walks, named on the lines just above.
            before = text[text.rfind("\n", 0, max(0, text.rfind("\n", 0, m.start()) - 1) - 200) : m.start()]
            refs = re.findall(r"(\w+)\[", before)
        for ref in refs:
            texts += arrs.get(ref, [])
        end = calls[n + 1].start() if n + 1 < len(calls) else len(text)
        for raw in texts:
            shown = label(raw)
            if not shown and "##" in raw:
                # An icon or a bare field: its tooltip names it, else its ID.
                tips = re.search(r"SetItemTooltip\(([^;]*)\);", text[m.end() : end])
                said = [label(t) for t in STRING.findall(tips.group(1))] if tips else []
                said = [t for t in said if t and t != "…"]
                shown_all = said or [raw.split("##", 1)[1].lstrip("#")]
                for s in shown_all:
                    pieces.add("control", s, where)
            elif shown:
                pieces.add("control", shown, where)
    # Keys.
    for m in CHORD.finditer(text):
        mods = [MODS[x] for x in re.findall(r"ImGuiMod_(\w+)", m.group(1))]
        pieces.add("key", "+".join([*mods, m.group(2)]), f"{file}:{line_of(text, m.start())}")


def scan_kinds(project_cpp: str, project_hpp: str, pack_hpp: str, icons: str, pieces: Pieces) -> dict[str, list[str]]:
    """Each kind's name, with its suffixes and its Lucide icon as the row must name them."""
    body = re.search(r"kind_name\(AssetKind kind\)\s*\{(.*?)\n\}", project_cpp, re.S).group(1)
    fallback = STRING.findall(body)[-1]
    by_enum = {}
    for m in re.finditer(r"case AssetKind::(\w+):\s*(?:return \"([^\"]+)\"|break)", body):
        by_enum[m.group(1)] = m.group(2) or fallback
    consts = dict(re.findall(r'(\w+_SUFFIX) = "([^"]+)"', pack_hpp))
    wants: dict[str, list[str]] = {name: [] for name in by_enum.values()}
    for m in re.finditer(r"\.suffix = (?:\"([^\"]+)\"|(\w+)), \.kind = AssetKind::(\w+)", project_cpp):
        wants[by_enum[m.group(3)]].append(m.group(1) or consts[m.group(2)])
    of = re.search(r"of\(project::AssetKind kind\)\s*\{(.*?)\n\}", icons, re.S).group(1)
    for m in re.finditer(r"case project::AssetKind::(\w+): return ICON_LC_(\w+);", of):
        wants[by_enum[m.group(1)]].append(m.group(2).lower().replace("_", "-"))
    for enum, name in by_enum.items():
        pieces.add("kind", name, f"src/project/project.cpp (AssetKind::{enum})")
    return wants


def scan(root: Path) -> tuple[Pieces, dict[str, list[str]], dict[str, list[str]]]:
    """Every piece the source names, and what the kind and setting rows must say."""
    pieces = Pieces()

    def read(path: str) -> str:
        return (root / path).read_text(encoding="utf-8")

    icons = read("src/window/icons.hpp")
    names = scan_names(icons)
    for name in names.values():
        pieces.add("window", name, "src/window/icons.hpp")
    sources = {str(p.relative_to(root).as_posix()): p.read_text(encoding="utf-8") for p in sorted(root.glob("src/**/*.[ch]pp"))}
    arrs = arrays(sources)
    for file, text in sources.items():
        if file.startswith("src/window/") and file.endswith(".cpp"):
            scan_window_code(file, text, names, arrs, pieces)

    wants = {"kind": scan_kinds(read("src/project/project.cpp"), read("src/project/project.hpp"), read("src/pack.hpp"), icons, pieces)}

    # Settings: settings.txt's keys and the words each takes.
    update = read("src/update/update.cpp")
    setting_words: dict[str, list[str]] = {}
    for m in re.finditer(r'constexpr const char (\w+)_KEY\[\] = "(\w+)=";', update):
        pieces.add("setting", m.group(2), f"src/update/update.cpp ({m.group(1)}_KEY)")
        words = re.search(rf"{m.group(1)}_WORDS\[\] = \{{([^}}]*)\}}", update)
        setting_words[m.group(2)] = STRING.findall(words.group(1)) if words else []
    wants["setting"] = setting_words
    # The settings folder's files and folders.
    for file, text in sources.items():
        if file.startswith("src/storyboard/"):
            continue
        for m in re.finditer(r'constexpr (?:const char|std::string_view) (\w+_(?:FILE|DIR))(?:\[\])? = "([^"]+)"', text):
            if m.group(1) != "PROJECT_FILE":
                pieces.add("file", m.group(2), f"{file}:{line_of(text, m.start())}")
    # The project file's keys.
    project_cpp = read("src/project/project.cpp")
    keys = re.search(r"PROJECT_KEYS = \{([^}]*)\}", project_cpp).group(1)
    for ident in re.findall(r"\w+", keys):
        value = re.search(rf'{ident} = "([^"]+)"', project_cpp).group(1)
        pieces.add("project key", value, f"src/project/project.cpp ({ident})")

    # Flags: every one a parser compares against.
    for path, kind in (("src/options.cpp", "flag"), ("src/storyboard/main.cpp", "storyboard flag")):
        text = read(path)
        for m in re.finditer(r'(?:\.name = |flag == )"(-[-\w]*)"', text):
            pieces.add(kind, m.group(1), f"{path}:{line_of(text, m.start())}")

    # About's update states, by the words their line starts with.
    panels = read("src/window/panels.cpp")
    for m in re.finditer(r"case update::State::(\w+): return (?:std::format\()?\"([^\"]*)\"", panels):
        state = re.split(r"[:{]|\.\.\.", m.group(2))[0].strip()
        pieces.add("state", state, f"src/window/panels.cpp (State::{m.group(1)})")

    for m in re.finditer(r"^option\((LOUPE_\w+)", read("CMakeLists.txt"), re.M):
        pieces.add("build option", m.group(1), "CMakeLists.txt")
    runner = read("src/storyboard/runner.cpp")
    for m in re.finditer(r'"(loupe\.\w+)"', runner):
        pieces.add("recipe step", m.group(1), f"src/storyboard/runner.cpp:{line_of(runner, m.start())}")
    return pieces, wants, {}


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


def slug(name: str) -> str:
    return "-".join(w[:1].upper() + w[1:] for w in name.split())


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


def compare(src: Pieces, docs: Pieces, wants: dict[str, dict[str, list[str]]], rows_of: dict[str, dict[str, str]]) -> list[str]:
    problems = []
    kinds = sorted(set(src.found) | set(docs.found) | set(HEADERS))
    for kind in kinds:
        have = src.found.get(kind, {})
        said = docs.found.get(kind, {})
        where_doc = "docs/" + (f"{WINDOWS}/<Name>.md" if kind == "window" else f"{WINDOWS}/*.md" if kind == "control" else " or ".join(PAGES[kind]))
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
                if f"`{word}`" not in row:
                    problems.append(f"{kind} {piece!r}: its row does not name `{word}`")
    return problems


def check(root: Path) -> int:
    if self_test():
        return 1
    src, wants, _ = scan(root)
    for kind in HEADERS:
        if kind not in src.found and kind != "window":
            print(f"the {kind} scanner found nothing: the source changed shape, so the gate's scanner must follow")
            return 1
    docs_pieces, rows_of, problems = documented(root / "docs")
    problems += links(root / "docs")
    problems += compare(src, docs_pieces, wants, rows_of)
    for p in problems:
        print(p)
    count = sum(len(v) for v in src.found.values())
    if problems:
        print(f"{len(problems)} gaps between the manual and the source's {count} pieces")
        return 1
    print(f"the manual names every one of the source's {count} pieces, and nothing else")
    return 0


def self_test() -> int:
    """The scanners on a snippet of each shape they read, so a scanner that finds nothing fails."""
    names = {"CONSOLE": "Console", "ABOUT": "About"}
    code = r'''
constexpr auto READY = joined(name::ABOUT, " (update ready)###", name::ABOUT);
constexpr const char FILTER[] = "Filter";
constexpr ImGuiKeyChord KEYS = ImGuiMod_Ctrl | ImGuiMod_Shift | ImGuiKey_C;
void bar() {
    if (!ImGui::BeginMenuBar()) { return; }
    if (ImGui::BeginMenu("File")) {
        a = ImGui::MenuItemEx("Open...", icon::OPEN);
        ImGui::EndMenu();
    }
    if (ImGui::BeginMenu("Window")) {
        ImGui::MenuItemEx(name::CONSOLE, icon::CONSOLE, "Ctrl+Shift+C", x);
        ImGui::EndMenu();
    }
    ImGui::MenuItemEx(ready ? READY.data() : name::ABOUT, icon::ABOUT);
    ImGui::EndMenuBar();
}
void panel() {
    if (ImGui::MenuItem("Copy line")) {}
    static constexpr auto PLAY = joined(icon::PLAY, "###play");
    static constexpr auto PAUSE = joined(icon::PAUSE, "###play");
    if (ImGui::Button(playing ? PAUSE.data() : PLAY.data())) {}
    ImGui::SetItemTooltip(playing ? "Pause" : "Play");
    ImGui::SliderInt("##frame", &f, 0, 9, "frame %d");
    ImGui::Button(std::format("{} Add key at {:.2f} s", icon::ADD, at).c_str());
    ImGui::Button(labeled(icon::DELETE, "Delete key").data());
    ImGui::RadioButton("eye##handle", &h, 0);
    filter.Draw(FILTER);
    for (size_t i = 0; i < FIELDS.size(); i++) {
        const Field& f = FIELDS[i];
        if (field_row(f.name, column, v, 1.0F, "%.4g")) {}
    }
    field_row(LABELS[0], column, t, 1.0F, "%.3f");
    if (ImGui::IsKeyPressed(ImGuiKey_W, false) && ImGui::IsKeyChordPressed(ImGuiMod_Ctrl | ImGuiKey_Z)) {}
}
'''
    arrs = arrays({"a": 'constexpr std::array<F, 2> FIELDS = {{{.name = "position"}, {.name = "scale"}}};\n'
                         'constexpr std::array<const char*, 2> LABELS = {"t (s)", "eye"};'})
    pieces = Pieces()
    scan_window_code("snippet.cpp", code, names, arrs, pieces)
    expect = {
        "menu": {"File > Open...", "Window > Console", "About", "About (update ready)"},
        "control": {"Copy line", "Pause", "Play", "frame", "Add key at … s", "Delete key", "eye", "Filter",
                    "position", "scale", "t (s)"},
        "key": {"Ctrl+Shift+C", "W", "Ctrl+Z"},
    }
    failed = 0
    for kind, want in expect.items():
        got = set(pieces.found.get(kind, {}))
        if got != want:
            print(f"self-test {kind}: got {sorted(got)}, want {sorted(want)}")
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
