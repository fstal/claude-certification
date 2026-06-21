# 3.1 — Build a Multi-Level CLAUDE.md Configuration

**Domain 3: Claude Code Configuration & Workflows** · Beginner · ~30 min

## Goal

Configure the three-level CLAUDE.md hierarchy with modular imports and topic rule files.

## Focus areas

- The three-level CLAUDE.md hierarchy (user, project, directory) and when to use each
- Configure modular project standards using @ path imports
- Use .claude/rules/ for topic-specific rule files
- Diagnose configuration scoping issues with the /memory command
- Identify root cause when a new team member does not receive instructions

## What to build

In sandbox/, create user/project/directory CLAUDE.md files, wire up @ path imports and .claude/rules/ topic files, then diagnose a scoping issue with /memory.

## Success criteria

- [ ] The right level is used for each kind of instruction
- [ ] @ imports resolve and /memory shows the expected loading
- [ ] Root cause for a missing-instruction scenario is identified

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
