# S04 — Truthful AGENTS.md and agent map

**Phase 0 · Depends on: — · Size S · Audit: A1, A2, A3**

**Goal.** An agent opening the repo learns in one screen what Saral is, where each surface lives, how to run and test it, and the rules it must not break.

**Requirements.**

1. Rewrite `AGENTS.md` (≤ 150 lines). Keep every existing rule (synthetic data, no secrets, voice privacy, standalone boundary, commits) but describe **Saral** (consistent with `llms.txt`), with voice/Gnani as one surface.
2. Repository map covering: `apps/loan_advisory_portal` (Frappe portal: `www/` pages, `templates/portal/base.html`, `public/css/portal.css`, `public/js/pages/*`), `apps/web/assistant` (chat island → builds into the portal), `apps/runtime` (CopilotKit/AG-UI gateway), `apps/api` (FastAPI + LangGraph agent), `decision_engine` (ZEN, frozen for UI work), `apps/voice`, `tests/`, `docs/specs/`.
3. A "Change a UI surface" table: surface → source files → tests → build command.
4. Copy and design rules from this pack's ground rules (rules 2–5), short form.
5. "Working from a spec" section: take the next open spec in `docs/specs/README.md`, one spec per PR, tick acceptance criteria.
6. Add `CLAUDE.md` as a one-line pointer to `AGENTS.md` (some agents only read that file).
7. Update `llms.txt` "Start here" to link `docs/specs/README.md`.

**Acceptance criteria.**

- [ ] No mention of Gnani as the project's identity; Gnani appears only as the voice speech provider.
- [ ] Every path in the map exists (`test -e` each).
- [ ] Commands in AGENTS.md run as written on a clean checkout.
