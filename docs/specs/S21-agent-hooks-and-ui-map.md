# S21 — Agent hooks and UI map

**Phase 4 · Depends on: S08, S15 · Size S · Audit: A2, A4**

**Goal.** Agents (coding and testing) can find and drive any UI element reliably.

**Requirements.**

1. Add stable `data-slot` attributes to key elements: `chat-thread`, `chat-message` (+ `data-role`), `chat-composer`, `chat-send`, `chat-stop`, `chat-sidebar`, `app-switcher`, `answer-card` (+ `data-type`), `nav-primary`, `next-step`. Never use them for styling.
2. Create `docs/ui-map.md`: each screen → route → template/component files → `data-slot`s → tests → screenshot.
3. Document the GenUI catalogue (`docs/genui.md`) generated from `catalog.ts` comments: block type, props, when emitted, example JSON.
4. Link both from `AGENTS.md` and `llms.txt`.

**Acceptance criteria.**

- [ ] A test asserts each listed `data-slot` renders.
- [ ] `docs/ui-map.md` paths all exist.
