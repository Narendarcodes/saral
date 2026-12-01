# S17 — Dashboard simplification

**Phase 3 · Depends on: S16 · Size S · Audit: I3**

**Requirements.**

1. Layout, top to bottom: `Hello, {first name}` · **Next step** card (one sentence + one primary button) · **Applications** list · a single help row (`Questions? Ask Saral · Talk to a person`).
2. Delete the summary strip (profile %, count, newest — duplicated by the list). Move "Profile n% complete" into the Next-step card only when the profile blocks applying.
3. Delete the two sidebar cards; the help row replaces them.
4. "Check eligibility" and "Start an application" appear only in the empty state or as the Next-step action — not both always.
5. Demo loan card: show only behind the existing demo flag, with a single "Demo" badge (drop both "Preview" sentences).
6. First-visit guide: keep the 3 steps, drop the heading's helper; dismiss persists as today.

**Acceptance criteria.**

- [ ] One primary button above the fold.
- [ ] `applications.js` still populates the list; tests/screenshots updated.
