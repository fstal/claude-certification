# 1.5 — Implement Agent SDK Hooks for Normalisation and Policy Enforcement

**Domain 1: Agentic Architecture & Orchestration** · Advanced · ~60 min

## Goal

Use PostToolUse and PreToolUse hooks to normalise tool output and enforce policy deterministically.

## Focus areas

- PostToolUse hooks (normalisation) vs PreToolUse hooks (policy enforcement)
- Hooks give deterministic guarantees that prompts cannot match
- Normalising data from multiple MCP tools
- Threshold- and prerequisite-based enforcement
- Hooks for 100% requirements, prompts for preferences

## What to build

Implement a PostToolUse hook that normalises data from multiple MCP tools and a PreToolUse hook that enforces a threshold/prerequisite policy.

## Success criteria

- [ ] PostToolUse normalises multi-source data into one shape
- [ ] PreToolUse blocks execution on a policy violation
- [ ] Enforcement is deterministic (100%), not a prompt preference

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.5-agent-sdk-hooks/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
