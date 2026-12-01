# S05 — Design tokens and type scale

**Phase 1 · Depends on: S01 · Size M · Audit: V1, V3, V5**

**Goal.** One small set of tokens shared by the portal and the island.

**Scope.** New `apps/loan_advisory_portal/loan_advisory_portal/public/css/tokens.css`; `portal.css`; `apps/web/assistant/src/assistant.css`; `base.html`.

**Requirements.**

1. Create `tokens.css` holding all custom properties now in `portal.css :root`, deduplicated: remove `--coral-3` and `--peach` duplicates (both `#ff8f68`) into one name; keep `--deep` for links.
2. Add type tokens: `--text-xs: 12px; --text-sm: 14px; --text-md: 16px; --text-lg: 20px; --text-xl: 24px; --text-2xl: 32px` with matching line-heights. Body = `--text-md`.
3. Replace every `font-size` in both CSS files with a token, mapping by nearest step (0.66–0.78 rem → xs, 0.80–0.92 rem → sm, 0.95–1.05 rem → md, 1.1–1.2 rem → lg; headings to lg/xl/2xl).
4. Replace every raw hex in both files with a token (add a token only if no existing one is within ΔE 3).
5. Remove `!important` where specificity allows; list any remaining with a reason comment.
6. Fonts: keep Manrope for all text; use Sora only for H1 or drop it (decide by screenshot; remove its preload if dropped).
7. The island imports the same `tokens.css` values (copy at build time or reference the portal path) — one source of truth.

**Acceptance criteria.**

- [ ] `grep -oE "font-size:\s*[^;]+" portal.css assistant.css | grep -v "var(--text" | wc -l` = 0.
- [ ] `grep -oE "#[0-9a-fA-F]{3,8}\b"` in both files outside `tokens.css` = 0.
- [ ] Before/after screenshots of dashboard, application, assistant, apply show no layout breakage.
- [ ] Contrast of every text token on `--paper` and `--card` ≥ 4.5:1 (add a small test that computes it from `tokens.css`).
