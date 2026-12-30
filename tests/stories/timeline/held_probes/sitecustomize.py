"""Leave the window time to draw during a probe read and a save."""
import sys
import time

if "read-probes" in sys.argv or "set-probes" in sys.argv:
    time.sleep(3)
