# 1.3 — Implement Context Passing with Structured Metadata

**Domain 1: Agentic Architecture & Orchestration** · Intermediate · ~50 min

## Goal

Pass context to subagents as structured metadata that separates content from source attribution.

## Focus areas

- The coordinator's allowedTools must include Agent (or Task as a backward-compatible alias)
- Metadata separating content from source attribution
- How context-passing failures cause attribution errors
- Spawning subagents in parallel
- The difference between fork_session and parallel Agent tool invocation

## What to build

Spawn subagents in parallel, passing structured metadata, and preserve source attribution end-to-end through synthesis.

## Success criteria

- [ ] Metadata separates content from source
- [ ] Attribution survives to the final synthesised output
- [ ] Subagents are spawned in parallel
- [ ] You can articulate fork_session vs parallel Agent invocation

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.3-context-passing-structured-metadata/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
