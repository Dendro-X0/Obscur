/**
 * WS1 — Pending / Invite outcome loop contracts (L-OUTCOME-AFTER-INVITE).
 * Soft invent false · Pass invent false · ≠ mutual DM Pass.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = resolve(import.meta.dirname ?? __dirname, "..");
const readUi = (rel: string): string =>
  readFileSync(resolve(srcRoot, rel), "utf8");

describe("WS1 pending invite outcome (L-OUTCOME-AFTER-INVITE)", () => {
  it("People Pending strip exposes Resend · Open · Cancel (no Accept invent)", () => {
    const door = readUi("trust/TrustDoor.tsx");
    expect(door).toContain("trust-section-pending-sent");
    expect(door).toContain("trust-resend-invite-");
    expect(door).toContain("Open profile");
    expect(door).toContain("trust-cancel-invite-");
    expect(door).toContain('pendingLane={profilePendingLane}');
    // Outbound waiting must not wire Accept on the People Pending strip.
    const pendingSentBlock = door.slice(
      door.indexOf("trust-section-pending-sent"),
      door.indexOf("Trusted", door.indexOf("trust-section-pending-sent")),
    );
    expect(pendingSentBlock).not.toMatch(/trust-accept-|Accept invitation/);
  });

  it("Connection Profile sent lane primary is Resend · Cancel; received keeps Accept", () => {
    const panel = readUi("trust/ConnectionProfilePanel.tsx");
    expect(panel).toContain('pendingLane?: "sent" | "received"');
    expect(panel).toContain("connection-profile-resend-invitation");
    expect(panel).toContain("connection-profile-cancel-invite");
    expect(panel).toContain('lane === "received"');
    expect(panel).toContain("connection-profile-accept");
  });

  it("composer + Save status use honest outcome helpers", () => {
    const dialog = readUi("trust/InvitationComposerDialog.tsx");
    const discovery = readUi("discovery/DiscoveryDoor.tsx");
    const surface = readUi("donor/InvitationComposerSurface.tsx");
    expect(dialog).toContain("formatInviteOutcomeStatus");
    expect(discovery).toContain("formatSaveOnlyOutcomeStatus");
    expect(surface).toContain("invitation-composer-optional-phrase");
    expect(surface).toContain("Invitation sent · waiting for Accept");
    expect(surface).toContain("Saved on this device only");
  });
});
