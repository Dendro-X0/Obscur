import { describe, expect, it } from "vitest";
import { formatDeliveryAcceptedCueLabel } from "./format-delivery-accepted-cue-label";

describe("formatDeliveryAcceptedCueLabel", () => {
  it("returns empty when not accepted", () => {
    expect(formatDeliveryAcceptedCueLabel("pending")).toBe("");
    expect(formatDeliveryAcceptedCueLabel("failed")).toBe("");
    expect(formatDeliveryAcceptedCueLabel(null)).toBe("");
    expect(formatDeliveryAcceptedCueLabel(undefined)).toBe("");
  });

  it("returns Sent when accepted", () => {
    expect(formatDeliveryAcceptedCueLabel("accepted")).toBe("Sent");
  });
});
