# S11 — One progress element

**Phase 2 · Depends on: S10 · Size S · Audit: C3**

**Goal.** Replace four busy signals with one.

**Requirements.**

1. Delete: the thinking illustration (`assistant-thinking.svg` usage), the typing dots, the streaming progress bar (`.msg__stream-edge`).
2. Keep the real server stages, rendered as one line at the top of the assistant message: while running, `Checking your decision…` with a subtle shimmer on the text (static under reduced motion) and the current stage label; after the answer, it collapses to `Checked N things` (a `<details>` you can open to see the ticked list). This replaces `LiveSteps`, `Thinking` and `DoneSteps`.
3. If Astryx Go: use `ChatToolCalls` with `calls` mapped from `trailLines(stages)`.
4. Screen readers: one `role="status"` announcement per stage change, none per token.
5. Do not show recorded values, cut-offs or rules in the trail (existing rule in `DoneSteps`).

**Acceptance criteria.**

- [ ] During a run, exactly one moving element is on screen.
- [ ] Existing trail tests updated; new test asserts collapsed label and count.
