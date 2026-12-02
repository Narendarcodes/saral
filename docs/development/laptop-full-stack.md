# Running the full Saral stack on a laptop

Everything on one Windows machine: the Frappe portal in Docker, the advisory agent,
bureau, decision runner, CopilotKit gateway, and the LiveKit voice plane. Nothing
leaves the laptop; the browser talks only to `localhost`.

## Topology

```
browser → http://localhost:8082 (nginx, docker)
             ├─ /api/copilotkit → node gateway :4000 → agent :8095 (Frappe-backed)
             ├─ /api/*, /assets/* → Frappe backend (docker)
             └─ /borrower/call → ws://localhost:7880 (LiveKit on the laptop)
                                    └─ voice worker (Gnani) → agent :8095
agent :8095 → http://localhost:8082 (read-only Frappe identity)
decision runner → bureau :8011 + Frappe evidence service identity
```

## One-time setup

1. Build the bench image (Frappe + ERPNext + Lending v16):
   `docs/development/setup.md` → "build it first" block (frappe_docker at pin
   `e08b50c`, LF-clean `resources/core/*.sh`, `apps.json` from this repo).
2. Build the portal layer from this repo:
   `docker build -f infra/frappe/Dockerfile.loan-advisory -t saral-gnani-frappe:separated-20261111 apps/loan_advisory_portal`
3. `docker volume create saral_gnani_db-data saral_gnani_redis-queue-data saral_gnani_sites`
4. `docker compose -f infra/frappe/saral.yml -f infra/frappe/saral.image.yml -f infra/frappe/saral.laptop.yml up -d --pull missing`
5. Create the site (`infra/frappe/bootstrap/create_site.sh` with
   `FRAPPE_SITE=loanportal.local FRAPPE_BACKEND=saral_gnani-backend-1`, DB root
   password `123` from saral.yml) — it installs erpnext, lending, and the portal app.
6. Per-container asset links: `sites/assets` is a symlink into each container's own
   image layer, so expose the portal's `public/` in **backend and frontend**:
   `docker exec -u root <c> ln -sfn /home/frappe/frappe-bench/apps/loan_advisory_portal/loan_advisory_portal/public /home/frappe/frappe-bench/assets/loan_advisory_portal`
   (dies with the container; re-run after recreating it).
7. Chat route: nginx (frontend container) has no `/api/copilotkit` location — add one
   proxying to `http://host.docker.internal:4000` with `proxy_buffering off`
   (SSE) and reload; re-run after recreating the container.
8. Restore or seed the site: either `bench --site loanportal.local restore
   --db-root-password 123 --force --with-private-files ... --with-public-files ...`
   from a bench backup (carries users, applications, decisions, site config), or
   `infra/frappe/bootstrap/seed.sh` + `scripts/agent/prepare_demo.py`.
   After a restore, merge the backup `site_config_backup.json` into the local
   site config but keep the local `db_name/db_password/db_user`.

## Running services (host side)

`.venv` from `requirements.txt` (Python 3.14), node 24 for `apps/runtime`:

```bash
# bureau
PYTHONPATH=.;apps/bureau/src python -m ops.bureau_fixture_server --fixture data/synthetic/bureau/cases_120.json --port 8011
# agent (live Frappe-backed, no RAG)
set -a; . config/agent.env; set +a
PYTHONPATH=.;apps/api/src python -m loan_advisory.agent.server --host 127.0.0.1 --port 8095 --no-rag --design open
# decision runner
set -a; . config/decision.env; set +a
PYTHONPATH=.;apps/api/src;apps/bureau/src python -m ops.decision_runner
# gateway (apps/runtime, after npm install && npm run build)
AGENT_AGUI_URL=http://127.0.0.1:8095/api/agui FRAPPE_BASE_URL=http://127.0.0.1:8082 \
  AGENT_WEB_ORIGINS=http://localhost:8082 node dist/index.js
```

`config/agent.env` needs `FRAPPE_URL=http://127.0.0.1:8082`, the read-only
`FRAPPE_API_KEY/SECRET`, `GROQ_API_KEY`, and `AGENT_ASSERTION_SECRET` (same value as
the site config's `agent_assertion_secret`). `config/decision.env` additionally needs
the evidence-service identity (`EVIDENCE_FRAPPE_*`) and `SARAL_BUREAU_URL=http://127.0.0.1:8011`.

The voice plane (LiveKit server + worker) is the same as
`docs/voice/laptop-media-plane.md`, with `AGENT_HTTP=http://127.0.0.1:8095` and
`FRAPPE_URL=http://127.0.0.1:8082` in the worker's env.

## Gotchas

- `AGENT_STORE`/`--offline`: without `--offline` the open-design agent is LIVE — it
  reads Frappe by document NAME (`ACC-LOAP-2026-000xx`), not the seed external ref
  (`APP-TEST-00x`). Assertions must carry the real Frappe application id; Frappe's
  `mint_assertion` does that for browser sessions.
- Git Bash `set -a; . file` chokes on CRLF env files: keep them LF.
- Windows console: `PYTHONIOENCODING=utf-8` for any script printing ₹.
- **Never use `http://localhost` between the Python services**: on Windows Python resolves
  localhost to ::1 first and Docker Desktop publishes ports on IPv4 only, so every request
  stalls ~2s on the IPv6 attempt (a four-read agent turn took 17s; with 127.0.0.1 it takes
  ~4s). Use `127.0.0.1` in every env file. Browsers handle ws://localhost fine.
