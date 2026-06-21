# 3.4 — Practice Plan Mode vs Direct Execution Decision-Making

**Domain 3: Claude Code Configuration & Workflows** · Intermediate · ~45 min

## Goal

Apply a framework for choosing plan mode vs direct execution based on ambiguity.

## Focus areas

- Apply the decision framework for plan mode vs direct execution based on task ambiguity
- Execute the hybrid plan-then-execute pattern for multi-file migrations
- Use the Explore subagent to isolate verbose discovery output
- Recognise complexity upfront rather than waiting for it to emerge
- Distinguish task difficulty from task ambiguity when selecting execution mode

## What to build

Run a multi-file change using the hybrid plan-then-execute pattern and use the Explore subagent to isolate verbose discovery output.

## Success criteria

- [ ] Mode choice is driven by ambiguity, not just difficulty
- [ ] Explore isolates verbose discovery from the main thread
- [ ] Complexity is recognised upfront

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
