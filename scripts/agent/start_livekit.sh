#!/usr/bin/env bash
# Start the self-hosted LiveKit media server for the web phone / voice worker.
# Config and dev keys live in /data/home/voice (git-ignored, 0600).
set -euo pipefail
VOICE=${VOICE:-/data/home/voice}
cd "$VOICE"
[ -f livekit.env ] || { echo 'run once: generate livekit.env + livekit.yaml (keys are local only)' >&2; exit 1; }
pkill -f 'livekit-server --config' || true
setsid nohup ./livekit-server --config livekit.yaml > livekit.log 2>&1 < /dev/null &
sleep 2
curl -s -o /dev/null -w 'livekit http %{http_code}\n' http://127.0.0.1:7880
