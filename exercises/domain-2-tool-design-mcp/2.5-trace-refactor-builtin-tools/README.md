# 2.5 — Trace and Refactor a Deprecated Function Using Built-in Tools

**Domain 2: Tool Design & MCP Integration** · Intermediate · ~30 min

## Goal

Use Grep, Glob, and Edit in the correct sequence to trace and refactor a deprecated function.

## Focus areas

- Apply Grep for content search and Glob for path matching in the correct sequence
- Use incremental codebase discovery instead of reading all files upfront
- Select Edit as the primary modification tool; widen the anchor or use replace_all on non-unique matches
- Trace function usage across wrapper modules and barrel files
- Follow the Grep-then-Glob pattern for finding callers and their test files

## What to build

Find callers (Grep then Glob), refactor with Edit (widen the anchor or use replace_all on a non-unique match), and trace usage through wrapper modules and barrel files.

## Success criteria

- [ ] Discovery is incremental, not read-everything-upfront
- [ ] Grep-then-Glob is used to find callers and their tests
- [ ] Edit handles non-unique matches correctly (wider anchor / replace_all)

## How to run

```bash
npm run ex -- exercises/domain-2-tool-design-mcp/2.5-trace-refactor-builtin-tools/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 2 — Tool Design & MCP Integration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/2-tool-design-mcp>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
