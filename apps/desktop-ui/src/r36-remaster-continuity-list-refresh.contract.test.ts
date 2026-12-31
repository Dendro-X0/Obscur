import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R36 remaster Continuity list refresh", () => {
  it("pins design · Continuity Pass / Soft L3 Fixed not claimed", () => {
    const design = readText(
      "specs/backend/r36-remaster-continuity-list-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r36-remaster-continuity-list-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("ContinuityPorts");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m5-refresh");
    expect(spec).toContain("continuity-m6-report-refresh");
    expect(spec).toContain("continuity-peer-grant-refresh");
  });

  it("wires refresh without PWA dump or Continuity invent", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-m5-refresh");
    expect(door).toContain("continuity-m6-report-refresh");
    expect(door).toContain("continuity-peer-grant-refresh");
    expect(door).toContain("refreshLinkedDevices");
    expect(door).toContain("refreshBackfillReport");
    expect(door).toContain("refreshPeerGrants");
    expect(door).toContain("≠ Continuity Pass");
    expect(door).not.toContain("@/app/features");
  });
});
