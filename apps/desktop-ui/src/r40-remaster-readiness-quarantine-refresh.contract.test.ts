import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R40 remaster Soft L3 readiness + quarantine refresh", () => {
  it("pins design · Soft L3 invent / AV invent not claimed", () => {
    const design = readText(
      "specs/backend/r40-remaster-readiness-quarantine-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r40-remaster-readiness-quarantine-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("env PARKED");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("soft-l3-fixed-readiness-refresh");
    expect(spec).toContain("quarantine-refresh");
  });

  it("wires refresh without PWA dump or Soft L3 invent", () => {
    const readiness = readText("apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx");
    const quarantine = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(readiness).toContain("soft-l3-fixed-readiness-refresh");
    expect(readiness).toContain("Soft L3 invent not claimed");
    expect(readiness).not.toContain("@/app/features");
    expect(quarantine).toContain("quarantine-refresh");
    expect(quarantine).toContain("onItemsChanged");
    expect(quarantine).toContain("≠ AV invent");
    expect(quarantine).not.toContain("@/app/features");
  });
});
