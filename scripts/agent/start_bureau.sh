#!/usr/bin/env bash
# Synthetic bureau on loopback :8011 with the committed 120-case fixture.
# Portal applications not in the fixture get on-demand generated reports.
set -euo pipefail
ROOT=${ROOT:-/data/home/saral}
cd "$ROOT"
exec env PYTHONPATH="$ROOT:$ROOT/apps/bureau/src" \
  "$ROOT/.venv/bin/python" -m ops.bureau_fixture_server \
  --fixture "$ROOT/data/synthetic/bureau/cases_120.json" \
  --port "${SARAL_BUREAU_PORT:-8011}"
