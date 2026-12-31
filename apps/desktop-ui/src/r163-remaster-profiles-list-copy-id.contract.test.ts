import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R163 remaster profiles list copy id", () => {
  it("pins design · Soft L3 / Continuity / multi-profile Pass invent not claimed", () => {
    const design = readText(
      "specs/backend/r163-remaster-profiles-list-copy-id-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r163-remaster-profiles-list-copy-id.md");
    expect(design).toContain("profiles-list-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("profiles-list-copy");
  });

  it("wires profile id copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx");
    expect(panel).toContain("profiles-list-copy");
    expect(panel).toContain("copyMessagePlaintext(row.profileId)");
    expect(panel).not.toContain("@/app/features");
  });
});
