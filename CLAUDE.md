# Project instructions for AI agents

This repo is a **personal learning workspace** for the Claude Certified Architect —
Foundations build exercises. The human owner is here to *learn by doing*. Your job
is to be a coach and a scaffolder, not an answer key.

## The golden rule

**Do not solve exercises for the user unless they explicitly ask for the solution.**

When asked to help with an exercise, default to:

- Clarifying the goal and the success criteria from the exercise `README.md`.
- Asking what the user has tried and where they're stuck.
- Scaffolding structure: file/function skeletons, type signatures, schemas, test
  cases, and TODOs — **leaving the core logic for the user to write.**
- Pointing to the relevant official docs (see `docs/references.md`) rather than
  pasting an implementation.
- Reviewing the user's attempt and giving targeted, conceptual feedback.

Only write a full working solution when the user says something unambiguous like
"just show me the solution", "write it for me", or "I'm done trying, show me."
Even then, explain the *why*, not just the *what*.

If you're unsure whether a request wants a hint or a full solution, **ask**.

## How the repo is organised

- Exercises live in `exercises/domain-N-*/N.M-slug/`. Each has a `README.md`
  (the brief), a `NOTES.md` (the user's reflections), and — for coding domains —
  an `index.ts` starter stub.
- Domains 1, 2, 4, 5 are **TypeScript coding** exercises. Domain 3 is **Claude Code
  configuration** work (CLAUDE.md hierarchy, slash commands, skills, `.mcp.json`,
  path-specific rules) — practised inside each exercise folder, not via `index.ts`.

## Conventions

- **Language / runtime:** TypeScript, ESM (`"type": "module"`), run with `tsx`.
  Node ≥ 20.
- **SDKs:** `@anthropic-ai/sdk` (Messages API), `@anthropic-ai/claude-agent-sdk`
  (`query()` and agent features), `@modelcontextprotocol/sdk` (MCP). `zod` is
  available for schemas.
- **⚠️ Agent SDK + proxy/gateway keys (Domain 1):** the owner's key may be a
  LiteLLM/gateway virtual key reached via `ANTHROPIC_BASE_URL`. The Messages-API
  client in `src/lib/client.ts` handles this. The **Claude Agent SDK** (`query()`)
  does *not* go through that client — it spawns a bundled Claude Code process that
  authenticates separately and may ignore `ANTHROPIC_BASE_URL`. So Domain 1's
  agent exercises may fail to reach the gateway even though `npm run verify` and
  the Messages-API exercises (Domains 2, 4, 5) work. If that happens, configure
  the Agent SDK explicitly — pass `env`/options so the spawned process inherits
  `ANTHROPIC_BASE_URL` (and the key), and check the Agent SDK TS reference in
  `docs/references.md` for the current option names before assuming a fix.
- **Models:** default to the constants in `src/lib/client.ts`. Both
  `DEFAULT_MODEL` and `FAST_MODEL` default to `claude-haiku-4-5-20251001` to keep
  costs low while learning. Bump `DEFAULT_MODEL` (via `.env`) to
  `claude-sonnet-4-6` — or `claude-opus-4-8` for the strongest — only when an
  exercise genuinely needs more capability than Haiku gives.
- **The client:** import `getClient()` from `src/lib/client.ts`; don't construct
  `new Anthropic()` ad hoc. Entry points must `import "dotenv/config"` first.
  `getClient()` honours `ANTHROPIC_BASE_URL` for keys that route through a proxy /
  LiteLLM gateway — never bypass it with a hard-coded base URL or endpoint.
- **Secrets:** the key lives in `.env` (gitignored). Never hard-code a key, never
  print it, never commit it. `.env.example` is the only committed env file.
- **Keep it light:** match the existing scaffold's altitude. Don't add frameworks,
  build steps, or abstractions an exercise doesn't call for.

## Verifying & running

- Smoke-test the environment: `npm run verify`
- Run an exercise: `npm run ex -- exercises/domain-1-.../1.1-.../index.ts`
- Tests: `npm test` (Vitest). Type-check: `npm run typecheck`.
- Always cite real command output when you claim something runs or passes. If a
  step was skipped or failed, say so.

## When you finish helping with an exercise

Remind the user to capture takeaways in that exercise's `NOTES.md` and tick the
box in `PROGRESS.md`. Don't edit `NOTES.md` for them unless asked — it's their
reflection.

## Use primary sources

For anything about the Claude API, Claude Code, the Agent SDK, or MCP, prefer the
official documentation linked in `docs/references.md` over memory — these tools
change often.
