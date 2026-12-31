/**
 * PD6 / PHASE-PRODUCT-DEPTH — Continuity stranger depth.
 * Continuity Pass invent not claimed · Soft L3 invent not claimed · Tor Verified not claimed.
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

describe("PD6 Continuity stranger depth", () => {
  it("pins design · non-claims", () => {
    const design = readText("specs/backend/pd6-continuity-stranger-depth-design-2026-11.md");
    expect(design).toContain("PD6");
    expect(design).toContain("ContinuityEmptyState");
    expect(design).toContain("ContinuityProductHeader");
    expect(design).toContain("REMASTER_OPEN_CONTINUITY_DOOR_EVENT");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);

    const charter = readText("specs/backend/phase-product-depth-charter-2026-11.md");
    expect(charter).toContain("PD6");
  });

  it("wires header · summary · empty · deep-link · no features dump", () => {
    const header = readText("apps/desktop-ui/src/continuity/ContinuityProductHeader.tsx");
    expect(header).toContain("continuity-product-header");
    expect(header).not.toContain("copyMessagePlaintext");

    const summary = readText("apps/desktop-ui/src/continuity/ContinuitySummaryStrip.tsx");
    expect(summary).toContain("continuity-summary-strip");
    expect(summary).not.toContain("copyMessagePlaintext");

    const empty = readText("apps/desktop-ui/src/continuity/ContinuityEmptyState.tsx");
    expect(empty).toContain("continuity-empty");
    expect(empty).toContain("continuity-empty-export-cta");
    expect(empty).not.toContain("copyMessagePlaintext");

    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("ContinuityProductHeader");
    expect(door).toContain("ContinuitySummaryStrip");
    expect(door).toContain("ContinuityEmptyState");
    expect(door).toContain("continuity-door-title");
    expect(door).toContain("embedded");
    expect(door).not.toContain("@/app/features");

    const backup = readText("apps/desktop-ui/src/continuity/ContinuityBackupCard.tsx");
    expect(backup).toContain("continuity-passphrase");

    const open = readText("apps/desktop-ui/src/continuity/open-continuity-door-event.ts");
    expect(open).toContain("dispatchRemasterOpenContinuityDoor");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("REMASTER_OPEN_CONTINUITY_DOOR_EVENT");
    expect(home).toContain('dispatchRemasterOpenSettingsSection("continuity")');
    expect(home).toContain("continuityPorts={props.continuityPorts}");
  });
});
