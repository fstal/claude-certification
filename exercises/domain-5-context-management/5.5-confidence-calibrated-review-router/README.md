# 5.5 — Build a Confidence-Calibrated Review Router

**Domain 5: Context Management & Reliability** · Advanced · ~50 min

## Goal

Route reviews using calibrated confidence and segment-level accuracy.

## Focus areas

- The aggregate metrics trap: 97% overall accuracy can hide 40% error rates on specific document types
- Accuracy tracking broken down by document type AND field segment
- Calibrate raw confidence scores using labelled validation sets to produce reliable thresholds
- Stratified random sampling that includes high-confidence extractions for ongoing verification
- Prioritise limited reviewer capacity on the highest-uncertainty items with dynamic queue ordering

## What to build

Track accuracy by document type AND field segment, calibrate thresholds on a labelled set, sample stratified (including high-confidence items), and order the queue by uncertainty.

## Success criteria

- [ ] Accuracy is tracked by document type and field segment (no aggregate trap)
- [ ] Thresholds are calibrated on a labelled set
- [ ] Sampling includes high-confidence items; the queue is ordered by uncertainty

## How to run

```bash
npm run ex -- exercises/domain-5-context-management/5.5-confidence-calibrated-review-router/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 5 — Context Management & Reliability**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/5-context-management>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
