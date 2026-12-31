import { describe, expect, it } from "vitest";
import { formatCallDurationMs } from "./format-call-duration";

describe("formatCallDurationMs", () => {
  it("formats null and sub-second", () => {
    expect(formatCallDurationMs(null)).toBe("—");
    expect(formatCallDurationMs(250)).toBe("250ms");
  });

  it("formats minutes and hours", () => {
    expect(formatCallDurationMs(1000)).toBe("0:01");
    expect(formatCallDurationMs(65_000)).toBe("1:05");
    expect(formatCallDurationMs(3_661_000)).toBe("1:01:01");
  });
});
