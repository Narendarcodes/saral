# S09 — Composer: textarea, Stop, actions

**Phase 2 · Depends on: S08 · Size M · Audit: C2, C9, C6**

**Goal.** A composer that behaves like ChatGPT's.

**Requirements.**

1. Replace `<input type="text">` with an auto-growing `<textarea>` (1 to 8 rows, then scroll). Enter sends; Shift+Enter inserts a newline; IME composition (`isComposing`) never sends.
2. Placeholder: `Ask Saral…` (localised in S20).
3. Send is an icon button (arrow-up) with `aria-label="Send"`, disabled when empty. While a run streams it becomes **Stop** (`aria-label="Stop"`) calling the agent's abort; the partial answer stays, marked stopped, and is not recorded by `onAnswered`.
4. A ＋ button opens a small menu: **What-if** (opens the what-if form *attached above the composer* as a composer drawer, not inside the log). Remove the floating "Try a what-if" chip and the `whatif-panel` in the log.
5. A mic button starts/stops voice (reusing `VoicePanel` logic headlessly); while live, the composer shows a compact voice strip (state + level ring + End). The voice drawer is removed.
6. Under the composer, exactly one line: `Saral explains decisions; a person makes them.` (one sentence; replaces `TRUST_LINE`). Remove "Connecting…" note — use the composer's disabled state plus a tooltip instead.
7. Focus returns to the textarea after send, stop and errors.
8. If Astryx Go: `ChatComposer` with `onSubmit`, `onStop`, `isStopShown`, `headerActions`/`sendActions` slots, `status` (used in S14).

**Acceptance criteria.**

- [ ] Multi-line questions are sent with line breaks preserved.
- [ ] Stop cancels within 500 ms and the next question works.
- [ ] Tests: Enter / Shift+Enter / IME, Stop, What-if from the ＋ menu, voice toggle.
