/**
 * Exercise 5.5 — Build a Confidence-Calibrated Review Router
 * Context Management & Reliability · Advanced · ~50 min
 *
 * Goal: Route reviews using calibrated confidence and segment-level accuracy.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-5-context-management/5.5-confidence-calibrated-review-router/index.ts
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

  console.log("TODO: implement Exercise 5.5 — Build a Confidence-Calibrated Review Router. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
