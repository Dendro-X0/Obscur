/**
 * PD3 / PHASE-PRODUCT-DEPTH — Groups stranger depth.
 * Soft L3 invent not claimed · multiparty sync Pass not claimed · Tor Verified not claimed.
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

describe("PD3 Groups stranger depth", () => {
  it("pins design · non-claims", () => {
    const design = readText("specs/backend/pd3-groups-stranger-depth-design-2026-11.md");
    expect(design).toContain("PD3");
    expect(design).toContain("GroupsEmptyState");
    expect(design).toContain("GroupsProductHeader");
    expect(design).toContain("REMASTER_OPEN_GROUPS_DOOR_EVENT");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const charter = readText("specs/backend/phase-product-depth-charter-2026-11.md");
    expect(charter).toContain("PD3");
  });

  it("wires header · summary · empty · deep-link · no features dump", () => {
    const header = readText("apps/desktop-ui/src/groups/GroupsProductHeader.tsx");
    expect(header).toContain("groups-product-header");
    expect(header).not.toContain("copyMessagePlaintext");

    const summary = readText("apps/desktop-ui/src/groups/GroupsSummaryStrip.tsx");
    expect(summary).toContain("groups-summary-strip");
    expect(summary).not.toContain("copyMessagePlaintext");

    const empty = readText("apps/desktop-ui/src/groups/GroupsEmptyState.tsx");
    expect(empty).toContain("groups-joined-empty");
    expect(empty).toContain("groups-empty-create-cta");
    expect(empty).not.toContain("copyMessagePlaintext");

    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("GroupsProductHeader");
    expect(door).toContain("GroupsSummaryStrip");
    expect(door).toContain("GroupsEmptyState");
    expect(door).not.toContain("@/app/features");

    const open = readText("apps/desktop-ui/src/groups/open-groups-door-event.ts");
    expect(open).toContain("dispatchRemasterOpenGroupsDoor");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("REMASTER_OPEN_GROUPS_DOOR_EVENT");
  });
});
