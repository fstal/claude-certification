# 1.7 — Implement Session Management Strategies

**Domain 1: Agentic Architecture & Orchestration** · Intermediate · ~45 min

## Goal

Choose between resume, fork_session, and fresh-start-with-summary when continuing work.

## Focus areas

- The three options: resume, fork_session, and fresh start with summary injection
- The stale-context problem from resuming after file changes
- Structured summary injection
- Targeted re-analysis vs full re-exploration
- fork_session (divergent exploration) vs resume (continuation)

## What to build

Implement all three strategies and a rule for when to use each; inject a structured summary on fresh start.

## Success criteria

- [ ] Stale-context risk after file changes is handled
- [ ] Structured summary injection is implemented
- [ ] You can justify resume vs fork vs fresh per scenario

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.7-session-management-strategies/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
