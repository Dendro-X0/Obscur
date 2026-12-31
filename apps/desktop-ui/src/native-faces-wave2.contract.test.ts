import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  NATIVE_FACES_WAVE2,
  NATIVE_FACES_WAVE2_INVENT_CONTACTS,
  NATIVE_FACES_WAVE2_MAIN_SHELL_DUMP,
  NATIVE_FACES_WAVE2_MULTI_PROFILE_PASS,
  NATIVE_FACES_WAVE2_NAMED_ASK,
  NATIVE_FACES_WAVE2_OWNER,
  NATIVE_FACES_WAVE2_PASS_INVENT,
  NATIVE_FACES_WAVE2_PROOF_GATE,
  NATIVE_FACES_WAVE2_PROTOCOL_AGNOSTIC,
  NATIVE_FACES_WAVE2_RELAY_DISCOVERY_PASS,
  NATIVE_FACES_WAVE2_SOFT_L3_INVENT,
  NATIVE_FACES_WAVE2_STAMP,
  NATIVE_FACES_WAVE2_SURFACES,
  CONNECTION_PROFILE_CONTACT_SHEET,
  CONNECTION_PROFILE_NO_INVENT,
  resolveConnectionProfileCrmState,
} from "./native-faces-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("native faces Wave 2 · Connection Profile · CRM · cold-start", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/native-faces-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-native-faces-wave2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-CONTACTS");
    expect(readText(design)).toContain("protocol-agnostic");
    expect(readText(spec)).toContain("verify:native-faces-wave2");
    expect(readText(spec)).toContain("connection-profile--nfw2");
    expect(NATIVE_FACES_WAVE2).toBe(true);
    expect(NATIVE_FACES_WAVE2_PASS_INVENT).toBe(false);
    expect(NATIVE_FACES_WAVE2_INVENT_CONTACTS).toBe(false);
    expect(NATIVE_FACES_WAVE2_SOFT_L3_INVENT).toBe(false);
    expect(NATIVE_FACES_WAVE2_MAIN_SHELL_DUMP).toBe(false);
    expect(NATIVE_FACES_WAVE2_PROTOCOL_AGNOSTIC).toBe(true);
    expect(NATIVE_FACES_WAVE2_MULTI_PROFILE_PASS).toBe(true);
    expect(NATIVE_FACES_WAVE2_RELAY_DISCOVERY_PASS).toBe(false);
    expect(NATIVE_FACES_WAVE2_NAMED_ASK).toBe("native faces Wave 2");
    expect(NATIVE_FACES_WAVE2_PROOF_GATE).toBe("verify:native-faces-wave2");
    expect(NATIVE_FACES_WAVE2_OWNER).toContain("ConnectionProfilePanel");
    expect(NATIVE_FACES_WAVE2_STAMP).toBe("nfw2");
    expect(NATIVE_FACES_WAVE2_SURFACES).toContain("connection-profile--nfw2");
    expect(resolveConnectionProfileCrmState("pending")).toBe("pending");
    expect(resolveConnectionProfileCrmState(null)).toBe("stranger");
  });

  it("wires Connection Profile · Discovery · Auth cold-start · no features dump", () => {
    const panel = readText("apps/desktop-ui/src/trust/ConnectionProfilePanel.tsx");
    expect(panel).toContain("ConnectionProfileSurface");
    expect(panel).toContain("InvitationComposerDialog");
    expect(panel).toContain("acceptTrustInvite");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const surface = readText("apps/desktop-ui/src/donor/ConnectionProfileSurface.tsx");
    expect(surface).toContain("connection-profile--nfw2");
    expect(surface).toContain("connection-profile-panel--donor");
    expect(surface).toContain('data-density="donor-seamless"');
    expect(surface).toContain('data-contact-sheet="true"');
    expect(surface).toContain("connection-profile-flow");
    expect(surface).toContain("connection-profile-card");
    expect(surface).toMatch(/connection-profile-page-title[\s\S]*?>\s*Connection Profile\s*</);
    expect(surface).toContain("connection-profile-key-disclosure");
    expect(surface).toContain("Show full key");
    expect(surface).toContain("connection-profile-pubkey-preview");
    expect(surface).toContain("Public identity");
    expect(surface).toContain("Connection status");
    expect(surface).toContain("Management controls");
    expect(surface).toContain("connection-profile-trust-safety");
    expect(surface).toContain('identityMode?: "pubkey" | "friend-code"');
    expect(surface).toContain("connection-profile-friend-code");
    expect(surface).toContain("connection-profile-device-local");
    expect(surface).toContain("connection-profile-hero-card");
    expect(surface).toContain("connection-profile-identity");
    expect(surface).toContain("connection-profile-management");
    expect(surface).toContain("managementActions");
    // Stranger-first: invent laundry stays in module constants / data attrs, not face copy laundry.
    expect(surface).not.toContain("CONNECTION_PROFILE_NO_INVENT");
    expect(surface).not.toContain("Device-local CRM");
    expect(CONNECTION_PROFILE_CONTACT_SHEET).toBe(true);
    expect(CONNECTION_PROFILE_NO_INVENT).toContain("Messages never invent contacts");
    expect(surface).not.toMatch(/from ["']@\/app\/features/);

    expect(panel).toContain("connection-profile-voice");
    expect(panel).toContain("connection-profile-invite-group");
    expect(panel).toContain("ConnectionProfileTrustSafetyChrome");
    expect(panel).toContain("connection-profile-manage-row");
    expect(panel).toContain("Remove connection");
    expect(panel).toContain("Block user");
    expect(panel).toContain("Not connected yet");
    expect(panel).toContain("On this device · offline");
    expect(panel).toContain("Save on this device");
    expect(panel).toContain("they will not see you yet");
    expect(panel).toContain("Send invitation is the mutual path");
    expect(panel).toContain("resolveConnectionProfileFace");
    expect(panel).toContain("resolvedDisplayLabel");
    expect(panel).toContain("resolvedAvatarUrl");
    expect(panel).toContain("presenceLabel");
    expect(panel).toContain("onMessageTrusted");
    expect(panel).toContain("RemasterConfirmDialog");
    expect(panel).toContain("connection-profile-block-confirm");
    expect(panel).toContain("connection-profile-leave-confirm");
    expect(panel).toContain("Remove this connection?");
    expect(panel).toContain("connection-profile-cta--secondary");
    expect(panel).toContain("unresolvedFriendCode");
    expect(panel).toContain("isUnresolvedVanity");
    expect(panel).toContain("connection-profile-paste-durable");
    expect(panel).toContain("connection-profile-add-contact");
    expect(panel).toContain("connection-profile-send-invitation");
    expect(panel).toContain("connection-profile-durable-paste");
    expect(panel).toContain("onContactAdded");
    expect(panel).not.toContain("Native CRM · protocol-agnostic");

    expect(surface).toContain("connection-profile-this-device");
    expect(surface).toContain("This device only");

    const styles = readText("apps/desktop-ui/src/styles.css");
    expect(styles).toContain("connection-profile-panel--pb8v1 .connection-profile-flow");
    expect(styles).toMatch(
      /\.connection-profile-panel--pb8v1 \.connection-profile-flow\s*\{[^}]*overflow:\s*visible/s,
    );
    expect(styles).toContain("data-contact-focus=\"true\"] .connection-profile-stage");
    expect(styles).toMatch(
      /data-contact-focus="true"\] \.connection-profile-stage\s*\{[^}]*overflow-y:\s*auto/s,
    );

    const discovery = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(discovery).toContain("discovery-door--nfw2");
    expect(discovery).toContain("ConnectionProfilePanel");
    expect(discovery).toContain("discovery-open-connection-profile");
    expect(discovery).toContain("discovery-hits-no-invent");
    expect(discovery).toContain("resolvedDisplayLabel");
    expect(discovery).toContain("resolvedAvatarUrl");
    expect(discovery).toContain("onMessageTrusted");
    expect(discovery).not.toMatch(/from ["']@\/app\/features/);

    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("ConnectionProfilePanel");
    expect(trust).toContain("View Connection Profile");
    expect(trust).toContain("onOpenProfile");
    expect(trust).toContain("onMessageTrusted");
    expect(trust).not.toMatch(/from ["']@\/app\/features/);

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("onMessageTrusted");
    expect(network).toContain("data-contact-focus");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("openMessageTrustedPeer");
    expect(home).toContain("onMessageTrusted={openMessageTrustedPeer}");
    expect(home).toContain("messageOpenedPeersRef");
    expect(home).toContain("applyMessageOpenedPeerSeeds");
    expect(home).toContain("resolvedDisplayLabel=");
    expect(home).toContain("resolvedAvatarUrl=");
    expect(home).toContain("presenceLabel=");
    expect(home).toContain("presenceByConversationId");
    expect(home).toContain("subscribeDmCarrierTrustCrm");
    expect(home).toContain("setInterval(attach");
    expect(home).toContain("removeLocalConversation");
    expect(home).toContain("requireCrmContact");
    expect(home).toContain("setInterval(attach");
    expect(home).toContain("visibilitychange");

    const row = readText("apps/desktop-ui/src/trust/TrustContactRow.tsx");
    expect(row).toContain("onOpenProfile");

    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    expect(auth).toContain("ProfilesPickerDoor");
    expect(auth).toContain("readProfilesPickerShowOnStartup");
    expect(auth).toContain("auth-profiles-cold-start");
    expect(auth).toContain("NATIVE_FACES_WAVE2_STAMP");
    expect(auth).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("connection-profile-overlay");
    /* Overlap guard — flex start-pack + height-capped donor panel (no titlebar bisect). */
    expect(css).toContain("justify-content: flex-start");
    expect(css).toContain("connection-profile-overlay > .connection-profile-panel--donor");
    expect(css).toMatch(
      /\.connection-profile-overlay\s*>\s*\.connection-profile-panel--donor\s*\{[\s\S]*?max-height:\s*100%/,
    );
    expect(css).toContain("connection-profile-avatar");
    expect(css).toContain("connection-profile-panel--donor");
    expect(css).toContain("connection-profile-card");
    expect(css).toContain("connection-profile-flow");
    expect(css).toContain("connection-profile-hero-card");
    expect(css).toContain("min-height: min-content");
    expect(css).toContain("flex: 0 0 auto");
    expect(css).toContain("overflow-anchor: none");
    expect(css).toContain("connection-profile-sensitivity-option--active");
    expect(css).toContain("connection-profile-cta--voice");
    expect(css).toContain('data-contact-focus="true"');
    expect(css).toContain("@media (max-width: 1023px)");
    expect(css).toContain("@media (max-width: 767px)");
    expect(css).toContain("connection-profile-cta--secondary");
    expect(css).toContain("overscroll-behavior: contain");
    expect(css).toContain("connection-profile-key-disclosure");
    expect(css).toContain("connection-profile-key-summary");
    expect(css).toContain("connection-profile-manage-icon");
  });
});
