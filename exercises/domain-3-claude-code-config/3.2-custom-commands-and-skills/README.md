# 3.2 — Create Custom Commands and Skills

**Domain 3: Claude Code Configuration & Workflows** · Intermediate · ~30 min

## Goal

Create custom slash commands and skills with correct scoping and frontmatter.

## Focus areas

- Distinguish project-scoped from user-scoped command locations
- Configure SKILL.md frontmatter with context: fork, allowed-tools, and argument-hint
- When to use skills vs CLAUDE.md for conventions vs workflows
- Verify scoping boundaries between shared and personal configuration
- Apply context: fork to isolate verbose output from the main conversation

## What to build

In sandbox/, add a project-scoped and a user-scoped command, and author a SKILL.md using context: fork, allowed-tools, and argument-hint.

## Success criteria

- [ ] Scoping boundaries (shared vs personal) are correct
- [ ] context: fork isolates verbose output
- [ ] You can articulate skills vs CLAUDE.md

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
