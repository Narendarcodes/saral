# AGENTS.md

Guidance for coding agents (and people) working in this repository.

**Saral** is a loan advisory agent for Indian personal-loan borrowers. A deterministic rules engine (ZEN) makes the decision; a LangGraph agent explains it in plain English, Hindi or Telugu. Borrowers reach it through a Frappe portal with a React chat island, and by phone through a LiveKit voice worker that uses Gnani speech. Saral explains, it never decides. All data is synthetic. See [`llms.txt`](llms.txt) for the one-page overview.

## Rules

- **Synthetic data only.** Never add real personal details, customer records, call recordings or transcripts.
- **No secrets in Git.** Never commit `.env`, API keys, credentials, local runtime state or caller-directory exports. Load keys (including `GNANI_API_KEY`) from the environment; never log secret values.
- **Voice privacy.** Keypad digits and sensitive caller information never reach the LLM, transcripts or logs. Caller-ID and keypad verification are demo-grade, not production authentication.
- **Decisions are frozen for UI work.** Do not change decision logic (`decision_engine/`), reason wording, consent text or the [reason disclosure policy](docs/saral/REASON_DISCLOSURE_POLICY.md) as part of a UI, copy or tooling change.
- **Standalone boundary.** The core path runs without another product's code, data or infrastructure. Keep optional integrations isolated.
- **Measured claims only.** Do not state an unmeasured number (latency, accuracy, coverage); mark it as not yet measured.
- **Commits.** `.githooks/pre-commit` runs ruff and the tests. `--no-verify` is fine for docs-only commits if CI is green before merge. Never force-push `main`.

## Repository map

| Path | What it is |
|---|---|
| `apps/loan_advisory_portal/` | Frappe app: borrower portal pages (`www/`), shell (`templates/portal/base.html`), styles (`public/css/portal.css`), page scripts (`public/js/pages/`), APIs (`api/`), doctypes |
| `apps/web/assistant/` | React 19 chat island (CopilotKit / AG-UI). Builds into the portal's `public/js/assistant/` |
| `apps/runtime/` | Node gateway: CopilotKit runtime in front of the FastAPI AG-UI endpoint |
| `apps/api/src/loan_advisory/` | FastAPI service and LangGraph agent |
| `decision_engine/` | ZEN rules engine and policies (frozen for UI work) |
| `apps/voice/`, `scripts/voice/` | LiveKit voice worker, Gnani speech, keypad verification |
| `rag/` | Policy retrieval |
| `tests/` | Python suite; `tests/js/` portal script tests; `tests/e2e/` browser checks |
| `docs/specs/` | Spec pack for UI / UX / DX / AX work, one spec per PR |
| `docs/` | Architecture, development, policy and evaluation docs |

## Change a UI surface

| Surface | Source | Tests | Build |
|---|---|---|---|
| Portal pages | `apps/loan_advisory_portal/loan_advisory_portal/www/`, `templates/portal/`, `public/css/`, `public/js/` | `tests/test_borrower_copy.py`, `tests/js/`, `tests/e2e/` | none (served as is) |
| Chat island | `apps/web/assistant/src/` | `apps/web/assistant/src/*.test.ts(x)` | `cd apps/web/assistant && npm ci && npm run build`, then commit the output under `public/js/assistant/` (the Frappe image has no Node) |
| Runtime gateway | `apps/runtime/src/` | `apps/runtime/test/` | `cd apps/runtime && npm ci && npm run build` |

## Design and copy rules

- Subtract first: if a requirement can be met by deleting code, delete it.
- One H1 per screen. At most one helper sentence per section. No taglines or secondary labels that repeat the heading; if a screen needs more words, fix the layout.
- Tokens only: no raw hex colours, no ad-hoc font sizes.
- Accessibility holds: keyboard reachable, visible focus, `aria-live` for streaming, WCAG AA contrast, `prefers-reduced-motion` respected.
- When copy changes, update the copy tests in the same PR. Never delete a test to make it pass.

## Working from a spec

Open [`docs/specs/README.md`](docs/specs/README.md), take the lowest-numbered open spec whose dependencies are merged, ship it as one PR, and tick its acceptance criteria in the PR description.

## Run

Python 3.14 in a virtual environment:

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt -r requirements-test.txt
# The agent alone, offline, no Frappe or Docker:
PYTHONPATH=.:apps/api/src python -m loan_advisory.agent.server --offline --no-rag --port 8095
```

The full stack (Frappe, runtime, agent, voice) is in [README.md](README.md#4-full-stack) and [docs/development/setup.md](docs/development/setup.md).

## Test

```bash
python -m ruff check .
python -m pytest tests/ -q
cd apps/web/assistant && npm run typecheck && npm test
cd apps/runtime && npm run typecheck && npm test
```

The full Python suite is heavy on a small machine: run the relevant files while iterating, then the full suite before a PR. CI is in `.github/workflows/`.

## Pull requests

Branch from `main`, one topic per PR, say what changed and how it was checked. Merge only after required CI checks are green.
