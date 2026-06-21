# 4.2 — Build a Structured Extraction Tool with JSON Schema

**Domain 4: Prompt Engineering & Structured Output** · Intermediate · ~45 min

## Goal

Extract structured data via tool use with a schema that resists fabrication.

## Focus areas

- Design JSON schemas with optional/nullable fields to prevent fabrication of missing data
- The three tool_choice modes (auto, any, forced) and when each applies
- tool_use eliminates syntax errors but not semantic errors
- Schema design patterns: unclear enum values, other + detail string, format normalisation

## What to build

Design a JSON schema with optional/nullable fields, choose the right tool_choice mode, and handle enums, an other+detail pattern, and format normalisation.

## Success criteria

- [ ] Missing data yields null rather than fabricated values
- [ ] tool_choice mode is chosen deliberately
- [ ] You account for semantic errors (tool_use is not correctness)

## How to run

```bash
npm run ex -- exercises/domain-4-prompt-engineering/4.2-structured-extraction-json-schema/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 4 — Prompt Engineering & Structured Output**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/4-prompt-engineering>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
