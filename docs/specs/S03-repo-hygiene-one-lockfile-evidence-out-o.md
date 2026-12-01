# S03 — Repo hygiene: one lockfile, evidence out of git

**Phase 0 · Depends on: — · Size S · Audit: D2, D3**

**Goal.** A clone is fast, and every agent installs dependencies the same way.

**Requirements.**

1. Pick **one** package manager for `apps/web/assistant` and `apps/runtime` (recommend npm, since `package-lock.json` is the larger, up-to-date one — verify). Delete the other lockfile and `pnpm-workspace.yaml` if pnpm is dropped. Add `"packageManager"` to each `package.json`.
2. Move `docs/borrower-frontend/acceptance/` (≈100 MB) and `docs/borrower-frontend/screenshots/` (≈38 MB) out of the working tree: publish them as a GitHub Release asset (zip) or Git LFS, and replace with a `README.md` linking to it. Keep any small file another doc links to (grep for links first).
3. Add a size guard: a CI step failing if any newly added file under `docs/` exceeds 1 MB.
4. Do **not** rewrite history; note in the PR that a later `git filter-repo` is optional and owner-only.

**Acceptance criteria.**

- [ ] Exactly one lockfile per JS package.
- [ ] `du -sh docs` < 10 MB in the working tree.
- [ ] No broken relative links (`grep -rn "borrower-frontend/acceptance\|borrower-frontend/screenshots" docs README.md`) — all updated.
