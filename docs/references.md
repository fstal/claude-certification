# Reference links

Curated **official** Claude, Anthropic, Claude Code, and MCP documentation,
grouped by the domain it supports. Prefer these primary sources over memory —
the tools change frequently. (Docs occasionally move; if a deep link 404s, start
from the section root and search.)

**Roots:**
[Claude API & platform docs](https://platform.claude.com/docs) ·
[Claude Code & Agent SDK docs](https://code.claude.com/docs) ·
[Model Context Protocol](https://modelcontextprotocol.io)

## Foundations (read first)

- [Claude API overview](https://platform.claude.com/docs/en/api/overview)
- [Messages API reference](https://platform.claude.com/docs/en/api/messages)
- [Models overview & IDs](https://platform.claude.com/docs/en/about-claude/models/overview)
- [TypeScript SDK guide](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript)
- [Building effective agents (engineering guide)](https://www.anthropic.com/engineering/building-effective-agents)

## Domain 1 — Agentic Architecture & Orchestration

- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [Agent SDK — TypeScript reference](https://code.claude.com/docs/en/agent-sdk/typescript)
- [Tool use overview (the agentic loop)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Handling stop reasons](https://platform.claude.com/docs/en/api/handling-stop-reasons)
- [Subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Sessions (resume / fork)](https://code.claude.com/docs/en/agent-sdk/sessions)
- [Agent SDK hooks](https://code.claude.com/docs/en/agent-sdk/hooks)

## Domain 2 — Tool Design & MCP Integration

- [Tool use — implementation & best practices](https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use)
- [Tool use overview — `tool_choice` (auto / any / forced)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Model Context Protocol — introduction](https://modelcontextprotocol.io/docs/getting-started/intro)
- [MCP in Claude Code (`.mcp.json`, scoping)](https://code.claude.com/docs/en/claude-code/mcp)
- [MCP connector (remote servers from the API)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)

## Domain 3 — Claude Code Configuration & Workflows

- [Claude Code overview](https://code.claude.com/docs/en/claude-code/overview)
- [Memory & CLAUDE.md (hierarchy, `@` imports, `/memory`)](https://code.claude.com/docs/en/claude-code/memory)
- [Slash commands](https://code.claude.com/docs/en/claude-code/slash-commands)
- [Skills (`SKILL.md` frontmatter)](https://code.claude.com/docs/en/claude-code/skills)
- [Settings](https://code.claude.com/docs/en/claude-code/settings)
- [Hooks](https://code.claude.com/docs/en/claude-code/hooks)
- [CLI reference (`-p`, `--output-format json`)](https://code.claude.com/docs/en/claude-code/cli-reference)
- [Claude Code in CI / GitHub Actions](https://code.claude.com/docs/en/claude-code/github-actions)

## Domain 4 — Prompt Engineering & Structured Output

- [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Be clear & direct / use examples (multishot)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting)
- [Increase output consistency / structured output](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/increase-consistency)
- [JSON output via tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Batch processing (Message Batches API)](https://platform.claude.com/docs/en/build-with-claude/batch-processing)

## Domain 5 — Context Management & Reliability

- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Keep Claude in character / reliability guardrails](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Building effective agents (orchestration & error handling)](https://www.anthropic.com/engineering/building-effective-agents)

## The exercises themselves

- [Build exercises index](https://claudecertificationguide.com/learn/exercises)
