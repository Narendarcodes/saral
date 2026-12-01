# S01 — CI runs TypeScript checks, tests and build

**Phase 0 · Depends on: — · Size S · Audit: D1, D4**

**Goal.** No TypeScript change can merge without type-checking, tests and a successful island build.

**Scope.** `.github/workflows/ci.yml` (or a new `ci-web.yml`), `apps/web/assistant/package.json`, `apps/runtime/package.json`, new `scripts/check_bundle.mjs`.

**Requirements.**

1. Add a job `web` (ubuntu-latest, Node LTS) with two matrix entries: `apps/web/assistant` and `apps/runtime`.
2. For each: install with the lockfile chosen in S03 (until S03 lands, use `npm ci`), then `npm run typecheck` and `npm test`.
3. For `apps/web/assistant` also run `npm run build` and then `git diff --exit-code -- apps/loan_advisory_portal/loan_advisory_portal/public/js/assistant` so a stale committed build fails CI.
4. Add `scripts/check_bundle.mjs` that reads the built folder and fails if: entry `assistant.js` gzip > a budget, chunk count > a budget, or folder size > a budget. Budgets live in `apps/web/assistant/bundle-budget.json`. Initial budget = current size + 5% (so it passes today); S02 tightens it.
5. Run the existing `tests/e2e` only if it is already runnable headless; otherwise leave it out and note it in the PR.

**Out of scope.** Changing any source code; Python CI.

**Acceptance criteria.**

- [ ] CI shows separate `ruff + pytest` and `web (assistant)`, `web (runtime)` checks.
- [ ] A PR that introduces a type error in `chat-panel.tsx` fails CI (demonstrate in a throwaway commit, then revert).
- [ ] A PR that edits island source without rebuilding fails CI.
- [ ] `bundle-budget.json` exists and is enforced.

**Verify.** Push a branch, confirm all checks run and pass.
