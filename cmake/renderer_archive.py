"""Bundle the host library with the tools without changing autana's bake inputs."""

import gzip
import sys
import tarfile
from pathlib import Path


def bundle(tools: Path, library: Path, output: Path) -> None:
    with tarfile.open(tools) as source, gzip.GzipFile(output, "wb", mtime=0) as compressed:
        with tarfile.open(mode="w", fileobj=compressed) as archive:
            for entry in source:
                archive.addfile(entry, source.extractfile(entry) if entry.isfile() else None)
            entry = tarfile.TarInfo(library.name)
            entry.size = library.stat().st_size
            with library.open("rb") as binary:
                archive.addfile(entry, binary)


if __name__ == "__main__":
    bundle(*map(Path, sys.argv[1:]))
