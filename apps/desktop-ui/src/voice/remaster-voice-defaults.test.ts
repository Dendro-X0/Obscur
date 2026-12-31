import { describe, expect, it } from "vitest";
import {
  REMASTER_OUTGOING_RING_TIMEOUT_MS,
  remasterRingTimeoutHonesty,
  remasterRingTimeoutHumanCopy,
} from "./remaster-voice-defaults";

describe("remaster-voice-defaults R124 / HFR6", () => {
  it("exposes ring timeout ms and honesty without Soft L3 hung-dial invent Pass", () => {
    expect(REMASTER_OUTGOING_RING_TIMEOUT_MS).toBe(45_000);
    const text = remasterRingTimeoutHonesty();
    expect(text).toContain("45000");
    expect(text).toContain("Soft L3 hung-dial invent not claimed");
  });

  it("exposes stranger human copy without invent jargon", () => {
    const text = remasterRingTimeoutHumanCopy();
    expect(text).toContain("45 seconds");
    expect(text).not.toMatch(/invent|Soft L3|Pass/i);
  });
});
