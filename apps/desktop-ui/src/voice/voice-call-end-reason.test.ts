import { describe, expect, it } from "vitest";
import { voiceCallEndReasonHonesty } from "./voice-call-end-reason";

describe("voiceCallEndReasonHonesty", () => {
  it("labels ring_timeout without Soft L3 hung-dial invent Pass", () => {
    const text = voiceCallEndReasonHonesty("ring_timeout");
    expect(text).toContain("Ring timed out");
    expect(text).toContain("Soft L3 hung-dial invent not claimed");
  });

  it("SFI8 stranger face omits Soft L3 invent laundry", () => {
    expect(voiceCallEndReasonHonesty("ring_timeout", { strangerFace: true })).toBe(
      "No answer",
    );
    expect(voiceCallEndReasonHonesty("user_ended", { strangerFace: true })).toBe(
      "Ended by you",
    );
    expect(voiceCallEndReasonHonesty("declined", { strangerFace: true })).toBe(
      "Declined",
    );
    expect(voiceCallEndReasonHonesty("media_failed", { strangerFace: true })).toBe(
      "Media unavailable",
    );
  });

  it("returns null for missing reason", () => {
    expect(voiceCallEndReasonHonesty(null)).toBeNull();
  });
});
