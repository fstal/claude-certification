# 5.2 — Build an Escalation Decision Engine

**Domain 5: Context Management & Reliability** · Intermediate · ~40 min

## Goal

Decide escalation from reliable triggers only, avoiding sentiment and self-reported confidence.

## Focus areas

- The three valid escalation triggers: explicit human request, policy exceptions/gaps, inability to progress
- The two unreliable triggers to avoid: sentiment-based escalation and self-reported confidence scores
- The frustration nuance: frustrated-but-resolvable vs explicit human request
- Ambiguous customer matching that requests identifiers rather than guessing
- Adding explicit escalation criteria with few-shot examples to system prompts

## What to build

Implement the three valid triggers (explicit request, policy gap, inability to progress), avoid the two unreliable ones, and handle ambiguous customer matching by requesting identifiers.

## Success criteria

- [ ] The three valid triggers are implemented; the two unreliable ones are not
- [ ] The frustration nuance is handled correctly
- [ ] Ambiguous matches request additional identifiers

## How to run

```bash
npm run ex -- exercises/domain-5-context-management/5.2-escalation-decision-engine/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 5 — Context Management & Reliability**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/5-context-management>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
