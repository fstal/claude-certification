/**
 * Exercise 1.1 — Build a Multi-Tool Agent Loop
 * Agentic Architecture & Orchestration · Intermediate · ~45 min
 *
 * Goal: Build an agent loop on the Messages API that calls multiple tools until the task is complete, driven by stop_reason.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-1-agentic-architecture/1.1-multi-tool-agent-loop/index.ts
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

  console.log("TODO: implement Exercise 1.1 — Build a Multi-Tool Agent Loop. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
