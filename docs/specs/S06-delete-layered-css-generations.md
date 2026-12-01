# S06 — Delete layered CSS generations

**Phase 1 · Depends on: S05 · Size M · Audit: V2**

**Goal.** Each selector is defined once. Today 121 selectors repeat in `portal.css` and 48 in `assistant.css`.

**Requirements.**

1. Write `scripts/css_duplicates.py` listing selectors defined more than once (ignoring media queries, which are allowed to re-declare).
2. For each duplicate, merge into one rule holding the effective (last-wins) declarations; delete the dead ones. Remove "v2/v3/v4/final" history comments; keep only comments that explain a non-obvious *why* (e.g. contrast reasons).
3. Delete selectors that match nothing: grep templates, `public/js`, and TSX for each class; remove unused rules.
4. Add the duplicate script to CI with an allow-list file (empty target).

**Acceptance criteria.**

- [ ] Duplicate selector count = 0 for both files (outside media queries).
- [ ] `portal.css` line count reduced by ≥ 30% (report before/after).
- [ ] `css-collisions.test.ts` passes; screenshots unchanged versus S05.
