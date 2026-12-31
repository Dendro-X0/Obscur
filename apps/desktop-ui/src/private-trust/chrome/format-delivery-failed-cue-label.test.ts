import { describe, expect, it } from "vitest";
import { formatDeliveryFailedCueLabel } from "./format-delivery-failed-cue-label";

describe("formatDeliveryFailedCueLabel", () => {
  it("returns empty when not failed", () => {
    expect(formatDeliveryFailedCueLabel("accepted")).toBe("");
    expect(formatDeliveryFailedCueLabel("pending")).toBe("");
    expect(formatDeliveryFailedCueLabel(null)).toBe("");
    expect(formatDeliveryFailedCueLabel(undefined)).toBe("");
  });

  it("returns Send failed when failed", () => {
    expect(formatDeliveryFailedCueLabel("failed")).toBe("Send failed");
  });
});
