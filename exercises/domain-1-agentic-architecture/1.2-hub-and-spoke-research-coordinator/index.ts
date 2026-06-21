/**
 * Exercise 1.2 — Build a Hub-and-Spoke Research Coordinator
 * Agentic Architecture & Orchestration · Intermediate · ~60 min
 *
 * Goal: Build a coordinator that decomposes a research task, dispatches isolated subagents, and synthesises their results.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-1-agentic-architecture/1.2-hub-and-spoke-research-coordinator/index.ts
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

  console.log("TODO: implement Exercise 1.2 — Build a Hub-and-Spoke Research Coordinator. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
