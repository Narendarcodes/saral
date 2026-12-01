# S20 — Copy catalogue and localised chat chrome

**Phase 4 · Depends on: S12 · Size M · Audit: C10, I5**

**Goal.** Every UI string in the island lives in one typed catalogue, available in en/hi/te.

**Requirements.**

1. Create `apps/web/assistant/src/strings.ts`: `export const STRINGS: Record<Locale, {...}>` covering composer placeholder, trust line, starters, follow-ups, actions, errors, progress labels, empty state, sidebar labels.
2. Replace literals in TSX with `t(key)` from a tiny `useStrings(locale)` hook. No i18n library.
3. Hindi and Telugu strings: reuse existing translations in `genui/plain.ts`/`catalog.ts` where they exist; mark new ones `// TODO(review)` for a native-speaker check — never machine-invent legal or decision text.
4. A test asserts every key exists in all three locales and no TSX file contains user-visible string literals (allow-list for aria-only text if needed).
5. Portal templates: move repeated strings (nav, footer, trust line) into one Python dict used by `base.html` context.

**Acceptance criteria.**

- [ ] Switching profile language changes starters, placeholder, actions and errors.
- [ ] Locale completeness test passes.
