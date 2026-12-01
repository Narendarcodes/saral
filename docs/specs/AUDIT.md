---
title: "Saral — UI / UX / DX / AX Audit"
subtitle: "github.com/narendarcodes/saral · audited at commit ddd1132 · 1 Dec 2026"
---

# 1. Verdict

Saral's core is strong: a deterministic decision engine, a grounded agent that *explains and never decides*, real privacy rules for voice, and an unusually disciplined test culture (200+ test files, copy tests, CSS-collision tests, axe evidence). The problem is not quality, it is **accumulation**. Four design passes (v1→v4) were layered on top of each other instead of replacing each other, so the product now says everything twice, navigates three ways, styles the same element in up to five places, and ships a 19 MB assistant bundle to render a chat box.

The goal for this work is subtraction. Every spec in the companion document removes something, and each one is small enough for one coding agent to finish, test and merge in a single PR.

**North star:** Linear's calm density and Apple Notes' "one purpose per screen". A borrower should open Saral, see their decision and its next step, and ask a question in a ChatGPT-style thread — nothing else competes for attention.

# 2. What was audited

| Area | Path | Size |
|---|---|---|
| Chat island (React 19 + CopilotKit v2) | `apps/web/assistant/src` | ~30 TS/TSX files, 2,333-line CSS |
| Built island (committed) | `apps/loan_advisory_portal/.../public/js/assistant` | **19 MB, 407 chunks, 1.25 MB entry JS** |
| Borrower portal (Frappe, Jinja + vanilla JS) | `apps/loan_advisory_portal/.../www`, `templates`, `public` | 17 pages, **6,898-line portal.css** |
| Runtime gateway | `apps/runtime` | CopilotKit runtime → FastAPI AG-UI |
| Agent/API, decision engine, voice | `apps/api`, `decision_engine`, `apps/voice` | read for boundaries only |
| Agent docs | `AGENTS.md`, `llms.txt`, `README.md` (43 KB), `docs/` (912 files, **143 MB**) | |
| CI | `.github/workflows/ci.yml` | ruff + pytest only |

The decision engine, policy content and voice pipeline are **out of scope** for change: specs must not alter decisions, reasons, consent or privacy behaviour.

# 3. Findings

Severity: **P0** breaks the experience or blocks other work · **P1** clear UX/DX/AX debt · **P2** polish.

## 3.1 Chat experience (the screen you flagged)

| # | Sev | Finding | Evidence |
|---|---|---|---|
| C1 | P0 | **Not a ChatGPT-style surface.** The chat sits inside a page with an H1, a "How the assistant works" link, a "Call Saral" paragraph with keypad instructions, an application fact strip (5 facts + 2 links), a toolbar of three tabs (History / Plan / Voice) and a "New conversation" button — all before the first message. | `www/borrower/assistant.html`, `island.tsx` |
| C2 | P0 | **Single-line `<input>` composer.** No multi-line, no Shift+Enter, no auto-grow. Send button turns into the word "Answering…" instead of a Stop button; there is no way to cancel a run. | `chat-panel.tsx` (`<input type="text">`, no `abortRun`) |
| C3 | P1 | **Four simultaneous "busy" signals:** a 96 px thinking illustration with a pulse, three typing dots, a live step list, and a progress bar under streaming text. ChatGPT uses one. | `Thinking`, `LiveSteps`, `Typing`, `.msg__stream-edge` |
| C4 | P1 | **History, Plan and Voice are drawers behind tabs.** History belongs in a left sidebar; the plan is an answer card; voice is a mic button in the composer. | `island.tsx` drawer logic |
| C5 | P1 | **Empty state is a 160 px illustration + H3 + paragraph + chips**, and the composer stays docked at the bottom, far from the starters. | `chat-empty` in `chat-panel.tsx` |
| C6 | P1 | **Trust line repeated.** "Understand your loan decision. A person decides." is under the composer *and* in the site footer on the same screen. | `TRUST_LINE`, `base.html` footer |
| C7 | P1 | **Error state shows an illustration + 2 sentences + Retry** inside the thread. | `msg--error` block |
| C8 | P2 | Feedback replaces the thumbs with "Thanks for the feedback." text; no copy-answer action; actions always visible rather than on hover/focus. | `msg__foot` |
| C9 | P2 | "Try a what-if" is a chip floating above the composer, and the what-if form opens *inside the scroll log*, not attached to the composer. | `composer__tools`, `whatif-panel` |
| C10 | P1 | **Starters and follow-ups are English-only** while the agent answers in hi/te. | `STARTERS`, `followUps()` in `turns.ts` |

## 3.2 Bundle and performance

| # | Sev | Finding | Evidence |
|---|---|---|---|
| B1 | P0 | **The island ships Mermaid, Cytoscape, KaTeX, a code highlighter and LiveKit** — 407 chunks (gantt, sankey, c4, kanban, mindmap diagrams…) to render plain-text answers. The entry file alone is 1.25 MB. The app already has its own 253-line Markdown renderer, so none of this is used. | `public/js/assistant/chunks/*`, `vite.config.ts` already aliases KaTeX CSS away, proving the problem was noticed |
| B2 | P1 | The cause is `@copilotkit/react-core/v2` (its chat UI layer). The island only uses `useAgent`, `CopilotKitProvider` and types. | `main.tsx`, `island.tsx`, `chat-panel.tsx` imports |
| B3 | P1 | Built output is committed (by design — Frappe has no Node), so every rebuild adds megabytes to git history. | `.gitattributes` comment |

## 3.3 Visual system ("slop" inventory)

| # | Sev | Finding | Evidence |
|---|---|---|---|
| V1 | P1 | **20+ distinct font sizes** between 0.66 rem and 1.2 rem (0.66, 0.68, 0.70, 0.72, 0.74, 0.75, 0.76, 0.78, 0.80, 0.82, 0.84, 0.86, 0.88, 0.90, 0.92, 0.95, 1.0, 1.05, 1.1, 1.2). A calm UI needs ~6. | `portal.css` |
| V2 | P1 | **Layered redesigns never deleted.** 121 selectors are defined more than once in `portal.css` and 48 in `assistant.css` (e.g. `.assistant .msg.user` at lines 135 and 763 with different colours). 17 "v2/v3/v4/final" comment blocks override earlier blocks. | grep of duplicate selectors |
| V3 | P1 | **42 raw hex colours in portal.css and 18 in assistant.css** despite 66 tokens; duplicate tokens (`--coral-3` and `--peach` are both `#ff8f68`). 16 `!important`. | `portal.css :root` |
| V4 | P1 | **31 illustrations, up to 4 per page** (apply has 4, documents 3), including page-head art beside H1s. Linear/Notes use none outside empty states. | `public/illustrations`, page templates |
| V5 | P2 | Two display fonts (Sora + Manrope) preloaded on every page. | `base.html` |

## 3.4 Information architecture and copy

| # | Sev | Finding | Evidence |
|---|---|---|---|
| I1 | P0 | **Three navigation systems at once:** an 11-item side rail (with "More" group), a 4-item top bar, and a 5-item mobile tab bar. "Dashboard" and "My applications" in the rail both go to `/borrower`. | `base.html` |
| I2 | P1 | **Helper text under almost every heading.** Count of muted/helper paragraphs per page: apply 13, documents 11, products 11, kyc 10, servicing 10, index 8, invite 8, eligibility 8. | template grep (see appendix A) |
| I3 | P1 | **Dashboard repeats itself.** A "summary strip" (profile %, application count, newest application) restates the applications list right below it; two sidebar cards ("Ask about your application", "Need a person?") each carry a heading, a sentence and buttons. | `www/borrower/index.html` |
| I4 | P2 | Footer has 5 links including "About the illustrations" plus two sentences, on every page. | `footer_block()` |
| I5 | P2 | Copy lives in templates, TSX and Python tests at once; changing a sentence means touching 3+ files. | `tests/test_borrower_copy.py`, `copy.test.tsx` |

## 3.5 Developer experience (DX)

| # | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | P0 | **CI never type-checks, tests or builds the TypeScript.** Only ruff + pytest run. The island has 15 test files and the runtime has its own tests; none gate a merge. | `.github/workflows/ci.yml` |
| D2 | P1 | **Two lockfiles per JS package** (`package-lock.json` *and* `pnpm-lock.yaml` in both `apps/web/assistant` and `apps/runtime`). Agents and humans will pick different ones. | |
| D3 | P1 | **`docs/` is 143 MB, of which 138 MB is `docs/borrower-frontend`** (100 MB acceptance evidence, 38 MB screenshots). Every clone pays for it. | `du -sh docs/*` |
| D4 | P2 | No bundle-size budget, so B1 can silently return. | |

## 3.6 Agent experience (AX)

| # | Sev | Finding | Evidence |
|---|---|---|---|
| A1 | P0 | **`AGENTS.md` describes a different product.** It talks about a standalone "Gnani voice-agent project", its repo map lists only voice paths, and it omits the portal, island, runtime, API and decision engine. `llms.txt` correctly describes Saral. An agent reading `AGENTS.md` first will work in the wrong place. | `AGENTS.md` vs `llms.txt` |
| A2 | P1 | No machine-readable map of UI surfaces → files → tests, and no rule set for copy/design ("one sentence of helper text", "tokens only"). | |
| A3 | P1 | No spec convention: agents cannot pick up "the next task" safely. This document fixes that. | |
| A4 | P2 | GenUI block catalogue exists (`genui/catalog.ts`) but is not documented for agents; selectors are class-based without stable `data-*` hooks. | |

# 4. On Meta Astryx

Astryx (`@astryxdesign/core`, beta, v0.7.17 at audit time, MIT) is a React 19 + StyleX design system that ships **pre-compiled CSS**, so it needs no build plugin. It has exactly the chat primitives this product lacks: `ChatLayout` (docked frosted composer, auto-scroll, scroll-to-bottom), `ChatComposer` (auto-grow input, send ↔ stop via `isStopShown`/`onStop`, `status`, slots for actions), `ChatMessage`/`ChatMessageBubble`/`ChatMessageMetadata`, `ChatToolCalls` (collapsible "what I checked"), `ChatSystemMessage`, `Citation`, `Markdown`, plus `SideNav`, `Field`, `EmptyState`, `Banner`, `Toast`.

**Recommendation — split by surface:**

| Surface | Stack | Decision |
|---|---|---|
| Chat island (`apps/web/assistant`) | React 19 + Vite | **Integrate Astryx** for the Chat family, `Citation`, `IconButton`, `Tooltip`, `SideNav`/`Drawer`. Keep Saral's own Markdown renderer (it is safer: no HTML channel). |
| Portal pages (Frappe Jinja + vanilla JS) | No React | **Reference only.** Copy Astryx's anatomy, spacing and density into portal CSS via shared tokens. Do not add React to server-rendered pages. |

Guard rails: pin the exact version (beta), import only from sub-paths (`@astryxdesign/core/Chat`), map the Saral theme (paper/coral/ink) onto Astryx CSS variables, and keep `css-collisions.test.ts` green so Astryx CSS cannot leak into `portal.css`. Spec S07 is a go/no-go spike: if bundle or CSS isolation fails its budget, fall back to building the same anatomy by hand (S08–S13 are written to work either way).

# 5. Target experience

**Chat (ChatGPT-like):**

```
┌───────────────┬───────────────────────────────────────────────┐
│ + New chat    │  APP-0042 · Not approved ▾            🎙  ⋯   │
│               │                                               │
│ Today         │        What would you like to know?           │
│  Why rejected │   [Why was this decided?] [What can I fix?]   │
│  EMI what-if  │                                               │
│ Earlier       │  ┌─────────────────────────────────────────┐  │
│  …            │  │ Ask Saral…                      ＋  🎙 ↑ │  │
│               │  └─────────────────────────────────────────┘  │
│               │  Saral explains decisions; a person makes them.│
└───────────────┴───────────────────────────────────────────────┘
```

- Left: conversation list with "New chat" (collapses to a sheet on mobile).
- Header: one application switcher (ID + status badge) and an overflow menu (Open decision, Documents, Call Saral).
- Thread: 720–768 px centred column. User messages are soft right-aligned bubbles; assistant messages have no bubble, full width, with a small mark.
- One progress element: a collapsible "Checked 3 things" line (ChatToolCalls pattern) that streams into the answer.
- Composer: auto-growing textarea, Enter to send, Shift+Enter for a newline, Stop while streaming, ＋ menu for "What-if", mic for voice. The single trust sentence sits under it.
- Message actions on hover/focus: Copy · 👍 · 👎 · Retry (latest only). Up to 3 follow-up chips under the latest answer only.

**Portal:** one nav (5 primary items), one H1 per page, at most one one-sentence helper per section, illustrations only in empty and outcome states, six type sizes, tokens only.

# 6. Plan

| Phase | Specs | Outcome |
|---|---|---|
| 0 · Foundations | S01–S04 | CI gates TS, bundle budget, lean repo, truthful AGENTS.md |
| 1 · Design system | S05–S07 | Tokens and type scale, dead CSS removed, Astryx decision made |
| 2 · Chat | S08–S14 | ChatGPT-style assistant |
| 3 · Portal unslop | S15–S19 | One nav, one-sentence copy, calm pages |
| 4 · AX and guard rails | S20–S22 | Copy catalogue, agent hooks, visual/a11y gates |

S01 and S04 go first because every later spec depends on CI and on agents reading the right instructions. S02 should land before S07 so the Astryx budget is measured against a clean baseline.

# Appendix A — helper-text count per page

| Page | Lines | Helper/muted paragraphs | Illustrations |
|---|---|---|---|
| apply | 300 | 13 | 4 |
| documents | 162 | 11 | 3 |
| products | 232 | 11 | 2 |
| kyc | 174 | 10 | 1 |
| servicing | 151 | 10 | 2 |
| index (dashboard) | 139 | 8 | 1 |
| invite | 89 | 8 | 1 |
| eligibility | 162 | 8 | 2 |
| application | 146 | 6 | 0 |
| profile | 125 | 4 | 1 |
| login | 74 | 4 | 1 |
| assistant | 97 | 3 | 2 |
| call | 86 | 2 | 0 |
| feedback | 70 | 2 | 1 |
| help | 79 | 2 | 1 |
| privacy / terms | ~50 | 0 | 1 each |

Counted as elements whose class includes `small muted`, `note`, `lead`, `muted`, `hint` or `subtitle` (a proxy; JS-rendered copy in `public/js/pages/*.js` is additional).

# Appendix B — measurements to re-run after each phase

```bash
du -sh apps/loan_advisory_portal/loan_advisory_portal/public/js/assistant
ls apps/loan_advisory_portal/loan_advisory_portal/public/js/assistant/chunks | wc -l
gzip -c apps/loan_advisory_portal/loan_advisory_portal/public/js/assistant/assistant.js | wc -c
grep -oE "font-size:\s*[^;]+" apps/loan_advisory_portal/loan_advisory_portal/public/css/portal.css | sort -u | wc -l
grep -oE "#[0-9a-fA-F]{3,8}\b" apps/loan_advisory_portal/loan_advisory_portal/public/css/portal.css | sort -u | wc -l
du -sh docs
```
