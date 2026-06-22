import Anthropic from "@anthropic-ai/sdk";

/**
 * Shared Anthropic client + model defaults for the Foundations exercises.
 *
 * Import this from any exercise entry point. Make sure `import "dotenv/config"`
 * runs first (the generated `index.ts` stubs already do this) so the API key and
 * any model overrides are loaded from `.env` before this module is evaluated.
 */

/**
 * Model used for exercise work. Defaults to Haiku 4.5 to keep costs low while
 * learning; override with DEFAULT_MODEL in `.env` (e.g. `claude-sonnet-4-6`, or
 * `claude-opus-4-8`) for the few exercises that genuinely need a stronger model.
 */
export const DEFAULT_MODEL = process.env.DEFAULT_MODEL ?? "claude-haiku-4-5-20251001";

/** Cheap, fast model for smoke tests and trivial calls. Override with FAST_MODEL. */
export const FAST_MODEL = process.env.FAST_MODEL ?? "claude-haiku-4-5-20251001";

/**
 * Optional override of the API endpoint. Set ANTHROPIC_BASE_URL in `.env` when
 * your key routes through a gateway/proxy (e.g. a company LiteLLM endpoint)
 * rather than api.anthropic.com. Trailing slashes are trimmed so the SDK builds
 * `<base>/v1/messages` correctly. Leave unset to talk to Anthropic directly.
 */
export const BASE_URL = process.env.ANTHROPIC_BASE_URL?.replace(/\/+$/, "") || undefined;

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
        "  2. Add your key (Anthropic console key, or your proxy/LiteLLM key)",
        "  3. If using a proxy, also set ANTHROPIC_BASE_URL",
        "  4. Re-run `npm run verify`",
      ].join("\n"),
    );
  }
  // The SDK sends the key as the `x-api-key` header, which LiteLLM-style
  // Anthropic endpoints accept. `baseURL` is only passed when configured.
  _client ??= new Anthropic(BASE_URL ? { apiKey, baseURL: BASE_URL } : { apiKey });
  return _client;
}

/** Convenience: concatenate the text blocks of a Messages API response. */
export function textOf(message: Anthropic.Message): string {
  return message.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("");
}
