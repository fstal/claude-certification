# 3.6 — Set Up a CI/CD Pipeline with Claude Code

**Domain 3: Claude Code Configuration & Workflows** · Advanced · ~45 min

## Goal

Run Claude Code non-interactively in CI with structured, schema-validated output.

## Focus areas

- Use the -p flag for non-interactive Claude Code execution in CI pipelines
- Configure structured JSON output with --output-format json and --json-schema
- Implement session context isolation between code generation and review
- Set up incremental review to eliminate duplicate findings across runs
- Provide project context via CLAUDE.md for CI-invoked Claude Code

## What to build

Draft a CI workflow that uses the -p flag, --output-format json with --json-schema, isolated generation/review sessions, incremental review, and CLAUDE.md context. (Author the workflow file in sandbox/.)

## Success criteria

- [ ] Non-interactive (-p) run is configured
- [ ] JSON output validates against a schema
- [ ] Generation and review sessions are isolated; review is incremental

## How to work this one

This is a **configuration** exercise — there's no `index.ts`. Build your
configuration inside the `sandbox/` folder in here (e.g. `sandbox/.claude/`,
`sandbox/CLAUDE.md`, `sandbox/.mcp.json`) so you don't disturb this repo's own
config. Inspect loading with the `/memory` command in Claude Code.

## References

See [docs/references.md](../../../docs/references.md) → **Domain 3 — Claude Code Configuration & Workflows**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/3-claude-code-config>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
