import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/**
 * PT1–PT2 remaster contract — Trust CRM door · home gating · Soft L3 not claimed.
 */
describe("PT contact/trust remaster contract", () => {
  it("pins investigation + design + band closeout", () => {
    const inv = readText("specs/backend/pt-contact-trust-investigation-2026-11.md");
    const design = readText("specs/backend/pt-contact-trust-design-2026-11.md");
    const closeout = readText("specs/backend/pt-contact-trust-band-closeout-2026-11.md");
    expect(inv).toContain("L-DM-NEQ-CONTACT");
    expect(inv).toContain("relationship_edge");
    expect(design).toContain("L-CRM-OWNER");
    expect(design).toContain("ProductDoors");
    expect(design).toContain("PT3");
    expect(design).toContain("Soft L3");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(closeout).toContain("CLOSED");
    expect(closeout).toContain("PT3 H-dc invite");
    expect(closeout).toContain("auto-import Nostr DMs");
    expect(closeout).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("wires TrustDoor + ProductDoors trust + App resolve + PT3 invite", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const addPeer = readText("apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx");
    const ports = readText("apps/desktop-ui/src/trust/ports.ts");
    expect(app).toContain("resolveAccountSpineCrmPorts");
    expect(app).toContain("trustPorts={resolvedTrust.ports}");
    expect(app).toContain("deliverHomeEnvelope");
    // Home opens Trust via event/CTA · no inline TrustDoor mount.
    expect(home).toContain("REMASTER_OPEN_TRUST_DOOR_EVENT");
    expect(home).toContain("onOpenTrust");
    expect(home).toContain("isTrustHomeListState");
    // Rail retired Trust door · Network hosts people/CRM (L-NO-INVENT-CONTACTS).
    expect(doors).toContain('"network"');
    expect(doors).toContain("active === \"network\"");
    expect(trust).toContain('data-testid="trust-door"');
    expect(trust).toContain("TrustAddPeerDialog");
    expect(trust).toContain("trust-section-${id}");
    expect(trust).toContain('data-testid="trust-self-pubkey"');
    expect(addPeer).toContain('data-testid="trust-ingest-invite"');
    expect(addPeer).toContain('data-testid="trust-send-invite"');
    expect(addPeer).toContain('data-testid="trust-add-trusted"');
    expect(ports).toContain("sendTrustRequest");
    expect(ports).toContain("acceptTrustInvite");
    expect(ports).toContain("mutePeer");
    expect(ports).toContain("unmutePeer");
    expect(trust).not.toContain("@/app/features");
    expect(home).not.toContain("@/app/features");
  });

  it("pins PT3 H-dc invite design", () => {
    const design = readText("specs/backend/pt3-hdc-trust-invite-design-2026-11.md");
    expect(design).toContain("trust_request");
    expect(design).toContain("trust_accept");
    expect(design).toContain("Soft L3");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("lab home starts empty and EmptyThread CTA opens Trust", () => {
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(lab).toContain("initialConversations ?? []");
    expect(lab).toContain("ensurePeerConversation");
    expect(empty).toContain('data-testid="empty-open-trust"');
    // Invent-contacts honesty lives in i18n · EmptyThreadView wires t() description.
    expect(empty).toContain('t(`messenger.empty.${props.variant}.description`)');
    expect(en).toContain("Messages never invent contacts");
  });
});
