"""Leave the first colour texture's header readable for the cutout check, but omit its texels."""

import sys
from pathlib import Path

sys.path.insert(0, sys.argv[1])
from asset.asset_pack import build_pack, parse_pack
from r3d.texture import texture_asset

source, target = map(Path, sys.argv[2:])
entries = parse_pack(source.read_bytes())
for name, (kind, data) in entries.items():
    if kind == texture_asset.TYPE and texture_asset.HEADER.unpack_from(data)[1] == texture_asset.INDEX4:
        entries[name] = kind, data[:texture_asset.HEADER.size]
        break
else:
    raise ValueError(f"{source} has no colour texture")
target.parent.mkdir(parents=True, exist_ok=True)
target.write_bytes(build_pack([(name, *entry) for name, entry in entries.items()]))
