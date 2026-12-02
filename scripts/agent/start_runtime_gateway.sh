#!/usr/bin/env bash
# Start the CopilotKit runtime gateway (apps/runtime) for the browser chat.
# The browser reaches it through the frontend nginx at /api/copilotkit.
set -euo pipefail
ROOT=${ROOT:-/data/home/saral}
cd "$ROOT/apps/runtime"
[ -d dist ] || npm run build
exec env \
  AGENT_RUNTIME_HOST="${AGENT_RUNTIME_HOST:-0.0.0.0}" \
  AGENT_RUNTIME_PORT="${AGENT_RUNTIME_PORT:-4000}" \
  AGENT_AGUI_URL="${AGENT_AGUI_URL:-http://127.0.0.1:8095/api/agui}" \
  FRAPPE_BASE_URL="${FRAPPE_BASE_URL:-http://127.0.0.1:8082}" \
  AGENT_WEB_ORIGINS="${AGENT_WEB_ORIGINS:-https://8082-agqxilm2wyzclhvzcm7jxvg2ea.instabox.tech}" \
  node dist/index.js
