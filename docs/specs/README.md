# Saral spec pack

> **Start with [HANDOFF.md](HANDOFF.md)**: what is done, the PR merge order, and the next three specs.

# How to use this pack

This pack turns the audit into 22 independent specs. **One agent takes one spec, ships one PR, and stops.** Specs are ordered; take the lowest-numbered spec whose dependencies are merged.

Put this folder in the repo as `docs/specs/`. Each spec also exists as its own file (for example `S01-ci-runs-typescript-checks-tests-and-buil.md`) so an agent can be handed exactly one.

## Ground rules for every spec (read before starting)

1. **Never change what the borrower is told about a decision.** Decision reasons, consent text, disclosure policy (`docs/saral/REASON_DISCLOSURE_POLICY.md`), privacy rules in `AGENTS.md` and anything under `decision_engine/` are frozen. This pack changes presentation, structure and tooling only.
2. **Subtract first.** If a requirement can be met by deleting code, delete it. A spec that adds more lines than it removes must say why in the PR.
3. **Copy rules.** One H1 per screen. At most one helper sentence per section, one sentence long, no trailing tagline. No secondary labels that repeat the heading. If a screen needs more words to make sense, change the layout instead.
4. **Design rules.** Tokens only (no raw hex, no ad-hoc font sizes). Type scale: 12 / 14 / 16 / 20 / 24 / 32 px. Spacing: the existing `--s1…--s8` scale. Radii 4 / 6 / 8 + pill. One shadow, floating elements only. No illustrations outside empty and outcome states.
5. **Accessibility is not optional.** Keyboard reachable, visible focus, `aria-live` for streaming, WCAG AA contrast, `prefers-reduced-motion` respected. Existing axe checks must stay green.
6. **Tests move with copy.** When text changes, update `tests/test_borrower_copy.py`, `tests/test_call_saral_copy.py`, `apps/web/assistant/src/copy.test.tsx` and related tests in the same PR. Never delete a test to make it pass; replace it with one that asserts the new behaviour.
7. **Rebuild the island** after any change in `apps/web/assistant` (`npm run build`) and commit the output — the Frappe container has no Node.
8. **PR template:** what changed, which spec, before/after screenshot for UI specs, the Appendix-B measurements from the audit when relevant, and the commands you ran.

## Definition of Done (all specs)

- `python -m ruff check .` and `python -m pytest tests/ -q` pass.
- From S01 onward: `npm run typecheck && npm test && npm run build` pass in `apps/web/assistant`, `npm run typecheck && npm test` in `apps/runtime`.
- Every acceptance criterion in the spec is checked off in the PR description.
- No unrelated file changes.

## Spec index

| ID | Title | Phase | Depends on | Size |
|---|---|---|---|---|
| [S01](S01-ci-runs-typescript-checks-tests-and-buil.md) | CI runs TypeScript checks, tests and build | 0 | — | S |
| [S02](S02-bundle-diet-drop-the-unused-copilotkit-u.md) | Bundle diet: drop unused CopilotKit UI layer | 0 | [S01](S01-ci-runs-typescript-checks-tests-and-buil.md) | M |
| [S03](S03-repo-hygiene-one-lockfile-evidence-out-o.md) | Repo hygiene: one lockfile, evidence out of git | 0 | — | S |
| [S04](S04-truthful-agents-md-and-agent-map.md) | Truthful AGENTS.md and agent map | 0 | — | S |
| [S05](S05-design-tokens-and-type-scale.md) | Design tokens and type scale | 1 | [S01](S01-ci-runs-typescript-checks-tests-and-buil.md) | M |
| [S06](S06-delete-layered-css-generations.md) | Delete layered CSS generations | 1 | [S05](S05-design-tokens-and-type-scale.md) | M |
| [S07](S07-astryx-spike-integrate-or-reference.md) | Astryx spike: integrate or reference | 1 | S02, S05 | M |
| [S08](S08-chat-shell-chatgpt-style-layout.md) | Chat shell: ChatGPT-style layout | 2 | [S07](S07-astryx-spike-integrate-or-reference.md) | L |
| [S09](S09-composer-textarea-stop-actions.md) | Composer: textarea, Stop, actions | 2 | [S08](S08-chat-shell-chatgpt-style-layout.md) | M |
| [S10](S10-messages-and-message-actions.md) | Messages and message actions | 2 | [S08](S08-chat-shell-chatgpt-style-layout.md) | M |
| [S11](S11-one-progress-element.md) | One progress element | 2 | [S10](S10-messages-and-message-actions.md) | S |
| [S12](S12-empty-state-and-starters.md) | Empty state and starters | 2 | [S09](S09-composer-textarea-stop-actions.md) | S |
| [S13](S13-answer-cards-genui-cleanup.md) | Answer cards (GenUI) cleanup | 2 | [S10](S10-messages-and-message-actions.md) | M |
| [S14](S14-errors-session-and-connection-states.md) | Errors, session and connection states | 2 | [S09](S09-composer-textarea-stop-actions.md) | S |
| [S15](S15-one-navigation-system.md) | One navigation system | 3 | [S05](S05-design-tokens-and-type-scale.md) | M |
| [S16](S16-copy-pass-one-sentence-helpers.md) | Copy pass: one-sentence helpers | 3 | [S15](S15-one-navigation-system.md) | M |
| [S17](S17-dashboard-simplification.md) | Dashboard simplification | 3 | [S16](S16-copy-pass-one-sentence-helpers.md) | S |
| [S18](S18-illustrations-only-where-they-earn-it.md) | Illustrations only where they earn it | 3 | [S16](S16-copy-pass-one-sentence-helpers.md) | S |
| [S19](S19-forms-apply-eligibility-kyc-profile.md) | Forms: apply, eligibility, KYC, profile | 3 | [S16](S16-copy-pass-one-sentence-helpers.md) | M |
| [S20](S20-copy-catalogue-and-localised-chat-chrome.md) | Copy catalogue and localised chat chrome | 4 | [S12](S12-empty-state-and-starters.md) | M |
| [S21](S21-agent-hooks-and-ui-map.md) | Agent hooks and UI map | 4 | S08, S15 | S |
| [S22](S22-visual-and-accessibility-regression-gate.md) | Visual and accessibility regression gate | 4 | S08, S15 | M |

> **S07 decided (1 Dec 2026): No-go.** Astryx adds about 211 KB gzip against a 60 KB budget. S08–S14 build hand-made components that follow Astryx anatomy. See [ADR-001](decisions/ADR-001-astryx.md).
