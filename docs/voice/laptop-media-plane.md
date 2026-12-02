# Voice on a laptop (local media plane)

Browser WebRTC through the instabox HTTPS edge drops mid-call. The fix: run the
media plane (LiveKit server + voice worker) on the laptop, keep the brain (advisory
agent, Frappe, prompts) on the VPS.

## Topology

```
browser (portal on VPS :8082)
  └─ WebRTC → LiveKit server on laptop (ws://localhost:7880)
                 └─ voice worker on laptop (Gnani STT/TTS)
                      └─ HTTPS → agent server on VPS :8095 (published)
```

## One-time setup

1. `git clone --depth 1 -b feat/open-agent-design https://github.com/narendarcodes/saral`
2. Download `livekit-server` 1.13.x for Windows.
3. `py -3.11 -m venv venv-voice` and
   `venv-voice\Scripts\pip install "livekit-agents[silero,gnani]==1.8.11" "livekit-plugins-gnani==1.8.11"`
4. Copy secrets from the VPS (never commit them):
   - `voice/caller_directory.json`
   - `voice/livekit.env`: `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `CALLER_VERIFY_HMAC_KEY`
     (must match the VPS site config so Frappe-minted tokens are accepted),
     plus `LIVEKIT_URL=ws://127.0.0.1:7880` and `CALLER_DIRECTORY=<laptop path>`.
   - `config/agent.env`: `GNANI_API_KEY`, `FRAPPE_URL=https://8082-<box>.instabox.tech`,
     `FRAPPE_API_KEY`, `FRAPPE_API_SECRET`, `AGENT_HTTP=https://8095-<box>.instabox.tech`.
5. `voice/livekit.yaml`: port 7880, bind 127.0.0.1, rtc tcp 7881, udp 50000-50200,
   `node_ip: 127.0.0.1`, `keys:` with the same API key/secret pair.

## VPS side (once)

- `instabox port publish narendar-builds 8095 --public` — agent server URL.
- `bench --site loanportal.local set-config livekit_url ws://localhost:7880`
  — browsers now connect to the laptop's LiveKit. The VPS voice worker receives
  no jobs while this is set (expected); revert to `ws://localhost:7880` on the VPS
  LiveKit URL to go back to VPS-only voice.

## Run (two terminals)

```
start-livekit.bat   # livekit-server.exe --config voice\livekit.yaml
start-worker.bat    # venv python start_worker_local.py  → "registered worker" ws://127.0.0.1:7880
```

`start_worker_local.py` mirrors `scripts/agent/start_voice_worker.sh`: it merges
`config/agent.env` + `voice/livekit.env`, sets `PYTHONPATH` to
`apps/voice;apps/api/src`, and runs `agent_worker.py start` from `apps/voice`.

## Test

Sign in to the portal (syn.app.0002@example.invalid for the declined case),
start a call, pick a language, verify with the last-4 of the caller phone
(CUS-TEST-002 → 2188). Local WebRTC should stay solid for the whole call;
transcripts still land in `voice/turns.jsonl`.
