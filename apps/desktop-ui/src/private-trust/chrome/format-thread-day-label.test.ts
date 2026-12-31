import { describe, expect, it } from "vitest";
import { formatThreadDayLabel, threadDayKey } from "./format-thread-day-label";

describe("formatThreadDayLabel (U5)", () => {
  const noon = (isoDate: string): number => Date.parse(`${isoDate}T12:00:00`);

  it("labels today / yesterday / older", () => {
    const now = noon("2026-11-22");
    expect(formatThreadDayLabel(noon("2026-11-22"), now)).toBe("Today");
    expect(formatThreadDayLabel(noon("2026-11-21"), now)).toBe("Yesterday");
    expect(formatThreadDayLabel(noon("2026-11-10"), now)).toMatch(/Nov/);
  });

  it("builds stable day keys", () => {
    expect(threadDayKey(noon("2026-11-22"))).toBe("2026-11-22");
  });
});
