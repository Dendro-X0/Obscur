import { describe, expect, it } from "vitest";
import { formatThreadPlaintext } from "./export-thread-plaintext";

describe("export-thread-plaintext (R71)", () => {
  it("formats empty as empty", () => {
    expect(formatThreadPlaintext([])).toBe("");
  });

  it("formats lines with labels", () => {
    const text = formatThreadPlaintext([
      {
        sentAtUnixMs: Date.parse("2026-11-15T12:00:00.000Z"),
        direction: "out",
        body: "hi",
      },
      {
        senderLabel: "alice",
        body: "yo",
      },
    ]);
    expect(text).toContain("[2026-11-15T12:00:00.000Z · out] hi");
    expect(text).toContain("[alice] yo");
  });
});
