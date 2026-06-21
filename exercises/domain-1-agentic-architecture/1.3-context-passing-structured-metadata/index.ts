/**
 * Exercise 1.3 — Implement Context Passing with Structured Metadata
 * Agentic Architecture & Orchestration · Intermediate · ~50 min
 *
 * Goal: Pass context to subagents as structured metadata that separates content from source attribution.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-1-agentic-architecture/1.3-context-passing-structured-metadata/index.ts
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

  console.log("TODO: implement Exercise 1.3 — Implement Context Passing with Structured Metadata. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
