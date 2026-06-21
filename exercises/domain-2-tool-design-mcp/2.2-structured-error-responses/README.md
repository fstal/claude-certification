# 2.2 — Build Structured Error Responses for All Four Categories

**Domain 2: Tool Design & MCP Integration** · Intermediate · ~45 min

## Goal

Return structured tool errors with recovery metadata across all four failure categories.

## Focus areas

- Implement structured error responses with errorCategory, isRetryable, and description metadata
- Distinguish access failures (isError: true) from valid empty results (isError: false)
- Categorise tool failures into transient, validation, business, and permission types
- Build agent recovery logic that takes different actions based on error metadata

## What to build

Implement error responses carrying errorCategory, isRetryable, and description; classify failures as transient, validation, business, or permission; branch agent recovery on the metadata.

## Success criteria

- [ ] Access failures use isError:true; valid empty results use isError:false
- [ ] All four error categories are represented
- [ ] Agent recovery branches differently on the metadata

## How to run

```bash
npm run ex -- exercises/domain-2-tool-design-mcp/2.2-structured-error-responses/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 2 — Tool Design & MCP Integration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/2-tool-design-mcp>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
