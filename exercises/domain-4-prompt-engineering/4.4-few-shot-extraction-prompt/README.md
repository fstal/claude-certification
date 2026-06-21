# 4.4 — Build a Few-Shot Enhanced Extraction Prompt

**Domain 4: Prompt Engineering & Structured Output** · Intermediate · ~45 min

## Goal

Add targeted few-shot examples to fix specific extraction failure modes.

## Focus areas

- The three triggers for few-shot examples: inconsistent formatting, ambiguous judgement calls, empty fields for existing data
- Construct effective few-shot examples with reasoning, not just input-output pairs
- Use 2-4 targeted examples covering the specific failing scenarios
- When few-shot is right vs schema changes or validation loops
- Measuring impact on empty field rates and format consistency

## What to build

Add 2-4 examples (with reasoning, not just input/output) covering inconsistent formatting, ambiguous judgement calls, and empty fields; measure the impact.

## Success criteria

- [ ] Examples include reasoning, not just input/output
- [ ] Examples target the actual failing scenarios (2-4 of them)
- [ ] Impact on empty-field/format rates is measured

## How to run

```bash
npm run ex -- exercises/domain-4-prompt-engineering/4.4-few-shot-extraction-prompt/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 4 — Prompt Engineering & Structured Output**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/4-prompt-engineering>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
