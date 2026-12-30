#!/usr/bin/env bash
# Compile the pinned Rune app in an isolated preview directory; never mutate the live export.
set -euo pipefail
root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
rune_source=${1:?Usage: scripts/build-rune-preview.sh /path/to/rune-checkout}
rune_source=$(cd -- "$rune_source" && pwd)
expected=fe9b5cfd5409a32d66958d3ecad4645197ae2c75
[[ $(git -C "$rune_source" rev-parse HEAD) == "$expected" ]] || { echo 'Rune checkout does not match the pinned revision' >&2; exit 1; }
[[ $(wasm-bindgen --version) == 'wasm-bindgen 0.2.129' ]] || { echo 'Use wasm-bindgen-cli 0.2.129' >&2; exit 1; }
cd "$root/rune-explorer"
out="$root/tmp/rune-work-explorer"
"$rune_source/scripts/web-build.sh" portfolio-work-explorer --out "$out" --size --no-html
python3 - "$root/rune-explorer/index.html" "$out" <<'PY'
from hashlib import sha256
from pathlib import Path
import sys
source, output = Path(sys.argv[1]), Path(sys.argv[2])
html = source.read_text().replace('__RUNE_JS_HASH__', sha256((output / 'app.js').read_bytes()).hexdigest()[:16]).replace('__RUNE_WASM_HASH__', sha256((output / 'app_bg.wasm').read_bytes()).hexdigest()[:16])
(output / 'index.html').write_text(html)
PY
printf 'Preview output: %s\n' "$out"
du -sh "$out"
