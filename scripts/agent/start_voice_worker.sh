#!/usr/bin/env bash
# Start the LiveKit voice worker on this box. Speech is Gnani (Prisma STT + Timbre TTS);
# the LiveKit server itself is started separately (see start_livekit.sh).
# Env: config/agent.env (FRAPPE_*, GNANI_API_KEY) + /data/home/voice/livekit.env (LIVEKIT_*).
set -euo pipefail
ROOT=${ROOT:-/data/home/saral}
VOICE=${VOICE:-/data/home/voice}
cd "$ROOT/apps/voice"
merge_env() {
  "$ROOT/.venv/bin/python" - "$@" <<'PY'
import sys
for path in sys.argv[1:]:
    try:
        for line in open(path):
            line = line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            k, v = line.split('=', 1)
            print(k + '=' + v)
    except FileNotFoundError:
        pass
PY
}
mapfile -t LINES < <(merge_env "$ROOT/config/agent.env" "$VOICE/livekit.env")
exec env "${LINES[@]}" AGENT_HTTP=${AGENT_HTTP:-http://127.0.0.1:8095}   VOICE_TURN_LOG="$VOICE/turns.jsonl" PYTHONPATH="$ROOT/apps/voice:$ROOT/apps/api/src"   "/data/home/venv-voice/bin/python" agent_worker.py start
