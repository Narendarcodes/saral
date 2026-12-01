# S12 — Empty state and starters

**Phase 2 · Depends on: S09 · Size S · Audit: C5**

**Goal.** A new chat looks like ChatGPT's: a centred question and the composer right under it.

**Requirements.**

1. With no messages: centre vertically a heading `What would you like to know?` (one line, `--text-xl`), the composer directly beneath it, and up to 4 starter chips beneath the composer. When the first message is sent, the composer animates (or jumps under reduced motion) to the docked position.
2. Starters depend on the recorded outcome (data already in context/state): Not approved → "Why wasn't this approved?", "What can I fix before reapplying?", "Try a what-if"; Info requested → "What do I still need to send?"; Approved → "Explain my offer"; any → "Talk to a person". Max 4.
3. Remove the 160 px illustration and the "Ask why, what to fix, or try a what-if." paragraph.

**Acceptance criteria.**

- [ ] Empty state contains exactly: heading, composer, chips, trust line.
- [ ] Starter set changes with the outcome (unit test per outcome).
