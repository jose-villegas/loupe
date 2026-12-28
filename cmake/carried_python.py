"""Write the Python Loupe's downloads carry, so that nobody installs one.

carried_python.py ARCHIVE PINS SYSTEM DOWNLOADS: ARCHIVE (.tar.gz) is what PINS
(cmake/carried_python.json) names for SYSTEM (windows, linux): an interpreter,
python-build-standalone's install_only .tar.gz, with the wheels after it
installed in it, each with its licence, less what autana's tools never import:
the tests, the headers, Tcl/Tk, pip and the parts of scipy nothing asks for.
Each is fetched into the folder DOWNLOADS, unless it is there from before, and
refused when it is not the file whose SHA-256 is pinned.
"""

import gzip
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import sys
import tarfile
import time
from urllib.parse import unquote
from urllib.request import urlopen
import zipfile

# Under the interpreter's folder of modules (Lib, or lib/python3.N).
UNUSED_MODULES = ("ensurepip", "idlelib", "pydoc_data", "test", "tkinter", "turtle.py", "turtledemo", "venv")
# Under site-packages. numpy and scipy import the rest of themselves.
UNUSED_PACKAGES = ("numpy/_core/include", "numpy/_core/lib", "numpy/random/_examples", "numpy/random/lib", "pip",
                   "scipy/datasets", "scipy/differentiate", "scipy/fftpack", "scipy/integrate", "scipy/interpolate",
                   "scipy/io", "scipy/misc", "scipy/odr", "scipy/signal", "scipy/stats")
# At the interpreter's root, where Windows keeps what Linux has in lib.
UNUSED_ROOTS = ("Scripts", "include", "libs", "pythonw.exe", "share", "tcl")
UNUSED_FILES = re.compile(r"(_avif\.|libavif|_tkinter\.|tcl\d|tk\d|_test\w*\.(pyd|cpython)|_ctypes_test\w*\.|xxlimited)"
                          r"|.*\.(a|lib|pdb|pxd|pyi|pyx)$")
# Of the interpreter's bin on Linux, the one program, under the name Loupe runs.
PROGRAM = re.compile(r"bin/python3\.\d+$")

FETCH_TRIES, RETRY_S, TIMEOUT_S = 4, 5, 60

Files = dict[str, tuple[bytes, int]]


def fetched(url: str, sha256: str, folder: Path) -> Path:
    """The pinned file at `url`, in `folder`."""
    file = folder / unquote(url.rsplit("/", 1)[1])
    if file.is_file() and hashlib.sha256(file.read_bytes()).hexdigest() == sha256:
        return file
    for left in reversed(range(FETCH_TRIES)):
        try:
            with urlopen(url, timeout=TIMEOUT_S) as answer:
                data = answer.read()
            break
        except OSError as error:
            if left == 0:
                raise SystemExit(f"cannot fetch {url}: {error}") from error
            time.sleep(RETRY_S)
    if (got := hashlib.sha256(data).hexdigest()) != sha256:
        raise SystemExit(f"{url} is not the pinned file: its SHA-256 is {got}, not {sha256}")
    folder.mkdir(parents=True, exist_ok=True)
    file.write_bytes(data)
    return file


def under(path: str, folders: tuple[str, ...]) -> bool:
    return any(path == folder or path.startswith(folder + "/") for folder in folders)


def kept(path: str, modules: str) -> bool:
    """Whether the file `path`, under the interpreter's root, is carried."""
    parts = PurePosixPath(path).parts
    if "__pycache__" in parts or "tests" in parts or UNUSED_FILES.match(parts[-1]) or under(path, UNUSED_ROOTS):
        return False
    if parts[0] in ("bin", "lib") and not path.startswith(modules + "/"):
        return False
    inside = path.removeprefix(modules + "/")
    package = inside.removeprefix("site-packages/")
    if package != inside:
        return not under(package, UNUSED_PACKAGES) and not package.startswith("pip-")
    return not under(inside, UNUSED_MODULES)


def interpreter_files(archive: Path) -> tuple[Files, str]:
    """The interpreter's files by their path under its root, and its folder of modules."""
    files, modules = {}, ""
    with tarfile.open(archive) as source:
        for item in source:
            path = item.name.removeprefix("python/")
            if item.isfile():
                files["bin/python3" if PROGRAM.match(path) else path] = (source.extractfile(item).read(), item.mode)
                if PurePosixPath(path).name == "os.py" and len(PurePosixPath(path).parts) <= 3:
                    modules = str(PurePosixPath(path).parent)
    if not modules:
        raise SystemExit(f"{archive} holds no Python")
    return files, modules


def wheel_files(wheel: Path) -> Files:
    """A wheel's files by their path in site-packages; its scripts, which need an installer, are left out."""
    files = {}
    with zipfile.ZipFile(wheel) as source:
        for item in source.infolist():
            data = re.match(r"[^/]+\.data/(?P<kind>[^/]+)/(?P<path>.+)", item.filename)
            path = data["path"] if data else item.filename
            if not item.is_dir() and (not data or data["kind"] in ("purelib", "platlib")):
                files[path] = (source.read(item), 0o644)
    return files


def carried(interpreter: Path, wheels: list[Path]) -> Files:
    files, modules = interpreter_files(interpreter)
    program = {path: files.pop(path) for path in ("bin/python3",) if path in files}
    for wheel in wheels:
        files |= {f"{modules}/site-packages/{path}": file for path, file in wheel_files(wheel).items()}
    return program | {path: file for path, file in files.items() if kept(path, modules)}


def packed(files: Files) -> bytes:
    buffer = io.BytesIO()
    # The cache goes by the archive's digest: the same files give the same one, whenever they are packed.
    with gzip.GzipFile(filename="", mode="wb", fileobj=buffer, mtime=0) as compressed, \
            tarfile.open(mode="w", fileobj=compressed, format=tarfile.PAX_FORMAT) as archive:
        for name, (data, mode) in sorted(files.items()):
            entry = tarfile.TarInfo(name)
            entry.size, entry.mode = len(data), 0o755 if mode & 0o100 else 0o644
            archive.addfile(entry, io.BytesIO(data))
    return buffer.getvalue()


if __name__ == "__main__":
    ARCHIVE, PINS, DOWNLOADS = (Path(sys.argv[i]) for i in (1, 2, 4))
    INTERPRETER, *WHEELS = (fetched(**pin, folder=DOWNLOADS)
                            for pin in json.loads(PINS.read_text(encoding="utf-8"))[sys.argv[3]])
    ARCHIVE.parent.mkdir(parents=True, exist_ok=True)
    WRITING = ARCHIVE.with_name(ARCHIVE.name + ".new")
    WRITING.write_bytes(packed(carried(INTERPRETER, WHEELS)))
    WRITING.replace(ARCHIVE)
