# 4.1 — Build an Explicit Criteria Code Review Prompt

**Domain 4: Prompt Engineering & Structured Output** · Intermediate · ~45 min

## Goal

Replace vague review instructions with explicit categorical criteria and calibrated severity.

## Focus areas

- Why vague instructions like 'be conservative, high-confidence only' break down in production
- Designing explicit categorical criteria for what to flag versus skip
- Calibrate severity levels using concrete code examples rather than prose
- Measuring false positive rates and disabling problematic categories to recover trust
- The hierarchy: explicit criteria first, confidence-based routing second

## What to build

Write a review prompt with explicit flag/skip categories, severity calibrated using concrete code examples, then measure false positives and disable problematic categories.

## Success criteria

- [ ] Explicit flag/skip categories are defined
- [ ] Severity is calibrated with concrete code examples
- [ ] False-positive rate is measured; noisy categories are disabled

## How to run

```bash
npm run ex -- exercises/domain-4-prompt-engineering/4.1-explicit-criteria-review-prompt/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 4 — Prompt Engineering & Structured Output**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/4-prompt-engineering>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
