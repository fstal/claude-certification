# 5.6 — Build a Provenance-Preserving Synthesis Pipeline

**Domain 5: Context Management & Reliability** · Advanced · ~60 min

## Goal

Preserve claim-to-source attribution through a multi-step synthesis pipeline.

## Focus areas

- Structured claim-source mappings with claim, source URL, document name, excerpt, and publication date
- Preserve attribution through multi-step synthesis without loss during summarisation
- Handle conflicting sources by annotating both values rather than arbitrarily selecting one
- Temporal awareness (publication dates) to distinguish trends from contradictions
- Content-appropriate rendering: tables for financial data, prose for news, lists for technical findings

## What to build

Build structured claim-source mappings (claim, source URL, document name, excerpt, date), preserve them through summarisation, annotate conflicts, use dates to tell trends from contradictions, and render by content type.

## Success criteria

- [ ] Every claim maps to a source; attribution survives summarisation
- [ ] Conflicts are annotated with both values
- [ ] Publication dates distinguish trends from contradictions; rendering matches content type

## How to run

```bash
npm run ex -- exercises/domain-5-context-management/5.6-provenance-preserving-synthesis/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 5 — Context Management & Reliability**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/5-context-management>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
