# 1.4 — Build a Prerequisite Gate for Financial Operations

**Domain 1: Agentic Architecture & Orchestration** · Advanced · ~60 min

## Goal

Enforce preconditions for sensitive operations programmatically rather than via prompt guidance.

## Focus areas

- Why programmatic enforcement beats prompt-based guidance for financial operations
- Gates that physically block tool execution until preconditions are met
- The 8% prompt failure rate vs 0% gate failure rate
- Structured handoff protocols
- Parallel decomposition of multi-concern requests

## What to build

Implement a gate that physically blocks a financial tool from executing until its prerequisites are satisfied, then hands off via a structured protocol.

## Success criteria

- [ ] Execution is physically blocked until preconditions pass
- [ ] The gate cannot be bypassed by prompt phrasing (0% failure)
- [ ] A structured handoff occurs once the gate passes

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.4-prerequisite-gate-financial-operations/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
