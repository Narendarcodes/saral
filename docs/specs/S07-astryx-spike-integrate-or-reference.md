# S07 — Astryx spike: integrate or reference

**Phase 1 · Depends on: S02, S05 · Size M · Audit: §4**

**Goal.** Decide, with numbers, whether the island uses Meta Astryx components directly.

**Requirements.**

1. In `apps/web/assistant`: `npm install -E @astryxdesign/core @stylexjs/stylex @astryxdesign/theme-neutral` and `npm install -D -E @astryxdesign/cli`; run `npx @astryxdesign/cli init` (it writes component guidance into AGENTS.md — merge it under a "Astryx" heading, do not overwrite S04's content).
2. Build a throwaway screen `src/spike/AstryxChat.tsx` with `ChatLayout`, `ChatMessageList`, `ChatMessage`, `ChatComposer` (with `onStop`/`isStopShown`), `ChatToolCalls`, `Citation`.
3. Create `src/theme/saral.ts` (or CSS variables) mapping Saral tokens (paper, card, ink, coral, deep, radii, font) onto Astryx theme variables. Use `npx @astryxdesign/cli component ChatLayout --detail full` for the variable names.
4. Measure: added gzip to the entry, added CSS, whether Astryx CSS touches any portal selector (run `css-collisions.test.ts` against the built CSS), keyboard and screen-reader behaviour of the composer.
5. **Go** if: added gzip ≤ 60 KB, no collisions, a11y equal or better. **No-go** otherwise.
6. Write `docs/specs/decisions/ADR-001-astryx.md` with the numbers and the decision. Delete the spike screen.

**Rules either way.** Portal pages (Jinja) never load React or Astryx; they use Astryx only as a visual reference via tokens. Keep Saral's own `markdown.tsx` (it has no HTML channel; do not replace it with a Markdown component that renders HTML).

**Acceptance criteria.**

- [ ] ADR-001 exists with measurements and a Go/No-go.
- [ ] If Go: dependencies pinned exactly, theme file committed, budgets in `bundle-budget.json` updated.
- [ ] If No-go: dependencies removed; S08–S14 proceed with hand-built components following the same anatomy.
