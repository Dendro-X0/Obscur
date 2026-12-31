/**
 * K58 — older page merge / dedupe.
 */
import { describe, expect, it } from "vitest";
import { mergeOlderThreadMessages } from "./merge-older-thread-messages";
import type { PrivateTrustMessageRow } from "./ports";

const row = (id: string, sentAtUnixMs: number): PrivateTrustMessageRow => ({
  id,
  conversationId: "c1",
  body: id,
  direction: "in",
  sentAtUnixMs,
  deliveryStatus: "accepted",
});

describe("mergeOlderThreadMessages (K58)", () => {
  it("prepends older and dedupes by id", () => {
    const current = [row("b", 2), row("c", 3)];
    const older = [row("a", 1), row("b", 2)];
    expect(mergeOlderThreadMessages(current, older).map((r) => r.id)).toEqual(["a", "b", "c"]);
  });

  it("returns current when older empty", () => {
    const current = [row("a", 1)];
    expect(mergeOlderThreadMessages(current, [])).toBe(current);
  });
});
