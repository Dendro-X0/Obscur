import { describe, expect, it } from "vitest";
import { formatMessageTimestamp } from "./format-message-timestamp";

describe("format-message-timestamp (R87)", () => {
  const now = Date.parse("2026-11-16T12:00:00.000Z");

  it("formats clock mode", () => {
    const text = formatMessageTimestamp(now - 90_000, "clock", now);
    expect(text.length).toBeGreaterThan(0);
  });

  it("formats relative mode", () => {
    expect(formatMessageTimestamp(now - 5_000, "relative", now)).toBe("just now");
    expect(formatMessageTimestamp(now - 5 * 60_000, "relative", now)).toBe("5m ago");
    expect(formatMessageTimestamp(now - 3 * 3_600_000, "relative", now)).toBe("3h ago");
    expect(formatMessageTimestamp(now - 3 * 86_400_000, "relative", now)).toBe("3d ago");
  });
});
