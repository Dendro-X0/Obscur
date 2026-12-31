import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  S2_PEER_DEMOTE_SOAK_PATH,
  S2_STICKY_SOAK_PATH,
  S2_VISUAL_STAMP,
} from "./trust/s2-contacts-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S2 Contacts / Trust lifecycle · Landed L1 wire matrix", () => {
  it("design marks Landed · slices · soak paths · Soft L3 Fixed closed", () => {
    const design = readText(
      "specs/backend/s2-contacts-trust-lifecycle-design-2026-11.md",
    );
    expect(design).toContain("Landed");
    expect(design).toContain("S2a");
    expect(design).toContain("S2e");
    expect(design).toContain("verify:s2-contacts");
    expect(design).toContain("L-DM-NEQ-CONTACT");
    expect(design).toContain("no auto-resurrect");
    expect(design).toMatch(/≠ .*invent|invent not claimed|Soft L3 Fixed/);
    expect(design).toContain(S2_STICKY_SOAK_PATH);
    expect(design).toContain(S2_PEER_DEMOTE_SOAK_PATH);
  });

  it("S2a directory · filter · sort · empty · refresh · honesty", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain('renderSection("pending"');
    expect(door).toContain('renderSection("trusted"');
    expect(door).toContain('renderSection("muted"');
    expect(door).toContain('renderSection("blocked"');
    expect(door).toContain("trust-section-${id}");
    expect(door).toContain("trust-edges-filter");
    expect(door).toContain("trust-edges-sort");
    expect(door).toContain("trust-edges-refresh");
    expect(door).toContain("TrustEmptyState");
    expect(door).toContain("TrustSummaryStrip");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("S2b add · invite · ingest · refuse chat body · accepted ≠ delivered", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const ports = readText("apps/desktop-ui/src/trust/ports.ts");
    expect(door).toContain("upsertPeer");
    expect(door).toContain("sendTrustRequest");
    expect(door).toContain("ingestTrustInvitePlaintext");
    expect(door).toContain("H-dc home accepted (≠ delivered)");
    expect(door).toContain("chat text refused · DM ≠ contact");
    expect(ports).toContain('deliveryStatus?: "accepted" | "failed" | "local_only"');
  });

  it("S2c sticky lifecycle · unmute · unblock-no-auto-trust · leave/remove", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const ports = readText("apps/desktop-ui/src/trust/ports.ts");
    expect(door).toContain("acceptTrustInvite");
    expect(door).toContain("mutePeer");
    expect(door).toContain("unmutePeer");
    expect(door).toContain("setBlocked");
    expect(door).toContain("unblockPeer");
    expect(door).toContain("no auto-resurrect");
    expect(door).toContain("leavePeer");
    expect(door).toContain("removePeer");
    expect(ports).toContain("without resurrecting trusted");
  });

  it("S2d labels + home seed · DM≠contact", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("setPeerLabel");
    expect(door).toContain("onEdgesChanged");
    expect(door).toContain("≠ Continuity invent");
    expect(home).toContain("ensurePeerConversation");
    expect(home).toContain("onEdgesChanged");
    expect(home).toContain("<TrustDoor");
  });

  it("S2e stamp + package verify + sticky soak artifacts exist", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    const sticky = readText(S2_STICKY_SOAK_PATH);
    const demote = readText(S2_PEER_DEMOTE_SOAK_PATH);
    expect(door).toContain(`data-obscur-visual={S2_VISUAL_STAMP}`);
    expect(S2_VISUAL_STAMP).toBe("s2");
    expect(rootPkg).toContain("\"verify:s2-contacts\"");
    expect(uiPkg).toContain("s2-contacts-trust-lifecycle.contract.test.ts");
    expect(sticky).toMatch(/unblock|no.?auto|sticky/i);
    expect(demote).toMatch(/demote|leave/i);
  });
});
