#!/usr/bin/env bash
# Build Playground sandbox images declared in playground/service/config/engines.json.
# Usage:
#   bash playground/build-sandboxes.sh                # builds enabled engines (respects PLAYGROUND_ENABLED_ENGINES)
#   bash playground/build-sandboxes.sh sqlite postgres
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
config="$root/service/config/engines.json"

mapfile -t targets < <(python3 - "$config" "$@" <<'PY'
import json, os, pathlib, sys
cfg = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
engines = cfg["engines"]
requested = sys.argv[2:]
if not requested:
    env = os.environ.get("PLAYGROUND_ENABLED_ENGINES", "").strip()
    if env:
        requested = [x.strip() for x in env.split(",") if x.strip()]
    else:
        requested = [k for k, v in engines.items() if v.get("enabled")]
for name in requested:
    if name not in engines:
        raise SystemExit(f"Unknown engine: {name}")
    image = engines[name]["runtime"]["image"]
    print(f"{name}\t{image}")
PY
)

for entry in "${targets[@]}"; do
    IFS=$'\t' read -r engine image <<< "$entry"
    context="$root/sandboxes/$engine"
    if [[ ! -d "$context" ]]; then
        echo "Missing sandbox directory: $context" >&2
        exit 1
    fi
    echo "Building $engine -> $image ($context)"
    docker build -t "$image" "$context"
done
