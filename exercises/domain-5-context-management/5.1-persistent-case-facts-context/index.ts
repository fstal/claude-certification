/**
 * Exercise 5.1 — Build a Persistent Case Facts Context Manager
 * Context Management & Reliability · Intermediate · ~45 min
 *
 * Goal: Protect transactional data from summarisation with a persistent case-facts block.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-5-context-management/5.1-persistent-case-facts-context/index.ts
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

  console.log("TODO: implement Exercise 5.1 — Build a Persistent Case Facts Context Manager. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
