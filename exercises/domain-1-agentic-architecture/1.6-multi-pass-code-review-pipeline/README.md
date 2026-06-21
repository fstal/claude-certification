# 1.6 — Build a Multi-Pass Code Review Pipeline

**Domain 1: Agentic Architecture & Orchestration** · Advanced · ~60 min

## Goal

Replace a single-pass review with a multi-pass (per-item + cross-item) pipeline to avoid attention dilution.

## Focus areas

- How attention dilution causes inconsistent analysis depth in single-pass reviews
- Multi-pass (per-item + cross-item) architecture
- Fixed sequential pipelines vs dynamic adaptive decomposition
- Why batching without a cross-file pass misses cross-cutting issues
- Spotting dilution artefacts (same pattern flagged in one file, approved in another)

## What to build

Implement per-file local passes plus a cross-file integration pass, and detect dilution artefacts.

## Success criteria

- [ ] Both per-item and cross-item passes exist
- [ ] Cross-cutting issues are caught by the integration pass
- [ ] No dilution artefacts (consistent treatment across files)

## How to run

```bash
npm run ex -- exercises/domain-1-agentic-architecture/1.6-multi-pass-code-review-pipeline/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 1 — Agentic Architecture & Orchestration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/1-agentic-architecture>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
