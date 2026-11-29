#!/usr/bin/env bash
# Start the Saral advisory agent server on this box, with the durable env from config/agent.env.
# Values may contain spaces; a python loader parses the file instead of sourcing it.
set -euo pipefail
ROOT=${ROOT:-/data/home/saral}
cd "$ROOT"
mapfile -t LINES < <("$ROOT/.venv/bin/python" - "$ROOT/config/agent.env" <<'PY'
import sys
for line in open(sys.argv[1]):
    line = line.strip()
    if not line or line.startswith('#') or '=' not in line:
        continue
    k, v = line.split('=', 1)
    print(k + '=' + v)
PY
)
exec env "${LINES[@]}" PYTHONPATH="$ROOT:$ROOT/apps/api/src" \
  "$ROOT/.venv/bin/python" -m loan_advisory.agent.server \
  --host "${AGENT_HOST:-0.0.0.0}" --port "${AGENT_PORT:-8095}" --no-rag --design open "$@"
