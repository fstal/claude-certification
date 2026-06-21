# 5.4 — Build a Context-Resilient Codebase Explorer

**Domain 5: Context Management & Reliability** · Advanced · ~60 min

## Goal

Keep codebase exploration resilient to context degradation.

## Focus areas

- Context degradation is an attention quality problem, not a token limit problem
- Scratchpad files persist key findings outside the conversation context
- Subagent delegation for context isolation, not just parallelisation
- Crash recovery via structured state manifests for session resilience
- Summary injection between exploration phases to prevent cold-start duplication

## What to build

Persist findings to scratchpad files, delegate to subagents for context isolation, use a structured state manifest for crash recovery, and inject summaries between phases.

## Success criteria

- [ ] Findings are persisted outside the conversation context
- [ ] Subagents are used for isolation, not only parallelism
- [ ] A state manifest enables crash recovery; cold-start duplication is avoided

## How to run

```bash
npm run ex -- exercises/domain-5-context-management/5.4-context-resilient-codebase-explorer/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 5 — Context Management & Reliability**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/5-context-management>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
