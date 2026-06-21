/**
 * Exercise 1.5 — Implement Agent SDK Hooks for Normalisation and Policy Enforcement
 * Agentic Architecture & Orchestration · Advanced · ~60 min
 *
 * Goal: Use PostToolUse and PreToolUse hooks to normalise tool output and enforce policy deterministically.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-1-agentic-architecture/1.5-agent-sdk-hooks/index.ts
 *
 * This is a starter stub — build your own solution. Your AI agent should coach
 * and scaffold, not hand you the answer (see /CLAUDE.md).
 */
import "dotenv/config";
import { getClient, DEFAULT_MODEL, textOf } from "../../../src/lib/client";

async function main(): Promise<void> {
  const client = getClient();
  void client; // TODO: use the client to build your solution

  // Example call — uncomment to sanity-check your setup, then build the real thing:
  // const res = await client.messages.create({
  //   model: DEFAULT_MODEL,
  //   max_tokens: 256,
  //   messages: [{ role: "user", content: "Hello, Claude" }],
  // });
  // console.log(textOf(res));

  console.log("TODO: implement Exercise 1.5 — Implement Agent SDK Hooks for Normalisation and Policy Enforcement. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
