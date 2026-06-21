import { describe, it, expect } from "vitest";
import { textOf } from "../../../src/lib/client";

/**
 * Worked example of a lightweight test (run with `npm test`).
 *
 * It shows two patterns you can reuse for any exercise:
 *   1. Unit-testing a shared helper (`textOf`) with no network calls.
 *   2. Unit-testing a pure decision function — here, the stop_reason loop gate
 *      that exercise 1.1 is about. Pull your real loop-control logic out into a
 *      pure function and you can test it like this, without hitting the API.
 *
 * Delete or adapt this file as you build your solution.
 */

describe("textOf helper", () => {
  it("concatenates text blocks and ignores non-text blocks", () => {
    const fakeMessage = {
      content: [
        { type: "text", text: "Hello, " },
        { type: "tool_use", id: "t1", name: "x", input: {} },
        { type: "text", text: "world" },
      ],
    } as never;
    expect(textOf(fakeMessage)).toBe("Hello, world");
  });
});

// Illustrative pure function — the kind you'd extract from your agent loop so the
// loop is driven by stop_reason rather than by parsing model text.
type StopReason = "tool_use" | "end_turn" | "max_tokens" | "stop_sequence";
function shouldContinueLoop(stopReason: StopReason): boolean {
  return stopReason === "tool_use";
}

describe("stop_reason loop control", () => {
  it("continues only when the model asked to use a tool", () => {
    expect(shouldContinueLoop("tool_use")).toBe(true);
    expect(shouldContinueLoop("end_turn")).toBe(false);
    expect(shouldContinueLoop("max_tokens")).toBe(false);
  });
});
