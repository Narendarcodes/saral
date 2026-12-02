# Handoff: spec status and what to pick up next

Updated 2 Dec 2026. Read this first, then [README.md](README.md) for the full index and [AUDIT.md](AUDIT.md) for the reasons.

## Merge order (stacked PRs)

Each PR targets the branch of the one before it. Merge them in this order. After each merge, GitHub retargets the next PR to `main`.

| PR | Spec | Branch | State |
|---|---|---|---|
| #17 | S01, S04, S03 (lockfiles), spec pack | `specs/s01-s04-foundations` | Done. CI runs on every PR |
| #18 | S02 bundle diet | `spec/s02-bundle-diet` | Done. Needs the manual chat smoke test (see PR) |
| #19 | S03 evidence out of Git | `spec/s03-evidence-out-of-git` | Done |
| #20 | S07 Astryx spike | `spec/s07-astryx-spike` | Done, **No-go** ([ADR-001](decisions/ADR-001-astryx.md)) |
| #21 | S05 tokens and type scale | `spec/s05-tokens` | Done. **Needs before/after screenshots** |
| #22 | S06 part 1 | `spec/s06-css-dedupe-part1` | Done. Part 2 still open |
| #23 | S15 one navigation | `spec/s15-one-navigation` | Done. **Needs screenshots and the keyboard walk on a running site** |

## Status by spec

| Spec | Status | Notes for the next agent |
|---|---|---|
| S01 | ✅ | `web` CI job: typecheck, test and build for both TS packages, plus the bundle budget |
| S02 | ✅ | Island = `src/agent.tsx` (`AgentProvider`, `useAgent`) on `@ag-ui/client`. Entry is 156 KB gzip with 1 chunk; budget is in `scripts/check-bundle.mjs` |
| S03 | ✅ | Evidence is in the `evidence-2026-12-01` release; folders are git-ignored; docs >1 MB fail CI |
| S04 | ✅ | `AGENTS.md` is the source of truth; `CLAUDE.md` points to it |
| S05 | ✅ (pending visual check) | `!important` clean-up (req 5) and the Sora decision (req 6) were moved to S06 part 2 |
| S06 | 🟡 part 1 | `python scripts/development/css_duplicates.py` shows 63 portal + 26 island duplicates in `css_duplicates_allow.txt`. Part 2: merge them by hand (last-wins), delete unused selectors and "v2/v3" comments, drop `!important` where specificity allows, empty the allow-list, aim for −30% lines |
| S07 | ✅ No-go | Build the chat by hand; copy Astryx *anatomy* from ADR-001 |
| S08 | ⬜ next | ChatGPT-style shell. Start here. Depends only on S07 (done) |
| S09–S14 | ⬜ | Chat specs, in order: S09 composer, then S10 messages; S11, S12, S13 and S14 follow their dependencies in the index |
| S15 | ✅ (pending visual check) | Rail: Home, Assistant, Documents, Apply, Profile + `<details>` More; avatar `<details>` holds Log out; top bar is title-only on phones; tab bar is the phone "Main" nav. Kept the one trust line in the footer (disclosure, guarded by `tests/test_borrower_copy.py`) |
| S16–S19 | ⬜ | Portal unslop. S16 copy pass is the smallest next one |
| S20–S22 | ⬜ | Copy catalogue, agent hooks, visual and a11y gate |

## Recommended next three PRs

1. **S08 chat shell.** In `apps/web/assistant/src/chat-panel.tsx` and `island.tsx`, use a centred 760px thread column, keep the composer pinned, and fold History, Plan and Voice into a single header menu. Use the anatomy notes in ADR-001.
2. **S06 part 2.** S15 already removed the dead nav CSS, so the remaining duplicates are mostly page CSS.
3. **S16 copy pass.** One helper sentence per section; uses the S15 shell as is.

## Rules that still apply

- Ship one spec per PR. Branch from the latest merged spec, or stack on the open one and say so.
- Never touch `decision_engine/`, reason wording, consent text or the disclosure policy.
- After any change in `apps/web/assistant/src/`, run `npm run build` and commit the output under `public/js/assistant/`. Run `npm run budget` too.
- Before you push: `python -m ruff check .`, `python scripts/development/css_duplicates.py --check`, `npm run typecheck && npm test` in each TS package.
- Visual specs (S05, S06 part 2, S08 onward) need before/after screenshots from `tests/e2e/borrower_views.cjs`. Attach them to the PR, never commit them.
