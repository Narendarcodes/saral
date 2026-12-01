# S15 — One navigation system

**Phase 3 · Depends on: S05 · Size M · Audit: I1, I4**

**Goal.** One nav on desktop, one on mobile, no duplicates.

**Scope.** `templates/portal/base.html`, `public/js/portal.js`, `portal.css`.

**Requirements.**

1. Desktop (≥ 960 px): the rail only. Primary items: **Home** (`/borrower`), **Assistant**, **Documents**, **Apply**, **Profile**. Remove "My applications" (duplicate of Home). Group the rest under a collapsible **More**: Loan products, Check eligibility, Identity check, Repayments, Help.
2. Remove the desktop top bar entirely. On mobile, keep a minimal top bar (logo + page title) and the bottom tab bar (Home, Assistant, Apply, Documents, More). The "Menu" button and the tab bar "More" must open the same sheet.
3. Rail user block: avatar + name only (drop "Signed in" secondary label); Log out moves into a small menu on the avatar.
4. Footer: one line — `Help · Products · Terms · Privacy`. Move "About the illustrations" into the help page. Keep "We never ask for your password…" only on the login page and help page.
5. Active state uses `aria-current="page"` on exactly one link.

**Acceptance criteria.**

- [ ] Desktop: one nav landmark labelled "Main". Mobile: top bar has no nav links; tab bar + sheet only.
- [ ] Every previous destination is still reachable in ≤ 2 clicks.
- [ ] Keyboard and screen-reader walk documented in the PR (reuse the existing acceptance format).
