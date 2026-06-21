# 2.3 — Configure Tool Distribution Across a Multi-Agent System

**Domain 2: Tool Design & MCP Integration** · Intermediate · ~45 min

## Goal

Scope tools to agent roles and configure tool_choice per workflow with least-privilege.

## Focus areas

- Scope tools to agent roles using the 4-5 tools per agent guideline
- Implement scoped cross-role tools to avoid coordinator round-trip latency
- Configure tool_choice modes (auto, any, forced) for different workflow requirements
- Apply least-privilege tool design by replacing generic tools with constrained alternatives
- Verify that tool distribution prevents cross-role misuse

## What to build

Assign 4-5 tools per role, add scoped cross-role tools to avoid coordinator round-trips, set tool_choice modes, and replace generic tools with constrained ones.

## Success criteria

- [ ] Each role has a bounded (≈4-5) tool set
- [ ] tool_choice modes are chosen deliberately per workflow
- [ ] Generic tools are replaced with constrained alternatives
- [ ] Cross-role misuse is prevented

## How to run

```bash
npm run ex -- exercises/domain-2-tool-design-mcp/2.3-tool-distribution-multi-agent/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 2 — Tool Design & MCP Integration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/2-tool-design-mcp>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
