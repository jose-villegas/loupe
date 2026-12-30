"""Python imports this at startup, from PYTHONPATH. It holds scene_edit.py so
open_reads.yaml meets a read of known length, longer than its pack's build."""

import sys
import time


HOLD_S = 12

if any(word.endswith("scene_edit.py") for word in sys.orig_argv):
    time.sleep(HOLD_S)
