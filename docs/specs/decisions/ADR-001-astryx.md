# ADR-001: Meta Astryx in the chat island

**Status:** Decided, **No-go** (use Astryx as a reference only) · **Date:** 1 Dec 2026 · **Spec:** S07

## Question

Should the React chat island (`apps/web/assistant`) render Astryx components (`@astryxdesign/core`) directly?

## What was measured

Spike on top of S02 (entry 156.3 KB gzip, one LiveKit chunk). Installed exactly `@astryxdesign/core@0.7.17`, `@astryxdesign/theme-neutral@0.7.17`, `@stylexjs/stylex@0.19.2`. A throwaway screen rendered `Theme`, `ChatLayout`, `ChatMessageList`, `ChatMessage`, `ChatComposer` (with `onStop` / `isStopShown`), `ChatToolCalls` and `Citation`, imported from the entry and built with the same Vite config.

| Measure | Baseline (S02) | With Astryx | Added | Budget |
|---|---|---|---|---|
| Entry JS, gzip | 161 KB (Vite figure) | 276 KB | **+115 KB** | |
| Extra eager chunks, gzip | 0 | 46 KB (`useTooltip`, `Tooltip`, runtime) | **+46 KB** | |
| Island CSS, gzip | 6.2 KB | 56.2 KB | **+50 KB** | |
| **Total added, gzip** | | | **~211 KB** | **≤ 60 KB** |
| CSS collisions with `portal.css` | | none found | | none |

Collision check: Astryx element rules (`h1`–`h6`, `a`, `textarea`, …) sit inside `@layer reset` / `@scope([data-astryx-theme])` / `:where()`, so they do not reach portal markup. Its `:root` custom properties (`--border-width`, `--astryx-*`, `--_chat-*`) share no name with `portal.css`. Generic names such as `--border-width` could still collide in the future.

The keyboard and screen-reader review was not done. Size alone decides the outcome.

## Decision

**No-go.** The pre-compiled `astryx.css` contains every component (314 KB raw), and the Chat barrel pulls in the tooltip and floating-UI code. That is about 3.5x the budget, for a chat that Saral can build from a few hundred lines.

## Consequences

- Dependencies were removed. `package.json` and the built island are unchanged from S02.
- S08–S14 build hand-made components that follow **Astryx's anatomy and behaviour** as a reference:
  - `ChatLayout`: a thread column with the composer pinned at the bottom, a scroll-to-latest button, and an empty-state slot.
  - `ChatComposer`: an auto-growing textarea. Enter sends and Shift+Enter adds a newline. While streaming, Send becomes Stop (`onStop`). Footer actions and a status slot.
  - `ChatMessage`: `sender` is `user` | `assistant` | `system`. User messages are bubbles on the right; assistant messages are plain text that runs full width. Metadata and actions appear on hover or focus.
  - `ChatToolCalls`: one collapsible line ("Checked 3 sources"). It expands to show the steps, which replaces the four busy signals (S11).
  - `Citation`: numbered inline chips that link to sources.
- Keep Saral's own `markdown.tsx`, which has no HTML channel.
- Portal (Jinja) pages never load React or Astryx. They take Astryx only as a visual reference, through tokens (S05).

## Revisit when

- Astryx ships per-component CSS, or the island adopts the StyleX compiler so that unused styles drop out, **and**
- a re-run of this spike shows ≤ 60 KB gzip added. Use the same method, record the numbers here, and supersede this ADR.
