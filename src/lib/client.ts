import Anthropic from "@anthropic-ai/sdk";

/**
 * Shared Anthropic client + model defaults for the Foundations exercises.
 *
 * Import this from any exercise entry point. Make sure `import "dotenv/config"`
 * runs first (the generated `index.ts` stubs already do this) so the API key and
 * any model overrides are loaded from `.env` before this module is evaluated.
 */

/** Model used for exercise work. Override with DEFAULT_MODEL in `.env`. */
export const DEFAULT_MODEL = process.env.DEFAULT_MODEL ?? "claude-sonnet-4-6";

/** Cheap, fast model for smoke tests and trivial calls. Override with FAST_MODEL. */
export const FAST_MODEL = process.env.FAST_MODEL ?? "claude-haiku-4-5-20251001";

let _client: Anthropic | null = null;

/**
 * Returns a memoised Anthropic client. Throws a friendly error if the API key
 * is missing so you get actionable guidance instead of a 401 later.
 */
export function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === "sk-ant-your-key-here") {
    throw new Error(
      [
        "ANTHROPIC_API_KEY is not set (or is still the placeholder).",
        "  1. cp .env.example .env",
        "  2. Add your key from https://console.anthropic.com/settings/keys",
        "  3. Re-run `npm run verify`",
      ].join("\n"),
    );
  }
  _client ??= new Anthropic({ apiKey });
  return _client;
}

/** Convenience: concatenate the text blocks of a Messages API response. */
export function textOf(message: Anthropic.Message): string {
  return message.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("");
}
