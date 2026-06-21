# 5.3 — Build a Structured Error Propagation System

**Domain 5: Context Management & Reliability** · Advanced · ~50 min

## Goal

Propagate subagent errors with structured context, never silently suppressing them.

## Focus areas

- Structured error context: failure type, attempted action, partial results, alternative approaches
- Distinguish access failures (timeout, connection error) from valid empty results (successful query, no matches)
- Avoid the two anti-patterns: silent suppression and workflow termination
- Local retry logic for transient failures before propagating to the coordinator
- Coverage annotations on synthesis output for transparency about information gaps

## What to build

Emit failure type, attempted action, partial results, and alternatives; retry transient failures locally first; add coverage annotations to synthesis output.

## Success criteria

- [ ] All four error elements are present in propagated errors
- [ ] Access failures and empty results are distinguished
- [ ] No silent suppression or workflow termination; transient failures retry locally first

## How to run

```bash
npm run ex -- exercises/domain-5-context-management/5.3-structured-error-propagation/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 5 — Context Management & Reliability**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/5-context-management>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
