# 4.6 — Build a Multi-Pass Code Review System

**Domain 4: Prompt Engineering & Structured Output** · Advanced · ~60 min

## Goal

Build independent multi-pass review with calibrated confidence-based routing.

## Focus areas

- Why same-session self-review retains reasoning context and is less effective than independent review
- Multi-pass architectures with per-file local analysis and cross-file integration passes
- Identifying and mitigating attention dilution in large multi-file reviews
- Confidence-based routing with calibrated thresholds from labelled validation sets
- Uncalibrated raw confidence vs calibrated thresholds fit for automated routing

## What to build

Implement per-file local analysis and cross-file integration passes with independent (not same-session) review, and route by confidence using thresholds calibrated on a labelled set.

## Success criteria

- [ ] Review is independent (no retained reasoning context)
- [ ] Per-file and cross-file passes mitigate attention dilution
- [ ] Routing thresholds are calibrated on a labelled set, not raw confidence

## How to run

```bash
npm run ex -- exercises/domain-4-prompt-engineering/4.6-multi-pass-code-review-system/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 4 — Prompt Engineering & Structured Output**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/4-prompt-engineering>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
