# 1.1 — Build a Multi-Tool Agent Loop

**Domain 1: Agentic Architecture & Orchestration** · Intermediate · ~45 min

## Goal

Build an agent loop on the Messages API that calls multiple tools until the task is complete, driven by stop_reason.

## Focus areas

- The agentic loop lifecycle with the Messages API
- stop_reason is the authoritative signal for loop control
- Handling tool_use and end_turn stop_reason values
- Appending tool results back into conversation history
- Appropriate vs inappropriate use of safety iteration caps

## What to build

Implement the loop in index.ts: send the conversation, branch on stop_reason, execute any tool_use blocks, append tool_result blocks to history, and repeat until end_turn.

## Success criteria

- [ ] The loop is driven by stop_reason, not by parsing text
- [ ] tool_use is handled and tool_result is appended to history
- [ ] end_turn cleanly terminates the loop
- [ ] A safety iteration cap exists but is not the primary control

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.1-multi-tool-agent-loop/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
