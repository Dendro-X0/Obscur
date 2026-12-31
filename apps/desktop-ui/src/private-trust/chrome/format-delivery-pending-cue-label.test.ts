import { describe, expect, it } from "vitest";
import { formatDeliveryPendingCueLabel } from "./format-delivery-pending-cue-label";

describe("formatDeliveryPendingCueLabel", () => {
  it("returns empty when not pending", () => {
    expect(formatDeliveryPendingCueLabel("accepted")).toBe("");
    expect(formatDeliveryPendingCueLabel("failed")).toBe("");
    expect(formatDeliveryPendingCueLabel(null)).toBe("");
    expect(formatDeliveryPendingCueLabel(undefined)).toBe("");
  });

  it("returns Sending… when pending", () => {
    expect(formatDeliveryPendingCueLabel("pending")).toBe("Sending…");
  });
});
