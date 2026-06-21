/**
 * Exercise 4.3 — Build a Validation-Retry Loop for Document Extraction
 * Prompt Engineering & Structured Output · Advanced · ~60 min
 *
 * Goal: Build a retry-with-error-feedback loop that self-corrects fixable extraction errors.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-4-prompt-engineering/4.3-validation-retry-loop/index.ts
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

  console.log("TODO: implement Exercise 4.3 — Build a Validation-Retry Loop for Document Extraction. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
