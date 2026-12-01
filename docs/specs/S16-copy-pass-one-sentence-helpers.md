# S16 — Copy pass: one-sentence helpers

**Phase 3 · Depends on: S15 · Size M · Audit: I2, I5**

**Goal.** Cut taglines, helper text and secondary labels; keep at most one short helper sentence where it truly helps.

**Scope.** All `www/borrower/*.html`, `www/login.html`, `public/js/pages/*.js`, `public/js/reasons.js` (presentation copy only), related copy tests.

**Rules (apply page by page).**

1. Per section: heading + content + at most **one** helper sentence (≤ 15 words). Delete the rest.
2. Delete any sentence that restates the heading ("Ask about your application" + "Ask why a decision was made…").
3. Delete secondary labels that restate the value (e.g. `of 36 instalments` stays only if it carries a number not shown elsewhere).
4. Status always has a label (keep — accessibility), but not a label *and* a sentence that says the same.
5. Legal/consent/disclosure text is frozen — do not touch it; move it into a collapsible "Details" if it crowds a screen.
6. Where removing text makes a screen unclear, fix the layout (order, grouping, a clearer button label) instead of re-adding text.

**Targets (helper paragraphs per page, from the audit count):** apply 13 → ≤ 5, documents 11 → ≤ 4, products 11 → ≤ 4, kyc 10 → ≤ 4, servicing 10 → ≤ 3, index 8 → ≤ 2, invite 8 → ≤ 3, eligibility 8 → ≤ 3.

**Deliverable in the PR.** A table: page · removed sentences · kept sentence · reason.

**Acceptance criteria.**

- [ ] Targets met (use the audit's grep).
- [ ] `tests/test_borrower_copy.py`, `test_call_saral_copy.py` and JS copy tests updated to the new strings.
- [ ] Disclosure/consent tests unchanged and passing.
