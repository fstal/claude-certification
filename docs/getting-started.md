# Getting started — read this before exercise 1.1

The [official exercise guide](https://claudecertificationguide.com/learn/exercises)
drops you straight into the tasks. This page is the on-ramp it skips: ~30–45 min
of reading that makes the rest land instead of feeling abrupt.

Read in this order. For each, the point isn't to memorise it — it's to build the
mental model so the exercises become "apply what I just read" rather than "guess."

## 1. Orient yourself in the repo (5 min)

- [`README.md`](../README.md) — what this workspace is and the per-exercise loop.
- [`CLAUDE.md`](../CLAUDE.md) — the rules your AI agent follows here. The headline:
  it **coaches and scaffolds, it doesn't hand you solutions.** Knowing this shapes
  how you ask for help (see `/coach` below).

## 2. The big idea (15 min) — read this even if you read nothing else

- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
  — Anthropic's engineering essay. It defines the vocabulary the whole
  certification leans on: the **agentic loop**, **tools**, **orchestrator/worker**
  patterns, and when *not* to add complexity. Domains 1, 2 and 5 are essentially
  this essay in practice.

## 3. The platform mechanics (15 min)

From [`docs/references.md`](references.md) → **Foundations**, in this order:

1. [Claude API overview](https://platform.claude.com/docs/en/api/overview) — the
   shape of a request/response.
2. [Messages API reference](https://platform.claude.com/docs/en/api/messages) —
   skim `messages`, `content` blocks, `tool_use` / `tool_result`, and
   **`stop_reason`**. Exercise 1.1 is built directly on `stop_reason`, so don't
   skip it.
3. [Models overview & IDs](https://platform.claude.com/docs/en/about-claude/models/overview)
   — so the model ids in `src/lib/client.ts` mean something. This repo defaults to
   **Haiku 4.5** to keep costs low; bump `DEFAULT_MODEL` in `.env` when an exercise
   needs a stronger model.
4. [TypeScript SDK guide](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript)
   — how the `@anthropic-ai/sdk` calls in the stubs are structured.

## 4. Sanity-check your setup (2 min)

```bash
npm install
npm run verify   # sends one tiny request; prints which endpoint it used
```

A normal Anthropic API key works out of the box — `verify` will print
`api.anthropic.com`. On a proxy/gateway, set `ANTHROPIC_BASE_URL` in `.env` first
(Netlight colleagues use `https://llm.netlight.ai`); see the README's proxy section.

## 5. Start exercise 1.1 — in coaching mode

Use the `/coach` slash command so the agent orients you without solving it:

```
/coach exercises/domain-1-agentic-architecture/1.1-multi-tool-agent-loop
```

It reads the brief, restates the goal and success criteria, points you at the
right docs, and asks you one diagnostic question — then waits for *your* attempt.

> **Don't rewrite the client each time.** `src/lib/client.ts` only abstracts auth,
> the gateway URL, and model defaults — none of which the certification tests.
> Read it once, then spend your repetition on the concepts the exercises actually
> grade: the loop, the tools, the prompts, the context handling. Type those
> yourself every time; don't copy-paste between exercises.
