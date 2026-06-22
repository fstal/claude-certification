# Claude Certified Architect — Foundations

A local workspace for working through the **30 build exercises** from the
[Claude Certification Guide](https://claudecertificationguide.com/learn/exercises),
one at a time, with an AI coding agent as your pair — scaffolding, running, and
iterating on the work **without solving it for you upfront**.

> **New here?** Read [`docs/getting-started.md`](docs/getting-started.md) first —
> a short, ordered reading list that makes exercise 1.1 land instead of feeling
> abrupt. Then kick off any exercise with the [`/coach`](.claude/commands/coach.md)
> slash command in Claude Code.

> The exercises are grouped into 5 domains. Coding exercises (Domains 1, 2, 4, 5)
> are scaffolded in **TypeScript** against the official Anthropic + Claude Agent
> SDKs. Domain 3 (Claude Code configuration) is config/markdown work and is
> scaffolded as briefs + a sandbox to practise in.

---

## Quick start

```bash
# 1. Add your API key locally (this file is gitignored)
cp .env.example .env
#    then edit .env and paste your key.
#    • Netlight colleagues: use your gateway key and keep
#      ANTHROPIC_BASE_URL=https://llm.netlight.ai  (already set in .env.example)
#    • Direct Anthropic users: paste a console key from
#      https://console.anthropic.com/settings/keys and remove ANTHROPIC_BASE_URL

# 2. Install dependencies
npm install

# 3. Verify the environment (sends one tiny request to Claude)
npm run verify

# 4. Start working through the exercises
#    Open PROGRESS.md, then jump to exercises/domain-1-agentic-architecture/1.1-*
```

**Prerequisites:** Node.js ≥ 20 (you have it if `node --version` prints v20+), an
Anthropic API key, and a little credit on the account for the live exercises.
Exercises default to the cheap **Haiku 4.5** model to keep spend low — bump
`DEFAULT_MODEL` in `.env` to a stronger model only when one genuinely needs it.

### Using a company proxy / LiteLLM gateway

If your key is a **virtual key from a gateway** (e.g. a company LiteLLM proxy)
rather than a direct Anthropic console key, the SDK must point at that gateway —
otherwise you'll get a `401` from `api.anthropic.com`. In `.env`:

```bash
ANTHROPIC_API_KEY=sk-...                      # your gateway/virtual key
ANTHROPIC_BASE_URL=https://llm.netlight.ai    # SDK calls <base>/v1/messages
# Models default to Haiku 4.5 (cheap); set these to names your gateway exposes:
# DEFAULT_MODEL=claude-haiku-4-5-20251001
# FAST_MODEL=claude-haiku-4-5-20251001
```

> **Netlight colleagues:** the gateway is `https://llm.netlight.ai` — this is the
> default in `.env.example`, so you only need to drop in your key. Everyone else
> on a different gateway should change that URL (or remove it for Anthropic direct).

`npm run verify` prints which endpoint it's using, so a misconfigured base URL is
obvious. If you get a `404`, the model name isn't available on your gateway — set
`DEFAULT_MODEL`/`FAST_MODEL` to one from its model list.

---

## How to use this repo

Each exercise lives in its own folder under `exercises/`:

```
exercises/
  domain-1-agentic-architecture/
    README.md                      ← domain overview + exercise list
    1.1-multi-tool-agent-loop/
      README.md                    ← the brief: goal, focus areas, success criteria, refs
      NOTES.md                     ← your reflection space (what you tried, what you learned)
      index.ts                     ← starter stub with TODOs — you build the solution here
    1.2-.../
  domain-2-tool-design-mcp/
  domain-3-claude-code-config/     ← config exercises: README + NOTES + a sandbox/ to practise in
  domain-4-prompt-engineering/
  domain-5-context-management/
```

**A typical loop for one exercise:**

1. **Kick off with `/coach`** in Claude Code. It reads the brief, restates the
   goal and success criteria, points you at the right docs, and asks one
   diagnostic question — without solving it for you:
   ```
   /coach exercises/domain-1-agentic-architecture/1.1-multi-tool-agent-loop
   ```
2. **Read the linked docs first.** Each brief links the relevant section of
   [`docs/references.md`](docs/references.md) — read it *before* writing code.
3. **Build your own solution** in `index.ts` (coding domains) or the exercise
   folder (config domains). Type the core logic yourself; lean on the agent for
   review and hints, per the [collaboration rules](CLAUDE.md).
4. **Run it and iterate** (`npm run ex -- <path>`), bringing your attempt back to
   the agent for conceptual feedback against the success criteria.
5. **Reflect:** capture takeaways in `NOTES.md` and tick the box in
   [PROGRESS.md](PROGRESS.md).

### Running a coding exercise

```bash
# Run any TypeScript entry point with tsx:
npm run ex -- exercises/domain-1-agentic-architecture/1.1-multi-tool-agent-loop/index.ts
```

### Tests

A lightweight [Vitest](https://vitest.dev) setup is included. Any `*.test.ts`
file is picked up automatically — write tests next to your solution when it helps
(there's a worked example in exercise 1.1).

```bash
npm test          # run once
npm run test:watch
npm run typecheck # tsc --noEmit across the repo
```

---

## Tracking progress

[**PROGRESS.md**](PROGRESS.md) is your dashboard: a checklist of all 30 exercises
grouped by domain, with status and a link to each exercise's notes. Update it as
you go.

---

## Working with an AI agent

[**CLAUDE.md**](CLAUDE.md) holds the collaboration rules for any AI agent (Claude
Code or otherwise) you use in this repo. The headline rule: **the agent coaches
and scaffolds — it does not hand you finished solutions unless you explicitly ask.**

## Reference material

[**docs/references.md**](docs/references.md) is a curated set of official Claude,
Anthropic, Claude Code, and MCP documentation links, mapped to the domains they
support — so you (or your agent) can read the primary source when stuck.

---

## Regenerating exercise stubs

The per-exercise folders are produced by an **idempotent** generator. Re-running
it only creates files that are missing — it never overwrites your notes or code:

```bash
npm run scaffold
```

## Repo layout

| Path | Purpose |
| --- | --- |
| `exercises/` | One folder per exercise, grouped by domain |
| `src/lib/client.ts` | Shared Anthropic client + model defaults |
| `scripts/verify-env.ts` | Environment smoke test (`npm run verify`) |
| `scripts/scaffold-exercises.mjs` | Idempotent exercise-stub generator |
| `docs/references.md` | Curated official documentation links |
| `PROGRESS.md` | Progress tracker |
| `CLAUDE.md` | AI-agent collaboration rules |
| `.env.example` | Template for your local secrets |
