# S10 — Messages and message actions

**Phase 2 · Depends on: S08 · Size M · Audit: C8**

**Goal.** Messages read like ChatGPT: quiet, wide, with actions on demand.

**Requirements.**

1. **User message:** right-aligned bubble, max 70% width, `--paper-2` fill, no border, radius 18 px, `white-space: pre-wrap`.
2. **Assistant message:** no bubble, full column width, a 24 px Saral mark at top-left (decorative, `alt=""`), body in `--text-md` at 1.6 line-height. Markdown via the existing `markdown.tsx`.
3. **Actions row** under each assistant message, visible on hover and on keyboard focus within the message, always visible on touch devices and on the latest message: Copy (copies the answer text, toast "Copied"), Helpful, Not helpful, Retry (latest only; re-runs the last question). Icon buttons with tooltips and `aria-label`s.
4. After voting, the chosen thumb stays filled and the other hides; remove the "Thanks for the feedback." text. On failure, show a tooltip "Couldn't send" and re-enable.
5. Follow-up chips (max 3) only under the latest answer, only when not busy.
6. Remove `.msg__foot` text, `.feedback__thanks` and related CSS.

**Acceptance criteria.**

- [ ] Visual matches the target in the audit §5.
- [ ] Copy works (clipboard mocked in tests); votes still call `sendAnswerFeedback` once per answer.
- [ ] Keyboard: Tab reaches each action in order; focus ring visible.
