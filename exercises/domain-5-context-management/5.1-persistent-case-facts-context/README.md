# 5.1 — Build a Persistent Case Facts Context Manager

**Domain 5: Context Management & Reliability** · Intermediate · ~45 min

## Goal

Protect transactional data from summarisation with a persistent case-facts block.

## Focus areas

- The persistent case facts block pattern protects transactional data from summarisation
- Trim verbose tool results to relevant fields before they accumulate in context
- The progressive summarisation trap for numerical values, dates, and identifiers
- Lost-in-the-middle mitigation by placing key findings at the beginning of aggregated inputs
- The Claude API is stateless; each request must include complete conversation history

## What to build

Maintain a persistent case-facts block, trim verbose tool results before they accumulate, place key findings first, and resend complete history each request.

## Success criteria

- [ ] Numbers, dates, and identifiers survive summarisation
- [ ] Tool results are trimmed before they accumulate
- [ ] Key findings are placed first; statelessness is respected

## How to run

```bash
npm run ex -- exercises/domain-5-context-management/5.1-persistent-case-facts-context/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 5 — Context Management & Reliability**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/5-context-management>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
