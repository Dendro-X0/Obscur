import { describe, expect, it } from "vitest";
import {
  formatPubkeyFingerprint,
  formatPubkeyFingerprintCue,
  invitationsInboxHonesty,
  invitationsInboxLede,
  INVITATIONS_INBOX_WAVE_C_STAMP,
} from "./invitations-inbox-wave-c";

describe("invitations-inbox-wave-c", () => {
  it("stamps wave + honesty copy", () => {
    expect(INVITATIONS_INBOX_WAVE_C_STAMP).toBe("iiwc");
    expect(invitationsInboxLede()).toMatch(/fingerprint/i);
    expect(invitationsInboxHonesty()).toMatch(/Soft L3 invent not claimed/);
    expect(invitationsInboxHonesty()).toMatch(/auto-accept not claimed/);
  });

  it("formats fingerprint chunks and compact cue", () => {
    const pubkey = "a".repeat(64);
    const full = formatPubkeyFingerprint(pubkey);
    expect(full.split(" ")).toHaveLength(16);
    expect(full.startsWith("aaaa aaaa")).toBe(true);

    const cue = formatPubkeyFingerprintCue(pubkey);
    expect(cue).toContain("···");
    expect(cue.split(" ").filter((part) => part !== "···")).toHaveLength(6);
  });
});
