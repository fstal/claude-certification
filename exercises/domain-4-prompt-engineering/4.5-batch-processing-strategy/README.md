# 4.5 — Design a Batch Processing Strategy

**Domain 4: Prompt Engineering & Structured Output** · Intermediate · ~45 min

## Goal

Design a batch strategy with the Message Batches API that respects SLAs.

## Focus areas

- Classifying workflows as blocking (synchronous) or latency-tolerant (batch-eligible)
- Use the Message Batches API with custom_id fields for request-response correlation
- Failure handling that resubmits only failed documents with targeted modifications
- Calculating batch frequency against SLA constraints within the 24-hour processing window
- The prompt refinement workflow: sample-set testing before full batch submission

## What to build

Classify workflows as blocking vs batch-eligible, use custom_id for correlation, resubmit only failures, size batches against the 24-hour window, and sample-test before full submission.

## Success criteria

- [ ] Batch-eligibility is justified by latency tolerance
- [ ] custom_id is used for request-response correlation
- [ ] Only failures are resubmitted; sizing fits the 24-hour window

## How to run

```bash
npm run ex -- exercises/domain-4-prompt-engineering/4.5-batch-processing-strategy/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 4 — Prompt Engineering & Structured Output**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/4-prompt-engineering>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
