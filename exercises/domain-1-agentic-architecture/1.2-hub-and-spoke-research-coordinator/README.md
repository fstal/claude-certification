# 1.2 — Build a Hub-and-Spoke Research Coordinator

**Domain 1: Agentic Architecture & Orchestration** · Intermediate · ~60 min

## Goal

Build a coordinator that decomposes a research task, dispatches isolated subagents, and synthesises their results.

## Focus areas

- Hub-and-spoke centralises all communication through a coordinator
- Subagent isolation requires explicit context passing
- Broad task decomposition vs the narrow-decomposition failure
- Iterative refinement loops for coverage gaps
- Tracing failures back to coordinator decomposition

## What to build

Implement a coordinator that fans work out to subagents and merges their findings, with an iterative pass to close coverage gaps.

## Success criteria

- [ ] All communication routes through the coordinator
- [ ] Subagents receive explicit context (isolation respected)
- [ ] Decomposition is broad enough to avoid coverage gaps
- [ ] Detected coverage gaps trigger a refinement pass

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.2-hub-and-spoke-research-coordinator/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
