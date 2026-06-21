# 2.1 — Design Tool Descriptions That Eliminate Misrouting

**Domain 2: Tool Design & MCP Integration** · Beginner · ~30 min

## Goal

Write tool descriptions that make the model select the right tool every time.

## Focus areas

- Tool descriptions are the primary mechanism LLMs use for tool selection
- Write production-grade descriptions with purpose, inputs, examples, edge cases, and boundaries
- Diagnose misrouting caused by ambiguous or overlapping descriptions
- Identify system prompt conflicts that override well-written tool descriptions

## What to build

Author production-grade descriptions (purpose, inputs, examples, edge cases, boundaries) and diagnose a misrouting case caused by overlap.

## Success criteria

- [ ] Each description covers purpose, inputs, examples, edge cases, boundaries
- [ ] Overlapping/ambiguous descriptions are disambiguated
- [ ] You can spot a system-prompt conflict overriding a description

## How to run

```bash
npm run ex -- exercises/domain-2-tool-design-mcp/2.1-tool-descriptions-eliminate-misrouting/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 2 — Tool Design & MCP Integration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/2-tool-design-mcp>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
