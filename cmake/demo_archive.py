"""Assemble the editable demo project from pinned assets and Loupe's walk."""

import gzip
import io
from pathlib import Path
import sys
import tarfile


def write_archive(source: Path, destination: Path) -> None:
    root = "launcher/demo/"
    walk = "capybara_sponza/"
    files = {}
    with tarfile.open(source) as archive:
        for item in archive:
            if item.isfile():
                name = item.name.removeprefix(root).replace("capybara/", walk, 1)
                files[name] = archive.extractfile(item).read()
    files[walk + "sponza.textures.toml"] = files["sponza/sponza.textures.toml"]
    # The scene's weld is in its meshes' keys, where autana has one.
    if "sponza/sponza.weld.toml" in files:
        files[walk + "sponza.weld.toml"] = files["sponza/sponza.weld.toml"]
    for path in sorted((Path(__file__).resolve().parents[1] / "demos" / walk).glob("*.toml")):
        files[walk + path.name] = path.read_text(encoding="utf-8").encode()
    # The cache uses the archive digest. Keep it independent of checkout times.
    with destination.open("wb") as raw, gzip.GzipFile(filename="", mode="wb", fileobj=raw, mtime=0) as compressed:
        with tarfile.open(mode="w", fileobj=compressed) as archive:
            for name, data in sorted(files.items()):
                entry = tarfile.TarInfo(root + name)
                entry.size = len(data)
                archive.addfile(entry, io.BytesIO(data))


if __name__ == "__main__":
    write_archive(Path(sys.argv[1]), Path(sys.argv[2]))
