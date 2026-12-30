"""Python imports this at startup, from PYTHONPATH. It holds scene_edit.py's
saves and its builds of edited tracks, so the recipes here meet ones of known
length; one whose words hold the first line of LOUPE_HELD's rule.txt then
fails, saying the rest of it.
calls.txt there gets a line as each begins and ends, and one for a bake check."""

import os
import pathlib
import sys
import time


HOLD_S = 5
HELD = ("set", "set-keys", "set-tracks", "trck")


def follow(folder, name, words):
    call = " ".join([name, *words])

    def note(text):
        with open(folder / "calls.txt", "a", encoding="utf-8") as calls:
            calls.write(f"{text} {call}\n")

    if name == "list":
        note("bake")
        return
    if name not in HELD:
        return
    note("begin")
    time.sleep(HOLD_S)
    rule = folder / "rule.txt"
    words_held, _, why = rule.read_text(encoding="utf-8").partition("\n") if rule.is_file() else ("no rule", "", "")
    refused = rule.is_file() and words_held in call
    note("refuse" if refused else "end")
    if refused:
        print(why, file=sys.stderr, flush=True)
        os._exit(1)


tool = [word.endswith(("scene_edit.py", "bake.py")) for word in sys.orig_argv[:2]]
if "LOUPE_HELD" in os.environ and True in tool:
    after = sys.orig_argv[tool.index(True) + 1:]
    follow(pathlib.Path(os.environ["LOUPE_HELD"]), after[0], after[2:])
