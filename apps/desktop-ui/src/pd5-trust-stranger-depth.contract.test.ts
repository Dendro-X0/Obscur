/**
 * PD5 / PHASE-PRODUCT-DEPTH — Trust stranger depth.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PD5 Trust stranger depth", () => {
  it("pins design · non-claims", () => {
    const design = readText("specs/backend/pd5-trust-stranger-depth-design-2026-11.md");
    expect(design).toContain("PD5");
    expect(design).toContain("TrustEmptyState");
    expect(design).toContain("TrustProductHeader");
    expect(design).toContain("REMASTER_OPEN_TRUST_DOOR_EVENT");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);

    const charter = readText("specs/backend/phase-product-depth-charter-2026-11.md");
    expect(charter).toContain("PD5");
  });

  it("wires header · summary · empty · deep-link · no features dump", () => {
    const header = readText("apps/desktop-ui/src/trust/TrustProductHeader.tsx");
    expect(header).toContain("trust-product-header");
    expect(header).not.toContain("copyMessagePlaintext");

    const summary = readText("apps/desktop-ui/src/trust/TrustSummaryStrip.tsx");
    expect(summary).toContain("trust-summary-strip");
    expect(summary).not.toContain("copyMessagePlaintext");

    const empty = readText("apps/desktop-ui/src/trust/TrustEmptyState.tsx");
    expect(empty).toContain("trust-edges-empty");
    expect(empty).toContain("trust-empty-add-cta");
    expect(empty).not.toContain("copyMessagePlaintext");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("TrustProductHeader");
    expect(door).toContain("TrustSummaryStrip");
    expect(door).toContain("TrustEmptyState");
    expect(door).toContain("trust-peer-pubkey");
    expect(door).not.toContain("@/app/features");

    const open = readText("apps/desktop-ui/src/trust/open-trust-door-event.ts");
    expect(open).toContain("dispatchRemasterOpenTrustDoor");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("REMASTER_OPEN_TRUST_DOOR_EVENT");
  });
});
