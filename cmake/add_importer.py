"""Add what autana's mesh importer compiles to the autana archive Loupe carries.

add_importer.py EXPORTED UPSTREAM LIBRARIES ARCHIVE: ARCHIVE is EXPORTED
(build_pack.py --export's) with the importer's sources and their licences from
UPSTREAM, autana's third_party/upstream, and every file of LIBRARIES, a folder
laid out as autana's own, which holds them built. The importer then compiles
nothing, so a download needs no compiler.
"""

import gzip
import io
from pathlib import Path
import sys
import tarfile

ROOT = "third_party/upstream/"
SOURCES = ("meshoptimizer/src/*", "meshoptimizer/demo/clusterlod.h", "meshoptimizer/LICENSE.md",
           "ufbx/ufbx.[ch]", "ufbx/LICENSE")
# The exporter dates every file 0, and the importer rebuilds a library older than its sources.
SOURCE_DATE, LIBRARY_DATE = 0, 1


def importer_files(upstream: Path, libraries: Path) -> dict[str, tuple[bytes, int]]:
    files = {}
    for pattern in SOURCES:
        found = list(upstream.glob(pattern))
        if not found:
            raise SystemExit(f"{upstream / pattern} is missing")
        files |= {ROOT + path.relative_to(upstream).as_posix(): (path.read_bytes(), SOURCE_DATE) for path in found}
    return files | {path.relative_to(libraries).as_posix(): (path.read_bytes(), LIBRARY_DATE)
                    for path in libraries.rglob("*") if path.is_file()}


def with_importer(exported: Path, files: dict[str, tuple[bytes, int]]) -> bytes:
    buffer = io.BytesIO()
    # The cache uses the archive digest. Keep it independent of build times.
    with gzip.GzipFile(filename="", mode="wb", fileobj=buffer, mtime=0) as compressed, \
            tarfile.open(mode="w", fileobj=compressed, format=tarfile.PAX_FORMAT) as archive:
        with tarfile.open(exported) as base:
            for item in base:
                archive.addfile(item, base.extractfile(item) if item.isfile() else None)
        for name, (data, date) in sorted(files.items()):
            entry = tarfile.TarInfo(name)
            entry.size, entry.mtime = len(data), date
            archive.addfile(entry, io.BytesIO(data))
    return buffer.getvalue()


if __name__ == "__main__":
    EXPORTED, UPSTREAM, LIBRARIES, ARCHIVE = map(Path, sys.argv[1:])
    ARCHIVE.write_bytes(with_importer(EXPORTED, importer_files(UPSTREAM, LIBRARIES)))
