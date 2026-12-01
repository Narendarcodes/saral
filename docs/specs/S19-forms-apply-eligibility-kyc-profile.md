# S19 — Forms: apply, eligibility, KYC, profile

**Phase 3 · Depends on: S16 · Size M**

**Goal.** Forms follow one anatomy (Astryx `Field`/`FormLayout` as reference).

**Requirements.**

1. Field: label above input (`--text-sm`, medium), input 44 px tall, optional hint *below* in one sentence only if the format is non-obvious (e.g. PAN), error replaces hint inline with `aria-describedby`.
2. One column on all widths; max width 560 px; related short fields (city/PIN) may pair on ≥ 640 px.
3. Apply wizard: a compact step indicator (`Step 2 of 3 · Documents`), one primary button right-aligned, Back as a text button. Remove step illustrations and step descriptions.
4. Required fields are the default; mark optional ones with "(optional)" instead of asterisks everywhere.
5. Eligibility result reuses the decision card anatomy from S13.

**Acceptance criteria.**

- [ ] All forms pass existing validation tests (`test_apply_form_tenure.py`, `test_body_validation.py`, etc.).
- [ ] axe: no new violations; labels associated for every input.
