/**
 * Exercise 1.4 — Build a Prerequisite Gate for Financial Operations
 * Agentic Architecture & Orchestration · Advanced · ~60 min
 *
 * Goal: Enforce preconditions for sensitive operations programmatically rather than via prompt guidance.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-1-agentic-architecture/1.4-prerequisite-gate-financial-operations/index.ts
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

  console.log("TODO: implement Exercise 1.4 — Build a Prerequisite Gate for Financial Operations. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
