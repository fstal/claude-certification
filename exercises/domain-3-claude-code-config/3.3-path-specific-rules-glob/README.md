# 3.3 — Configure Path-Specific Rules with Glob Patterns

**Domain 3: Claude Code Configuration & Workflows** · Intermediate · ~30 min

## Goal

Use glob-frontmatter rules for conditional, token-efficient convention loading.

## Focus areas

- Write YAML frontmatter with glob patterns for conditional rule loading
- Apply path-specific rules to files spread across many directories
- Why path-specific rules are more token-efficient than root CLAUDE.md
- When to use path-specific rules vs directory-level CLAUDE.md
- Verify conditional loading behaviour using the /memory command

## What to build

In sandbox/, write rule files with glob frontmatter targeting files spread across directories, then verify conditional loading with /memory.

## Success criteria

- [ ] Rules load only for matching paths
- [ ] The approach is more token-efficient than a bloated root CLAUDE.md
- [ ] You can choose path-rules vs directory CLAUDE.md appropriately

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
