# S13 — Answer cards (GenUI) cleanup

**Phase 2 · Depends on: S10 · Size M · Audit: C4**

**Goal.** Cards inside answers are consistent, compact and never repeat the text above them.

**Scope.** `src/genui/blocks.tsx`, `registry.tsx`, `catalog.ts`, `plan-panel.tsx`, `what-if-form.tsx`, CSS.

**Requirements.**

1. One card anatomy for every block: optional title (`--text-sm`, semibold), content, optional single action. 1 px `--line` border, radius 8, no shadow, no icon header, no coloured stripe.
2. **Decision card:** status badge + up to 3 reasons as a list + "Open the decision" link. No extra helper sentence.
3. **Citations:** inline numbered chips in text (existing) plus a compact "Sources" row (Astryx `Citation` if Go) — not a separate large card.
4. **Improvement plan:** rendered as a checklist card inside the answer that produced it. Delete `plan-panel.tsx` and the Plan drawer remnants.
5. **What-if result:** two-column "Recorded / What-if" compact table; one sentence caveat max (keep the existing legal meaning).
6. **Missing information / human assistance / notice:** same anatomy; human assistance shows the reference and one action.
7. Max one card per block type per answer; order: decision → what-if → missing info → plan → human assistance.
8. Update `catalog.ts` doc comments so each block documents its props and when the agent emits it (feeds S21).

**Acceptance criteria.**

- [ ] `blocks.test.tsx`, `visuals.test.tsx`, `catalog.test.ts` updated and passing.
- [ ] No card has more than one helper sentence.
- [ ] No regression in the reason disclosure tests (`tests/test_*disclos*`, `tests/test_borrower_copy.py`).
