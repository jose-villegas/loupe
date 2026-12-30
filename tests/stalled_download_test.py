"""A download through Loupe's curl (update::curl): a slow one that keeps coming
ends whole, however much longer than the limit on a stall it takes; one that
stalls is given up on, after curl's two more tries, saying nothing answers.

usage: stalled_download_test.py UPDATE_TEST OUT_DIR
"""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess
import sys
import threading
import time

STALLED_S = 2
SLOW_S = 6
PART = b"x" * 2000
ended = threading.Event()
asked = []


class Answers(BaseHTTPRequestHandler):
    def do_GET(self):
        asked.append(self.path)
        self.send_response(200)
        self.send_header("Content-Length", str(len(PART) * SLOW_S * 2))
        self.end_headers()
        for _ in range(1 if self.path == "/stalls" else SLOW_S * 2):
            self.wfile.write(PART)
            self.wfile.flush()
            time.sleep(0.5)
        if self.path == "/stalls":
            ended.wait()

    def log_message(self, *_):
        pass


def main():
    program, out = sys.argv[1], Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), Answers)
    server.daemon_threads = True
    threading.Thread(target=server.serve_forever, daemon=True).start()
    ok = True
    for path, exit_code in (("/slow", 0), ("/stalls", 1)):
        file = out / path[1:]
        file.unlink(missing_ok=True)
        began = time.monotonic()
        done = subprocess.run([program, "--fetch", f"http://127.0.0.1:{server.server_port}{path}", str(file), str(STALLED_S)],
                              capture_output=True, text=True, timeout=90, check=False)
        took = time.monotonic() - began
        print(f"{path}: exit {done.returncode} after {took:.1f} s: {done.stdout.strip()}")
        ok &= done.returncode == exit_code
        if exit_code == 0:
            ok &= file.stat().st_size == len(PART) * SLOW_S * 2 and took > STALLED_S * 2
        else:
            ok &= "Nothing answers at 127.0.0.1" in done.stdout and asked.count(path) == 3
    ended.set()
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
