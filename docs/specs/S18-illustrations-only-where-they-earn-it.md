# S18 — Illustrations only where they earn it

**Phase 3 · Depends on: S16 · Size S · Audit: V4**

**Requirements.**

1. Keep illustrations only in: empty states (no applications, no documents, no repayments), decision outcomes (approved, not approved, info requested), 404, service unavailable page, login.
2. Remove from page heads (`page-head--art`, `dash-hero__art`, `documents-header`, `help-header`, `profile-header`, wizard step art, assistant art).
3. Cap size at 120 px tall; one per screen.
4. Delete unused SVGs and their `ASSETS.md` entries; keep licence notes for those kept.

**Acceptance criteria.**

- [ ] `grep -c illustrations/` ≤ 1 per template.
- [ ] Unused files removed (`grep -rn <file>` returns nothing before deletion).
