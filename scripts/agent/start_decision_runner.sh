#!/usr/bin/env bash
# Always-on decision runner: polls Frappe for SUBMITTED applications and runs each through the
# bureau gate + ZEN engine, persisting decision evidence. See ops/decision_runner.py.
set -euo pipefail
ROOT=${ROOT:-/data/home/saral}
cd "$ROOT"
mapfile -t LINES < <("$ROOT/.venv/bin/python" - "$ROOT/config/decision.env" <<'PY'
import sys
for line in open(sys.argv[1]):
    line = line.strip()
    if not line or line.startswith('#') or '=' not in line:
        continue
    k, v = line.split('=', 1)
    print(k + '=' + v)
PY
)
exec env "${LINES[@]}" PYTHONPATH="$ROOT:$ROOT/apps/api/src:$ROOT/apps/bureau/src" \
  "$ROOT/.venv/bin/python" -m ops.decision_runner
