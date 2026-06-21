/**
 * Exercise 2.4 — Configure MCP Servers with Scoping and Environment Variables
 * Tool Design & MCP Integration · Beginner · ~30 min
 *
 * Goal: Configure MCP servers via .mcp.json with env-var expansion and the correct scope.
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- exercises/domain-2-tool-design-mcp/2.4-mcp-server-scoping-env-vars/index.ts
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

  console.log("TODO: implement Exercise 2.4 — Configure MCP Servers with Scoping and Environment Variables. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
