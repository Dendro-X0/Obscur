import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R150 remaster call records facets reset", () => {
  it("pins design · Soft L3 / Continuity / conference / hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r150-remaster-call-records-facets-reset-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r150-remaster-call-records-facets-reset.md");
    expect(design).toContain("settings-call-records-facets-reset");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-facets-reset");
  });

  it("wires facets reset without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-call-records-facets-reset");
    expect(door).toContain("setCallRecordsStatus(\"all\")");
    expect(door).toContain("setCallRecordsDuration(\"all\")");
    expect(door).toContain("setCallRecordsInitiatedBy(\"all\")");
    expect(door).not.toContain("@/app/features");
  });
});
