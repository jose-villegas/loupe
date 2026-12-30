"""Python imports this at startup, from PYTHONPATH. It holds import_edit.py once
its answer is written, so import_read.yaml meets a read of known length, and a
file changed meanwhile makes that answer an old one."""

import atexit
import sys
import time


HOLD_S = 4

if any(word.endswith("import_edit.py") for word in sys.orig_argv):
    atexit.register(time.sleep, HOLD_S)
