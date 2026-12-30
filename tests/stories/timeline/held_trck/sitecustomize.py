"""Python imports this at startup, from PYTHONPATH. It holds scene_edit.py trck
so edit_waits.yaml meets a build of an edit's tracks of known length."""

import sys
import time


HOLD_S = 6

if "trck" in sys.orig_argv:
    time.sleep(HOLD_S)
