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
 * M2 carrier truth — M2c bridge-only · M2b home-ACK · CLOSED (practical).
 * Soft L3 Fixed / Continuity Pass / company-DC Verified not claimed.
 */
describe("M2 carrier truth (M2c bridge-only · band closeout)", () => {
  it("pins M2 design CLOSED practical with M2a parked", () => {
    const design = readText("specs/backend/m2-carrier-truth-design-2026-11.md");
    expect(design).toContain("L-NOSTR-BRIDGE");
    expect(design).toContain("L-DM-NEQ-CONTACT");
    expect(design).toContain("L-P4I-PARK");
    expect(design).toContain("M2c");
    expect(design).toContain("PARKED");
    expect(design).toContain("CLOSED (practical)");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/company-DC Verified\s*\*\*Pass\*\*/);
  });

  it("closeout refuses Soft L3 invent and M3-from-continue", () => {
    const closeout = readText("specs/backend/m2-carrier-truth-band-closeout-2026-11.md");
    expect(closeout).toContain("CLOSED (practical)");
    expect(closeout).toContain("M2b");
    expect(closeout).toContain("verify:m2b");
    expect(closeout).toMatch(/Do \*\*not\*\* start M3\/M4\/M5 from .+continue/);
    expect(closeout).toContain("Soft L3 Fixed");
  });

  it("remaster home gates conversations on Trust CRM · not message invent", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(home).toContain("isTrustHomeListState");
    expect(home).toContain("trustPorts.listEdges");
    expect(home).not.toContain("@/app/features");
    // HFR8/i18n owns empty copy · EmptyThreadView renders via t().
    expect(empty).toContain('t(`messenger.empty.${props.variant}.description`)');
    expect(en).toContain("Messages never invent contacts");
  });

  it("private_dc invite policy uses H-dc trust wire · giftwrap stays Nostr", () => {
    const policy = readText(
      "apps/pwa/app/features/protocol-adaptation/private-trust-invite-policy.ts",
    );
    expect(policy).toContain("PRIVATE_DC_HDC_TRUST_INVITE");
    expect(policy).toContain("hdc_trust_invite");
    expect(policy).toContain("giftwrap");
    expect(policy).toContain("MATRIX_INVITE_REQUIRES_OBSCUR_NOSTR");
  });

  it("Obscur-Nostr package and nostr adapter folder do not upsert CRM edges", () => {
    const nostrPkg = readText("packages/obscur-protocol-nostr/src/index.ts");
    expect(nostrPkg).not.toContain("upsertRelationshipEdge");
    expect(nostrPkg).not.toContain("relationship_edge");

    const adapter = readText(
      "apps/pwa/app/features/protocol-adaptation/nostr/nostr-adapter.ts",
    );
    expect(adapter).not.toContain("upsertRelationshipEdge");
    expect(adapter).not.toContain("listRelationshipEdges");
    expect(adapter).not.toContain("upsertPeer");
  });
});
