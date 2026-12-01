# S02 — Bundle diet: drop the unused CopilotKit UI layer

**Phase 0 · Depends on: S01 · Size M · Audit: B1, B2, B3**

**Goal.** The island ships only what renders a chat. Today: 1.25 MB entry JS, 407 chunks, 19 MB on disk (Mermaid, Cytoscape, KaTeX, code highlighter diagrams). Target: entry ≤ 180 KB gzip (excluding LiveKit), ≤ 10 chunks, folder ≤ 1.5 MB.

**Scope.** `apps/web/assistant/src/main.tsx`, `island.tsx`, `chat-panel.tsx`, `voice-panel.tsx`, `vite.config.ts`, `package.json`, the built folder.

**Requirements.**

1. Find which import pulls the diagram stack: run `npx vite build` with `rollup-plugin-visualizer` (dev-only, removed after) and record the import chain in the PR.
2. Replace the CopilotKit v2 provider/hook with the smallest working client. Preferred order:
   a. Keep `@copilotkit/react-core` but import only a headless entry that does not reference the chat UI (if one exists in 1.83).
   b. Otherwise use `@ag-ui/client`'s `HttpAgent` directly (already a runtime dependency) against `/api/copilotkit` (or the AG-UI endpoint the runtime exposes), wrapped in a ~60-line `useAgentRun` hook exposing `messages`, `state`, `isRunning`, `run(question, forwardedProps)`, `abort()`, `setMessages`, `threadId`.
3. Preserve exactly: the `x-frappe-csrf-token` header, `forwardedProps: { application }`, the thread restore flow, `onRunErrorEvent` / state-snapshot handling, and all error classification in `friendlyError`.
4. Load LiveKit with a dynamic `import()` only when the user starts voice.
5. Remove the KaTeX alias from `vite.config.ts` if it is no longer needed.
6. Tighten `bundle-budget.json` to the targets above.

**Out of scope.** Any visual change.

**Acceptance criteria.**

- [ ] `ls .../public/js/assistant/chunks | wc -l` ≤ 10; no file name contains `Diagram`, `mermaid`, `katex`, `cytoscape`.
- [ ] Entry gzip ≤ 180 KB; folder ≤ 1.5 MB.
- [ ] All existing island tests pass (update mocks of `useAgent` if the hook changes).
- [ ] Manual: ask a question, see streamed answer, decision card, citations; reload restores the thread; voice still connects.

**Risk.** AG-UI event names differ between client versions. Pin versions; keep a mapping test.
