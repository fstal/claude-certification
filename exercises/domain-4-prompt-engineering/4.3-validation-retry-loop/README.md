# 4.3 — Build a Validation-Retry Loop for Document Extraction

**Domain 4: Prompt Engineering & Structured Output** · Advanced · ~60 min

## Goal

Build a retry-with-error-feedback loop that self-corrects fixable extraction errors.

## Focus areas

- The retry-with-error-feedback pattern (original document + failed extraction + validation error)
- Distinguishing fixable errors (format, structural, mathematical) from unfixable (absent information)
- Self-correction schemas with calculated_total vs stated_total and conflict_detected booleans
- Improvement loops with detected_pattern fields and dismissal tracking
- The boundary between schema syntax errors and semantic validation errors

## What to build

On validation failure, re-prompt with the original document, the failed extraction, and the validation error; add self-correction fields (calculated_total vs stated_total, conflict_detected).

## Success criteria

- [ ] Fixable vs unfixable errors are distinguished
- [ ] Retries feed the validation error back into the prompt
- [ ] The loop terminates and does not retry absent-information cases

## How to run

```bash
npm run ex -- exercises/domain-4-prompt-engineering/4.3-validation-retry-loop/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 4 — Prompt Engineering & Structured Output**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/4-prompt-engineering>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
