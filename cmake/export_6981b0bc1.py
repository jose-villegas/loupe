"""Backport autana #1853's retained FFmpeg build to Loupe's carried tools only."""

from pathlib import Path
import sys


def export(checkout: Path, archive: Path) -> None:
    sys.path.insert(0, str(checkout / "launcher/tools"))
    from r3d import tool_export

    files = tool_export.entries()
    files["launcher/tools/device/ffmpeg-pin.json"] = Path(__file__).with_name("ffmpeg-pin.json").read_text(
        encoding="utf-8"
    ).encode()
    tool_export.write(archive, files)


if __name__ == "__main__":
    export(Path(sys.argv[1]), Path(sys.argv[2]))
