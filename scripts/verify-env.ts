import "dotenv/config";
import { getClient, textOf, FAST_MODEL, BASE_URL } from "../src/lib/client";

/**
 * Environment smoke test. Run with: `npm run verify`
 *
 * Confirms (1) the API key is present and (2) the Claude API is reachable by
 * sending one tiny request to the fast model. Exits non-zero on any failure so
 * it can also be used in CI.
 */

function mask(key: string): string {
  return key.length <= 12 ? "****" : `${key.slice(0, 7)}…${key.slice(-4)}`;
}

async function main(): Promise<void> {
  console.log("🔍 Verifying your Claude Foundations environment\n");

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || key === "sk-ant-your-key-here") {
    console.error("✗ ANTHROPIC_API_KEY is not set (or still the placeholder).");
    console.error("  → cp .env.example .env, then paste your key into .env");
    console.error("  → Get a key at https://console.anthropic.com/settings/keys");
    process.exit(1);
  }
  console.log(`✓ ANTHROPIC_API_KEY found (${mask(key)})`);
  console.log(`✓ Endpoint: ${BASE_URL ?? "https://api.anthropic.com (Anthropic direct)"}`);

  console.log(`→ Sending a tiny test request to ${FAST_MODEL} ...`);
  try {
    const client = getClient();
    const res = await client.messages.create({
      model: FAST_MODEL,
      max_tokens: 16,
      messages: [{ role: "user", content: "Reply with exactly one word: pong" }],
    });
    console.log(`✓ API reachable — model replied: "${textOf(res).trim()}"`);
    console.log(
      `✓ Token usage: ${res.usage.input_tokens} in / ${res.usage.output_tokens} out`,
    );
    console.log("\n🎉 Environment is ready. Open PROGRESS.md and start with exercise 1.1.");
  } catch (err) {
    console.error("\n✗ API request failed.");
    const status = (err as { status?: number }).status;
    if (status === 401) {
      console.error("  → 401 Unauthorized. Check the key in .env, and — if your key");
      console.error("    routes through a proxy/LiteLLM — that ANTHROPIC_BASE_URL is set");
      console.error("    (otherwise the SDK calls api.anthropic.com, which rejects it).");
    } else if (status === 404) {
      console.error("  → 404: the model may not exist on this endpoint. Set DEFAULT_MODEL/");
      console.error("    FAST_MODEL in .env to a model your proxy exposes.");
    } else if (status === 429) {
      console.error("  → 429 Rate limited / no credit. Check your plan and usage.");
    } else {
      console.error(`  → ${(err as Error).message ?? String(err)}`);
    }
    process.exit(1);
  }
}

void main();
