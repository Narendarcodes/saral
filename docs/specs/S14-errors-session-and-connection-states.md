# S14 — Errors, session and connection states

**Phase 2 · Depends on: S09 · Size S · Audit: C7**

**Goal.** Errors are short, inline and recoverable.

**Requirements.**

1. Run failure: under the user's message, a single line `Couldn't answer that.` with a Retry text button. No illustration, no second sentence. (Keep the guarantee "nothing changed on your application" in the help page instead.)
2. Session expired / conversation conflict / busy (503) / select application: shown as the composer `status` line (one sentence each, from `friendlyError`, shortened), not as a thread message. Session expired keeps the redirect to sign-in.
3. Not connected: composer disabled; status `Connecting…` only after 1.5 s (avoid flashes).
4. Remove `service-unavailable.svg` usage and `.msg--error` art CSS.

**Acceptance criteria.**

- [ ] Each error class has a unit test asserting its text and placement.
- [ ] Retry re-runs without duplicating the user message (existing behaviour preserved).
