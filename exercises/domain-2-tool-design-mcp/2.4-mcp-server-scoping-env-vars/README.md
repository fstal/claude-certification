# 2.4 — Configure MCP Servers with Scoping and Environment Variables

**Domain 2: Tool Design & MCP Integration** · Beginner · ~30 min

## Goal

Configure MCP servers via .mcp.json with env-var expansion and the correct scope.

## Focus areas

- Configure project-level MCP servers in .mcp.json for team-wide sharing
- Use environment variable expansion to keep credentials out of version control
- Distinguish project-level from user-level MCP configuration scoping
- Expose MCP resources to reduce unnecessary exploratory tool calls
- Write enhanced MCP tool descriptions that compete with built-in tool descriptions

## What to build

Write a project-level .mcp.json that uses environment-variable expansion for credentials, expose resources, and write tool descriptions that compete with built-ins. (Create a sample .mcp.json in this folder.)

## Success criteria

- [ ] Credentials are referenced via env vars, never committed
- [ ] Project vs user scope is chosen correctly and justified
- [ ] Resources are exposed to cut exploratory tool calls

## How to run

```bash
npm run ex -- exercises/domain-2-tool-design-mcp/2.4-mcp-server-scoping-env-vars/index.ts
```

## References

See [docs/references.md](../../../docs/references.md) → **Domain 2 — Tool Design & MCP Integration**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/2-tool-design-mcp>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
