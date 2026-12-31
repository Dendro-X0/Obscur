/**
 * MB1b — thread id dedupe · ≠ Soft L3 invent.
 */
import { describe, expect, it } from "vitest";
import { dedupeThreadMessages } from "./dedupe-thread-messages";

describe("dedupeThreadMessages", () => {
  it("keeps first row for a repeated id", () => {
    const rows = [
      { id: "e1", sentAtUnixMs: 100, body: "first" },
      { id: "e1", sentAtUnixMs: 200, body: "ghost" },
      { id: "e2", sentAtUnixMs: 300, body: "ok" },
      { id: "  ", sentAtUnixMs: 400, body: "skip-empty" },
    ];
    expect(dedupeThreadMessages(rows)).toEqual([
      { id: "e1", sentAtUnixMs: 100, body: "first" },
      { id: "e2", sentAtUnixMs: 300, body: "ok" },
    ]);
  });
});
