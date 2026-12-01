# S22 — Visual and accessibility regression gate

**Phase 4 · Depends on: S08, S15 · Size M**

**Goal.** Simplicity stays simple.

**Requirements.**

1. Extend `tests/e2e` (Playwright) to capture screenshots of: dashboard, application (each outcome), assistant empty, assistant mid-stream (mocked), assistant with cards, apply step 1, documents empty — at 1440×900 and 390×844.
2. Run axe on each; fail on any serious/critical violation.
3. Add a "slop lint" script: fails if a template section has more than one `.small.muted`/`.note` paragraph, if any CSS has raw hex or non-token font sizes, or if `illustrations/` appears more than once in a template.
4. Wire into CI as a separate job (can be `workflow_dispatch` + nightly if the Frappe stack is heavy; document why).

**Acceptance criteria.**

- [ ] Baseline screenshots committed (small PNGs, < 300 KB each).
- [ ] CI job green; a deliberate violation fails it.

---

# Appendix — spec template for new work

```markdown
# Sxx — Title
**Phase · Depends on · Size · Audit refs**

**Goal.** One sentence.

**Scope.** Files and folders allowed to change.

**Requirements.** Numbered, testable.

**Out of scope.** What must not change.

**Acceptance criteria.** Checkboxes, each verifiable by a command or a screenshot.

**Verify.** Commands to run.

**Risk.** What could break, and how to roll back.
```
