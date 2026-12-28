"""Python imports this at startup, from PYTHONPATH. It holds build_pack.py so
open_ticks.yaml meets a build of known length, however fast the pack tool is."""

import sys
import time


HOLD_S = 5

if any(word.endswith("build_pack.py") for word in sys.orig_argv):
    time.sleep(HOLD_S)
